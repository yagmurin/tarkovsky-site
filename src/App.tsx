import { useCallback, useEffect, useRef, useState } from 'react';
import { type PageId } from './data/tarkovskyData';
import { getSiteContent } from './data/translations';
import {
  getDocumentTitle,
  getHashForPage,
  parseRouteFromHash,
} from './utils/navigation';
import {
  LANGUAGE_STORAGE_KEY,
  parseStoredLanguage,
  type Language,
} from './utils/language';
import { RainAudioController } from './utils/rainAudio';
import {
  getNextTheme,
  parseStoredTheme,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from './utils/theme';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { WorksPage } from './pages/WorksPage';
import { TimelinePage } from './pages/TimelinePage';
import { BibliographyPage } from './pages/BibliographyPage';

function readInitialTheme(): ThemeMode {
  try {
    return parseStoredTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'light';
  }
}

function readInitialLanguage(): Language {
  try {
    return parseStoredLanguage(
      window.localStorage.getItem(LANGUAGE_STORAGE_KEY),
    );
  } catch {
    return 'tr';
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    parseRouteFromHash(window.location.hash),
  );
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [isRainPlaying, setIsRainPlaying] = useState(false);

  const rainControllerRef = useRef<RainAudioController | null>(null);
  const content = getSiteContent(language);

  const navigate = useCallback((page: PageId) => {
    const targetHash = getHashForPage(page);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => getNextTheme(current));
  }, []);

  const handleChangeLanguage = useCallback((nextLanguage: Language) => {
    setLanguage(nextLanguage);
  }, []);

  const handleToggleRain = useCallback(() => {
    if (!rainControllerRef.current) {
      rainControllerRef.current = new RainAudioController();
    }

    if (isRainPlaying) {
      rainControllerRef.current.stop();
      setIsRainPlaying(false);
    } else {
      setIsRainPlaying(true);
      void rainControllerRef.current.start().then((started) => {
        if (!started) {
          setIsRainPlaying(false);
        }
      });
    }
  }, [isRainPlaying]);

  useEffect(() => {
    return () => {
      rainControllerRef.current?.dispose();
      rainControllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage access restrictions
    }
  }, [language]);

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseRouteFromHash(window.location.hash);
      setActivePage(parsed);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title = getDocumentTitle(activePage, language);
  }, [activePage, language]);

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return <AboutPage content={content} />;
      case 'works':
        return <WorksPage content={content} />;
      case 'timeline':
        return <TimelinePage content={content} />;
      case 'bibliography':
        return <BibliographyPage content={content} />;
      case 'home':
      default:
        return <HomePage content={content} onNavigate={navigate} />;
    }
  };

  return (
    <Layout
      activePage={activePage}
      onNavigate={navigate}
      theme={theme}
      onToggleTheme={toggleTheme}
      language={language}
      onChangeLanguage={handleChangeLanguage}
      isRainPlaying={isRainPlaying}
      onToggleRain={handleToggleRain}
      content={content}
    >
      {renderPage()}
    </Layout>
  );
}
