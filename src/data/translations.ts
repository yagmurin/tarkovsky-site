import {
  ABOUT_CONTENT,
  BIBLIOGRAPHY_ITEMS,
  HOME_CONTENT,
  NAV_ITEMS,
  TIMELINE_ITEMS,
  WORKS_ITEMS,
  type BibliographyEntry,
  type NavItem,
  type TimelineEntry,
  type WorkItem,
} from './tarkovskyData';
import { type Language } from '../utils/language';

export interface SiteUiLabels {
  mainMenu: string;
  mobileMenu: string;
  pagesNav: string;
  openMenu: string;
  closeMenu: string;
  switchToDark: string;
  switchToLight: string;
  darkLabel: string;
  lightLabel: string;
  languageGroup: string;
  homeLinkSuffix: string;
  worksHeading: string;
  timelineHeading: string;
  bibliographyHeading: string;
  inspectWork: string;
  closeModal: string;
  rainOn: string;
  rainOff: string;
}

export interface SiteContent {
  navItems: NavItem[];
  home: {
    name: string;
    period: string;
    title: string;
    slogan: string;
    intro: string;
    coverImageSrc: string;
    coverImageAlt: string;
    logoSrc: string;
    logoAlt: string;
  };
  about: {
    heading: string;
    portraitSrc: string;
    portraitAlt: string;
    paragraphs: readonly string[];
  };
  works: WorkItem[];
  timeline: TimelineEntry[];
  bibliography: BibliographyEntry[];
  ui: SiteUiLabels;
}

const TR_CONTENT: SiteContent = {
  navItems: NAV_ITEMS,
  home: HOME_CONTENT,
  about: ABOUT_CONTENT,
  works: WORKS_ITEMS,
  timeline: TIMELINE_ITEMS,
  bibliography: BIBLIOGRAPHY_ITEMS,
  ui: {
    mainMenu: 'Ana menü',
    mobileMenu: 'Mobil menü',
    pagesNav: 'Sayfalar',
    openMenu: 'Menüyü aç',
    closeMenu: 'Menüyü kapat',
    switchToDark: 'Gece moduna geç',
    switchToLight: 'Gündüz moduna geç',
    darkLabel: 'Gece',
    lightLabel: 'Gündüz',
    languageGroup: 'Dil seçimi',
    homeLinkSuffix: 'Ana Sayfa',
    worksHeading: 'Çalışmalar',
    timelineHeading: 'Zaman Çizelgesi',
    bibliographyHeading: 'Kaynakça',
    inspectWork: 'Yakından Bak',
    closeModal: 'Kapat',
    rainOn: 'Yağmur sesini aç',
    rainOff: 'Yağmur sesini kapat',
  },
};

const EN_CONTENT: SiteContent = {
  navItems: [
    { id: 'home', label: 'Home', hash: '#/' },
    { id: 'about', label: 'About', hash: '#/hakkinda' },
    { id: 'works', label: 'Works', hash: '#/calismalar' },
    { id: 'timeline', label: 'Timeline', hash: '#/zaman-cizelgesi' },
    { id: 'bibliography', label: 'Bibliography', hash: '#/kaynakca' },
  ],
  home: {
    name: 'Andrei Tarkovsky',
    period: '1932–1986',
    title: 'Poet of Cinema',
    slogan:
      'The director who sculpted time into image and memory onto the screen.',
    intro:
      'One of the most influential directors of Soviet cinema and world film history, Andrei Tarkovsky transformed cinema with his seven feature films from a mere storytelling medium into a philosophical and poetic experience. With his long takes, dreamlike imagery, deep bond with nature, and focus on the human inner world, he stepped outside conventional dramatic formulas. On this site, you can explore the life, aesthetic vision, and major works of Tarkovsky, who shaped modern cinema with his idea of "sculpting in time."',
    coverImageSrc: HOME_CONTENT.coverImageSrc,
    coverImageAlt: 'Andrei Tarkovsky',
    logoSrc: HOME_CONTENT.logoSrc,
    logoAlt: 'Andrei Tarkovsky',
  },
  about: {
    heading: 'About',
    portraitSrc: ABOUT_CONTENT.portraitSrc,
    portraitAlt: 'Portrait of Andrei Tarkovsky',
    paragraphs: [
      'Andrei Arsenyevich Tarkovsky was born on April 4, 1932, in the town of Zavrazhye in the Soviet Union. His father was the poet Arseny Tarkovsky, and his mother, Maria Ivanovna, worked as a proofreader at a printing house. His childhood and youth unfolded amid the harsh conditions of World War II and postwar Moscow; during these years he studied music and painting, and later decided to study cinema while taking part in a research expedition in the Siberian taiga. In 1954, he was admitted to the All-Union State Institute of Cinematography (VGIK) in Moscow, where he completed his film education as a student of director Mikhail Romm.',
      'At the center of Tarkovsky\'s understanding of cinema lies the concept of "sculpting in time," the phrase he used to define his own theory. To him, the fundamental element of cinema is not rapid editing or conventional plot, but time flowing within the frame and the rhythm that this time creates. His films primarily explore metaphysical themes such as spirituality, memory, conscience, faith, and humanity\'s relationship with nature, inviting the viewer not to a rapidly consumed narrative, but to patient observation and an inward journey.',
      'Spending most of his career in the Soviet Union, the director frequently clashed with Soviet censorship bodies over his aesthetic and intellectual approach. After making his first five feature films in his homeland, he traveled to Italy in 1982 for the filming of Nostalghia. At a press conference in Milan on July 10, 1984, he announced that he would not return to the Soviet Union and would remain in Europe, officially beginning his years in exile. Completing his final film, The Sacrifice (Offret), in Sweden, Tarkovsky died on December 29, 1986, in Paris, where he was undergoing treatment for lung cancer.',
    ],
  },
  works: [
    {
      id: 'ivan',
      title: "Ivan's Childhood",
      subtitle: '(Ivanovo detstvo, 1962)',
      imageSrc: '/tarkovsky-site/ivan.webp',
      imageAlt: "Ivan's Childhood (Ivanovo detstvo, 1962)",
      description:
        "Tarkovsky's first feature film, *Ivan's Childhood*, portrays the devastation of World War II through the eyes of a twelve-year-old orphan boy. Volunteering to serve as a scout and courier behind enemy lines alongside Red Army units, Ivan has lost his childhood to the brutal reality of war. The director weaves the dark, realistic atmosphere of the front together with Ivan's dreams, memories, and imaginings to create a poetic contrast. Winning the Golden Lion at the 1962 Venice Film Festival, the film brought Tarkovsky wide international recognition.",
    },
    {
      id: 'andrei-rublev',
      title: 'Andrei Rublev',
      subtitle: '(1966)',
      imageSrc: '/tarkovsky-site/andrei.webp',
      imageAlt: 'Andrei Rublev (1966)',
      description:
        'A monumental period film that questions the meaning of art, faith, and conscience through the life of Andrei Rublev, the famed 15th-century Russian icon painter. It brings the turbulent and violent atmosphere of medieval Russia to the screen with strikingly vivid visual craft. At its core lies the tension between the artist\'s retreat into silence in the face of suffering and destruction and his rediscovery of the power to create anew. Despite facing censorship from Soviet authorities, it resonated deeply in the West and took its place among the masterpieces of cinema history.',
    },
    {
      id: 'solaris',
      title: 'Solaris',
      subtitle: '(1972)',
      imageSrc: '/tarkovsky-site/solaris.webp',
      imageAlt: 'Solaris (1972)',
      description:
        "Adapted from Stanisław Lem's novel of the same name, the film is a philosophical work that shifts the science-fiction genre from space exploration to the depths of the human soul. Psychologist Kris Kelvin is sent on a mission to investigate strange occurrences aboard a research station orbiting the planet Solaris, whose surface is covered by a mysterious ocean. Kelvin soon realizes that the Solaris ocean can materialize the repressed memories, fears, and regrets of the people on the station into tangible beings. Rather than outer space, the film centers on humanity's confrontation with its own conscience and past.",
    },
    {
      id: 'ayna',
      title: 'Mirror',
      subtitle: '(Zerkalo, 1975)',
      imageSrc: '/tarkovsky-site/ayna.webp',
      imageAlt: 'Mirror (Zerkalo, 1975)',
      description:
        "Widely regarded as Tarkovsky's most personal and autobiographical work, *Mirror* unfolds through the logic of memory and association rather than a classical plot. The childhood memories, dreams, fears, and search for identity of a narrator raised in a divorced family intertwine with the historical upheavals of Soviet society from the 1930s to the 1970s. Moving freely across layers of time throughout the film, the director enriches his visual language with the poems of his father, Arseny Tarkovsky. Instead of offering the viewer a single linear story, it conveys the fragmented and emotional nature of memory.",
    },
    {
      id: 'stalker',
      title: 'Stalker',
      subtitle: '(1979)',
      imageSrc: '/tarkovsky-site/stalker.webp',
      imageAlt: 'Stalker (1979)',
      description:
        'Tarkovsky\'s final feature film made in the Soviet Union, *Stalker* is a metaphysical journey focused on faith, desire, and human nature. A guide living on the edge of a decaying industrial city (the Stalker) leads a writer and a scientist into the mysterious and forbidden "Zone," believed to contain a place that grants people\'s deepest hidden wishes. What appears from the outside to be a perilous expedition gradually turns into a confrontation with the characters\' own inner worlds and with silence. With its long takes, evocative sound design, and tranquil rhythm, it is considered one of the most original works in cinema history.',
    },
    {
      id: 'nostalghia',
      title: 'Nostalghia',
      subtitle: '(1983)',
      imageSrc: '/tarkovsky-site/nostalghia.webp',
      imageAlt: 'Nostalghia (1983)',
      description:
        "Tarkovsky's first feature film made outside the Soviet Union, shot in Italy, *Nostalghia* examines homesickness as a profound and haunting state of mind. Co-written with Italian poet and screenwriter Tonino Guerra, the film follows Russian writer Andrei Gorchakov as he travels to Italy to trace the footsteps of the 18th-century Russian composer Pavel Sosnovsky. While struggling with an ever-heavier longing for home in a foreign land, Gorchakov meets Domenico, an eccentric man convinced that the end of the world is near. Winner of the FIPRESCI Prize and the Prize of the Ecumenical Jury at the 1983 Cannes Film Festival, the film is one of the purest expressions of the director's sense of exile.",
    },
    {
      id: 'kurban',
      title: 'The Sacrifice',
      subtitle: '(Offret, 1986)',
      imageSrc: '/tarkovsky-site/kurban.webp',
      imageAlt: 'The Sacrifice (Offret, 1986)',
      description:
        "Shot in Sweden as the director's final film and artistic testament, *The Sacrifice* focuses on human spiritual responsibility and the idea of self-sacrifice. The quiet evening of intellectual Alexander, who is celebrating his fiftieth birthday on a remote island, is shattered by news of an impending nuclear catastrophe. Alexander's inner struggle, willing to give up his own existence and everything he possesses to avert this destruction, forms the center of the film. Uniting a poetic cinematic language with philosophical and spiritual inquiry, the work was awarded the Grand Prix at the 1986 Cannes Film Festival.",
    },
    {
      id: 'muhurlenmis-zaman',
      title: 'Sculpting in Time',
      subtitle: '(First published: 1985)',
      imageSrc: '/tarkovsky-site/muhurlenmis.webp',
      imageAlt: 'Sculpting in Time (First published: 1985)',
      description:
        "Tarkovsky's theoretical masterpiece on the art of cinema, aesthetics, and his own films. First published in German in 1985 (*Die versiegelte Zeit*), the book subsequently became an essential reference for filmmakers and students worldwide through its Italian and English (*Sculpting in Time*) editions. Aiming to open a dialogue with viewers who found his films difficult to approach, the director elaborates in detail on his ideas about image, rhythm, editing, and time. The book also includes Tarkovsky's personal reflections on his seven feature films, his father's poems, and the chapter on *The Sacrifice* written in his final days.",
    },
  ],
  timeline: [
    {
      year: '1932',
      description:
        'Born on April 4 in the town of Zavrazhye in the Soviet Union.',
    },
    {
      year: '1954',
      description:
        "Following a research expedition in Siberia, he was admitted to the All-Union State Institute of Cinematography (VGIK) in Moscow and began studying directing in Mikhail Romm's workshop.",
    },
    {
      year: '1962',
      description:
        "His first feature film, *Ivan's Childhood* (*Ivanovo detstvo*), was released and won the Golden Lion at the Venice Film Festival the same year.",
    },
    {
      year: '1966',
      description:
        'Completed *Andrei Rublev*, about the 15th-century Russian icon painter; despite facing Soviet censorship, the film gained international acclaim as a masterpiece.',
    },
    {
      year: '1972',
      description:
        "*Solaris*, adapted from Stanisław Lem's novel, premiered and won the Grand Prix at the Cannes Film Festival.",
    },
    {
      year: '1975',
      description:
        '*Mirror* (*Zerkalo*), an autobiographical work centered on the concept of memory, was released.',
    },
    {
      year: '1979',
      description:
        'Completed *Stalker*, his final feature film made in the Soviet Union.',
    },
    {
      year: '1983',
      description:
        '*Nostalghia*, filmed in Italy, premiered and won the FIPRESCI Prize and the Prize of the Ecumenical Jury at the Cannes Film Festival.',
    },
    {
      year: '1984',
      description:
        'At a press conference in Milan on July 10, he announced that he would not return to the Soviet Union and would continue his life in Europe.',
    },
    {
      year: '1985',
      description:
        'His theoretical work on film aesthetics and his own films, *Sculpting in Time* (*Die versiegelte Zeit*), was first published in German.',
    },
    {
      year: '1986',
      description:
        'His final film, *The Sacrifice* (*Offret*), shot in Sweden, won the Grand Prix at the Cannes Film Festival; on December 29 of the same year, the director died of lung cancer in Paris.',
    },
  ],
  bibliography: [
    {
      id: 'muhurlenmis-zaman-kitap',
      author: 'Tarkovsky, Andrei.',
      parts: [
        { type: 'text', value: ' ' },
        { type: 'italic', value: 'Sculpting in Time' },
        { type: 'text', value: ' (' },
        { type: 'italic', value: 'Mühürlenmiş Zaman' },
        {
          type: 'text',
          value:
            ', first published 1985). Trans. Füsun Ant / Mazlum Beyhan, Agora Kitaplığı. — Primary source in the director\'s own words on film theory, the concept of "sculpting in time," and his seven feature films.',
        },
      ],
    },
    {
      id: 'zaman-zaman-icinde',
      author: 'Tarkovsky, Andrei.',
      parts: [
        { type: 'text', value: ' ' },
        { type: 'italic', value: 'Time Within Time: Diaries (1970–1986)' },
        { type: 'text', value: ' (' },
        { type: 'italic', value: 'Zaman Zaman İçinde' },
        {
          type: 'text',
          value:
            '). Agora Kitaplığı / Alfa Yayınları. — Firsthand diaries recounting the director\'s production processes, working conditions in the Soviet era, and years in exile.',
        },
      ],
    },
    {
      id: 'britannica',
      author: 'Encyclopædia Britannica.',
      parts: [
        { type: 'text', value: ' ' },
        {
          type: 'link',
          label: '"Andrey Tarkovsky: Biography, Movies & Facts"',
          href: 'https://www.britannica.com/biography/Andrey-Arsenyevich-Tarkovsky',
        },
        {
          type: 'text',
          value:
            '. — Reliable encyclopedic source for birth and death dates, biographical chronology, and the context of Soviet censorship.',
        },
      ],
    },
    {
      id: 'cannes',
      author: 'Festival de Cannes.',
      parts: [
        { type: 'text', value: ' ' },
        {
          type: 'link',
          label: '"Andreï Tarkovski"',
          href: 'https://www.festival-cannes.com/en/p/andrei-tarkovski/',
        },
        { type: 'text', value: '. — Official festival archive verifying the Cannes Film Festival screening and award records for ' },
        { type: 'italic', value: 'Andrei Rublev' },
        { type: 'text', value: ', ' },
        { type: 'italic', value: 'Solaris' },
        { type: 'text', value: ', ' },
        { type: 'italic', value: 'Stalker' },
        { type: 'text', value: ', ' },
        { type: 'italic', value: 'Nostalghia' },
        { type: 'text', value: ', and ' },
        { type: 'italic', value: 'The Sacrifice' },
        { type: 'text', value: ' (' },
        { type: 'italic', value: 'Offret' },
        { type: 'text', value: ').' },
      ],
    },
    {
      id: 'bfi',
      author: 'British Film Institute (BFI).',
      parts: [
        { type: 'text', value: ' Carmen Gray, ' },
        {
          type: 'link',
          label: '"Where to Begin with Andrei Tarkovsky"',
          href: 'https://www.bfi.org.uk/features/where-begin-with-andrei-tarkovsky',
        },
        {
          type: 'text',
          value:
            ", 2015. — Film institution guide offering an overview of the director's complete feature filmography and visual style.",
        },
      ],
    },
    {
      id: 'johnson-petrie',
      author: 'Johnson, Vida T. & Petrie, Graham.',
      parts: [
        { type: 'text', value: ' ' },
        {
          type: 'italic',
          value: 'The Films of Andrei Tarkovsky: A Visual Fugue',
        },
        {
          type: 'text',
          value:
            ". Indiana University Press, 1994 (ISBN: 978-0253208873). — Comprehensive scholarly study examining Tarkovsky's position within the Soviet film industry and the formal and thematic structure of his films.",
        },
      ],
    },
    {
      id: 'criterion',
      author: 'The Criterion Collection.',
      parts: [
        { type: 'text', value: ' ' },
        {
          type: 'link',
          label: '"Andrei Tarkovsky"',
          href: 'https://www.criterion.com/shop/browse?director=tarkovsky-andrei',
        },
        {
          type: 'text',
          value:
            ". — Reference archive for production credits, restored editions of the director's major films, and essays by film historians.",
        },
      ],
    },
  ],
  ui: {
    mainMenu: 'Main menu',
    mobileMenu: 'Mobile menu',
    pagesNav: 'Pages',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchToDark: 'Switch to night mode',
    switchToLight: 'Switch to day mode',
    darkLabel: 'Night',
    lightLabel: 'Day',
    languageGroup: 'Language selection',
    homeLinkSuffix: 'Home',
    worksHeading: 'Works',
    timelineHeading: 'Timeline',
    bibliographyHeading: 'Bibliography',
    inspectWork: 'Look Closer',
    closeModal: 'Close',
    rainOn: 'Turn on rain sound',
    rainOff: 'Turn off rain sound',
  },
};

export function getSiteContent(language: Language): SiteContent {
  return language === 'en' ? EN_CONTENT : TR_CONTENT;
}
