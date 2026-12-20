import { useState, type ReactNode } from 'react';
import { CloudRain, Menu, Moon, Sun, X } from 'lucide-react';
import { type PageId } from '../data/tarkovskyData';
import { type SiteContent } from '../data/translations';
import { type Language } from '../utils/language';
import { type ThemeMode } from '../utils/theme';
import { ExhibitionImage } from './ExhibitionImage';

interface LayoutProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  language: Language;
  onChangeLanguage: (language: Language) => void;
  isRainPlaying: boolean;
  onToggleRain: () => void;
  content: SiteContent;
  children: ReactNode;
}

export function Layout({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
  language,
  onChangeLanguage,
  isRainPlaying,
  onToggleRain,
  content,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#2C302E] dark:bg-[#181C1A] dark:text-[#E6E2D8] transition-colors duration-200">
      <header className="sticky top-0 z-30 bg-[#F4F1EA]/95 dark:bg-[#181C1A]/95 backdrop-blur-sm border-b border-[#D6D0C4] dark:border-[#2F3733] transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6">
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, 'home')}
            aria-label={`${content.home.name} — ${content.ui.homeLinkSuffix}`}
            className="flex items-center shrink-0 transition-opacity duration-200 hover:opacity-80"
          >
            <ExhibitionImage
              src={content.home.logoSrc}
              alt={content.home.logoAlt}
              variant="logo"
              className="h-9 w-9 text-sm font-medium"
              imgClassName="h-9 w-auto max-w-[140px]"
            />
          </a>

          <div className="flex items-center gap-2.5 sm:gap-4 lg:gap-7">
            <nav
              aria-label={content.ui.mainMenu}
              className="hidden md:flex items-center gap-5 lg:gap-7"
            >
              {content.navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.hash}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1.5 text-[14px] tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'text-[#3F5246] dark:text-[#87A692] font-medium'
                        : 'text-[#636965] dark:text-[#9BA39D] hover:text-[#2C302E] dark:hover:text-[#E6E2D8]'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-[1px] h-[1.5px] transition-opacity duration-200 ${
                        isActive
                          ? 'bg-[#3F5246] dark:bg-[#87A692] opacity-100'
                          : 'bg-[#846B55] dark:bg-[#BFA185] opacity-0'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <span
              aria-hidden="true"
              className="hidden md:block w-px h-4 bg-[#D6D0C4] dark:bg-[#2F3733]"
            />

            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onToggleRain}
                aria-pressed={isRainPlaying}
                aria-label={
                  isRainPlaying ? content.ui.rainOff : content.ui.rainOn
                }
                title={isRainPlaying ? content.ui.rainOff : content.ui.rainOn}
                data-testid="rain-toggle"
                className={`inline-flex items-center justify-center min-h-[40px] min-w-[40px] border transition-colors duration-200 shrink-0 cursor-pointer ${
                  isRainPlaying
                    ? 'border-[#3F5246] bg-[#3F5246] text-[#F4F1EA] dark:border-[#87A692] dark:bg-[#87A692] dark:text-[#181C1A]'
                    : 'border-[#D6D0C4] dark:border-[#2F3733] bg-[#EAE6DC]/70 dark:bg-[#222825] text-[#636965] dark:text-[#9BA39D] hover:border-[#846B55] dark:hover:border-[#BFA185] hover:text-[#3F5246] dark:hover:text-[#87A692]'
                }`}
              >
                <CloudRain
                  aria-hidden="true"
                  className="w-4 h-4"
                  strokeWidth={1.65}
                />
              </button>

              <div
                role="group"
                aria-label={content.ui.languageGroup}
                data-testid="language-switcher"
                className="inline-flex items-center min-h-[40px] border border-[#D6D0C4] dark:border-[#2F3733] bg-[#EAE6DC]/70 dark:bg-[#222825] transition-colors duration-200 shrink-0"
              >
                <button
                  type="button"
                  onClick={() => onChangeLanguage('tr')}
                  aria-pressed={language === 'tr'}
                  aria-label="Türkçe"
                  className={`px-2.5 min-h-[38px] text-[12px] tracking-[0.06em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    language === 'tr'
                      ? 'text-[#3F5246] dark:text-[#87A692] font-semibold'
                      : 'text-[#636965] dark:text-[#9BA39D] hover:text-[#2C302E] dark:hover:text-[#E6E2D8]'
                  }`}
                >
                  TR
                </button>
                <span
                  aria-hidden="true"
                  className="w-px h-3.5 bg-[#D6D0C4] dark:bg-[#2F3733]"
                />
                <button
                  type="button"
                  onClick={() => onChangeLanguage('en')}
                  aria-pressed={language === 'en'}
                  aria-label="English"
                  className={`px-2.5 min-h-[38px] text-[12px] tracking-[0.06em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    language === 'en'
                      ? 'text-[#3F5246] dark:text-[#87A692] font-semibold'
                      : 'text-[#636965] dark:text-[#9BA39D] hover:text-[#2C302E] dark:hover:text-[#E6E2D8]'
                  }`}
                >
                  EN
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-pressed={isDark}
                aria-label={
                  isDark ? content.ui.switchToLight : content.ui.switchToDark
                }
                className="inline-flex items-center justify-center gap-2 min-h-[40px] min-w-[40px] sm:px-3 sm:py-1.5 border border-[#D6D0C4] dark:border-[#2F3733] bg-[#EAE6DC]/70 dark:bg-[#222825] text-[13px] text-[#2C302E] dark:text-[#E6E2D8] hover:border-[#846B55] dark:hover:border-[#BFA185] hover:text-[#3F5246] dark:hover:text-[#87A692] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isDark ? (
                  <>
                    <Sun
                      aria-hidden="true"
                      className="w-4 h-4 text-[#BFA185]"
                      strokeWidth={1.65}
                    />
                    <span className="hidden sm:inline">
                      {content.ui.lightLabel}
                    </span>
                  </>
                ) : (
                  <>
                    <Moon
                      aria-hidden="true"
                      className="w-4 h-4 text-[#3F5246]"
                      strokeWidth={1.65}
                    />
                    <span className="hidden sm:inline">
                      {content.ui.darkLabel}
                    </span>
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileMenuOpen ? content.ui.closeMenu : content.ui.openMenu
              }
              className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] -mr-2 text-[#2C302E] dark:text-[#E6E2D8] hover:text-[#3F5246] dark:hover:text-[#87A692] transition-colors duration-200"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.6} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label={content.ui.mobileMenu}
            className="md:hidden border-t border-[#D6D0C4] dark:border-[#2F3733] bg-[#F4F1EA] dark:bg-[#181C1A]"
          >
            <div className="max-w-6xl mx-auto px-5 py-3 flex flex-col divide-y divide-[#D6D0C4]/60 dark:divide-[#2F3733]/80">
              {content.navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.hash}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`py-3.5 text-[15px] flex items-center justify-between transition-colors duration-200 ${
                      isActive
                        ? 'text-[#3F5246] dark:text-[#87A692] font-medium'
                        : 'text-[#636965] dark:text-[#9BA39D] hover:text-[#2C302E] dark:hover:text-[#E6E2D8]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="w-4 h-[1.5px] bg-[#3F5246] dark:bg-[#87A692]"
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1 w-full">{children}</main>

      <footer className="border-t border-[#D6D0C4] dark:border-[#2F3733] bg-[#F4F1EA] dark:bg-[#181C1A] mt-16 sm:mt-24 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, 'home')}
            aria-label={`${content.home.name} — ${content.ui.homeLinkSuffix}`}
            className="flex items-center gap-3.5 transition-opacity duration-200 hover:opacity-80"
          >
            <ExhibitionImage
              src={content.home.logoSrc}
              alt={content.home.logoAlt}
              variant="logo"
              className="h-7 w-7 text-xs font-medium"
              imgClassName="h-7 w-auto max-w-[110px]"
            />
            <span className="font-serif text-[17px] text-[#2C302E] dark:text-[#E6E2D8] tracking-[0.01em]">
              {content.home.name}
            </span>
          </a>

          <p className="text-[13px] text-[#636965] dark:text-[#9BA39D] tabular-nums tracking-[0.04em]">
            {content.home.period}
          </p>
        </div>
      </footer>
    </div>
  );
}
