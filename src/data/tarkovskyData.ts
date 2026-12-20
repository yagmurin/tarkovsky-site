export type PageId =
  | 'home'
  | 'about'
  | 'works'
  | 'timeline'
  | 'bibliography';

export interface NavItem {
  id: PageId;
  label: string;
  hash: string;
}

export interface WorkItem {
  id: string;
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
}

export interface TimelineEntry {
  year: string;
  description: string;
}

export interface BibliographyEntry {
  id: string;
  author: string;
  parts: Array<
    | { type: 'text'; value: string }
    | { type: 'italic'; value: string }
    | { type: 'link'; label: string; href: string }
  >;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Ana Sayfa', hash: '#/' },
  { id: 'about', label: 'Hakkında', hash: '#/hakkinda' },
  { id: 'works', label: 'Çalışmalar', hash: '#/calismalar' },
  { id: 'timeline', label: 'Zaman Çizelgesi', hash: '#/zaman-cizelgesi' },
  { id: 'bibliography', label: 'Kaynakça', hash: '#/kaynakca' },
];

export const HOME_CONTENT = {
  name: 'Andrei Tarkovsky',
  period: '1932–1986',
  title: 'Sinemanın Şairi',
  slogan: 'Zamanı görüntüye, belleği perdeye mühürleyen yönetmen.',
  intro:
    'Sovyet sinemasının ve dünya sinema tarihinin en etkili yönetmenlerinden Andrei Tarkovsky, yedi uzun metrajlı filmiyle sinemayı yalnızca bir hikâye anlatma aracı olmaktan çıkarıp felsefi ve şiirsel bir deneyime dönüştürdü. Uzun planları, rüyamsı imgeleri, doğayla kurduğu derin bağ ve insanın iç dünyasına odaklanan anlatımıyla geleneksel dramatik kalıpların dışına çıktı. Bu sitede, "zamanı mühürlemek" düşüncesiyle modern sinemaya yön veren Tarkovsky\'nin yaşamını, estetik anlayışını ve başlıca eserlerini keşfedebilirsiniz.',
  coverImageSrc: '/tarkovsky-site/kapak.webp',
  coverImageAlt: 'Andrei Tarkovsky',
  logoSrc: '/tarkovsky-site/logo.webp',
  logoAlt: 'Andrei Tarkovsky',
} as const;

export const ABOUT_CONTENT = {
  heading: 'Hakkında',
  portraitSrc: '/tarkovsky-site/portre.webp',
  portraitAlt: 'Andrei Tarkovsky portresi',
  paragraphs: [
    'Andrei Arsenyevich Tarkovsky, 4 Nisan 1932\'de Sovyetler Birliği\'nin Zavrajye kasabasında dünyaya geldi. Babası şair Arseni Tarkovsky, annesi ise bir basımevinde düzeltmen olarak çalışan Maria İvanovna\'ydı. Çocukluğu ve gençliği İkinci Dünya Savaşı yıllarının zorlu koşulları ile savaş sonrası Moskova\'sında geçti; bu dönemde müzik ve resim eğitimi aldı, ardından Sibirya taygasında katıldığı bir araştırma gezisi sırasında sinema okumaya karar verdi. 1954 yılında Moskova\'daki Tüm Birlik Devlet Sinematografi Enstitüsü\'ne (VGIK) kabul edildi ve burada yönetmen Mihail Romm\'un öğrencisi olarak sinema eğitimini tamamladı.',
    'Tarkovsky\'nin sinema anlayışının merkezinde, kendi kuramını tanımlarken kullandığı "zamanı mühürlemek" (Sculpting in Time) düşüncesi yer alır. Ona göre sinemanın temel unsuru hızlı kurgu ya da geleneksel olay örgüsü değil, kadrajın içinde akan zaman ve bu zamanın yarattığı ritimdir. Filmlerinde ağırlıklı olarak maneviyat, bellek, vicdan, inanç ve insanın doğayla kurduğu ilişki gibi metafizik temaları işler; izleyiciyi hızla tüketilen bir anlatı yerine sabırlı bir gözleme ve içsel bir yolculuğa davet eder.',
    'Kariyerinin büyük bölümünü Sovyetler Birliği\'nde geçiren yönetmen, estetik ve düşünsel yaklaşımı nedeniyle Sovyet sansür kurumlarıyla sık sık karşı karşıya kaldı. İlk beş uzun metrajlı filmini ülkesinde çektikten sonra, 1982 yılında Nostalghia filminin çekimleri için İtalya\'ya gitti. 10 Temmuz 1984\'te Milano\'da düzenlediği basın toplantısında Sovyetler Birliği\'ne dönmeyeceğini ve Avrupa\'da kalacağını açıklayarak sürgün yıllarını resmen başlattı. Son filmi Kurban\'ı (Offret) İsveç\'te tamamlayan Tarkovsky, akciğer kanseri nedeniyle tedavi gördüğü Paris\'te 29 Aralık 1986\'da hayatını kaybetti.',
  ],
} as const;

export const WORKS_ITEMS: WorkItem[] = [
  {
    id: 'ivan',
    title: "İvan'ın Çocukluğu",
    subtitle: '(Ivanovo detstvo, 1962)',
    imageSrc: '/tarkovsky-site/ivan.webp',
    imageAlt: "İvan'ın Çocukluğu (Ivanovo detstvo, 1962)",
    description:
      "Tarkovsky'nin ilk uzun metrajlı filmi olan *İvan'ın Çocukluğu*, İkinci Dünya Savaşı'nın yıkımını on iki yaşındaki yetim bir çocuğun gözünden anlatır. Kızıl Ordu birlikleriyle birlikte düşman hatlarının gerisinde keşif ve ulaklık yapmaya gönüllü olan İvan, çocukluğunu savaşın acımasız gerçekliği içinde yitirmiştir. Yönetmen, savaş cephesinin karanlık ve gerçekçi atmosferini İvan'ın rüyaları, anıları ve hayalleriyle iç içe geçirerek şiirsel bir karşıtlık kurar. Film, 1962 Venedik Film Festivali'nde Altın Aslan ödülünü kazanarak Tarkovsky'ye uluslararası alanda büyük bir tanınırlık getirdi.",
  },
  {
    id: 'andrei-rublev',
    title: 'Andrei Rublev',
    subtitle: '(1966)',
    imageSrc: '/tarkovsky-site/andrei.webp',
    imageAlt: 'Andrei Rublev (1966)',
    description:
      "15. yüzyıl Rusya'sında yaşamış ünlü ikona ressamı Andrei Rublev'in hayatı üzerinden sanatın, inancın ve vicdanın anlamını sorgulayan görkemli bir dönem filmidir. Orta Çağ Rusya'sının çalkantılı ve şiddet dolu atmosferini son derece çarpıcı bir görsellikle perdeye taşır. Sanatçının acı ve yıkım karşısında sessizliğe bürünüşü ile yeniden yaratma gücünü buluşu arasındaki gerilimi merkezine alır. Sovyet yetkililerin sansürüne maruz kalmasına rağmen Batı'da büyük yankı uyandırarak sinema tarihinin başyapıtları arasına girmiştir.",
  },
  {
    id: 'solaris',
    title: 'Solaris',
    subtitle: '(1972)',
    imageSrc: '/tarkovsky-site/solaris.webp',
    imageAlt: 'Solaris (1972)',
    description:
      "Stanisław Lem'in aynı adlı romanından uyarlanan film, bilimkurgu türünü uzay keşfinden insan ruhunun derinliklerine taşıyan felsefi bir yapıttır. Psikolog Kris Kelvin, yüzeyini gizemli bir okyanusun kapladığı Solaris gezegeninin yörüngesindeki araştırma istasyonunda yaşanan tuhaf olayları incelemek üzere göreve gönderilir. Kelvin kısa sürede, Solaris okyanusunun istasyondaki insanların bastırılmış anılarını, korkularını ve pişmanlıklarını somut varlıklara dönüştürebildiğini fark eder. Film, dış uzaydan çok insanın kendi vicdanıyla ve geçmişiyle yüzleşmesini odağına alır.",
  },
  {
    id: 'ayna',
    title: 'Ayna',
    subtitle: '(Zerkalo, 1975)',
    imageSrc: '/tarkovsky-site/ayna.webp',
    imageAlt: 'Ayna (Zerkalo, 1975)',
    description:
      "Tarkovsky'nin en kişisel ve otobiyografik eseri olarak kabul edilen *Ayna*, klasik bir olay örgüsü izlemek yerine bellek ve çağrışım mantığıyla ilerler. Boşanmış bir ailenin çocuğu olarak büyüyen anlatıcının çocukluk anıları, rüyaları, korkuları ve kimlik arayışı, 1930'lardan 1970'lere uzanan Sovyet toplumunun tarihsel kırılmalarıyla iç içe geçer. Film boyunca zaman katmanları arasında özgürce dolaşan yönetmen, görsel anlatımı babası Arseni Tarkovsky'nin şiirleriyle zenginleştirir. İzleyiciye tek bir doğrusal hikâye sunmak yerine, hafızanın parçalı ve duygusal doğasını hissettirir.",
  },
  {
    id: 'stalker',
    title: 'Stalker',
    subtitle: '(1979)',
    imageSrc: '/tarkovsky-site/stalker.webp',
    imageAlt: 'Stalker (1979)',
    description:
      'Tarkovsky\'nin Sovyetler Birliği\'nde çektiği son uzun metrajlı film olan *Stalker*, inanç, arzu ve insan doğası üzerine yoğunlaşan metafizik bir yolculuktur. Yıkık bir sanayi kentinin kıyısında yaşayan rehber (Stalker), bir yazar ile bir bilim insanını, içinde insanların en gizli dileklerini gerçekleştirdiğine inanılan gizemli ve yasaklı "Bölge"ye götürür. Dışarıdan bakıldığında tehlikeli bir keşif gezisi gibi görünen bu yürüyüş, zamanla karakterlerin kendi iç dünyalarına ve sessizliğe doğru uzanan bir yüzleşmeye dönüşür. Uzun planları, etkileyici ses tasarımı ve dingin ritmiyle sinema tarihinin en özgün yapıtlarından biri sayılır.',
  },
  {
    id: 'nostalghia',
    title: 'Nostalghia',
    subtitle: '(1983)',
    imageSrc: '/tarkovsky-site/nostalghia.webp',
    imageAlt: 'Nostalghia (1983)',
    description:
      "Tarkovsky'nin Sovyetler Birliği dışında, İtalya'da çektiği ilk uzun metrajlı film olan *Nostalghia*, memleket özlemini derin ve sarsıcı bir ruh hâli olarak ele alır. Senaryosu İtalyan şair ve senarist Tonino Guerra ile birlikte kaleme alınan film, 18. yüzyılda yaşamış Rus besteci Pavel Sosnovsky'nin izini sürmek üzere İtalya'ya giden Rus yazar Andrei Gorchakov'un yolculuğunu anlatır. Gorchakov, yabancı bir coğrafyada giderek ağırlaşan sıla hasretiyle baş etmeye çalışırken, dünyanın sonunun yaklaştığına inanan eksantrik Domenico ile tanışır. 1983 Cannes Film Festivali'nde FIPRESCI ve Ekümenik Jüri ödüllerini kazanan film, yönetmenin sürgün duygusunu en yalın biçimde yansıtan eserlerinden biridir.",
  },
  {
    id: 'kurban',
    title: 'Kurban',
    subtitle: '(Offret, 1986)',
    imageSrc: '/tarkovsky-site/kurban.webp',
    imageAlt: 'Kurban (Offret, 1986)',
    description:
      "Tarkovsky'nin İsveç'te çektiği ve vasiyeti niteliğindeki son filmi *Kurban*, insanın manevi sorumluluğu ve fedakârlık kavramı üzerine yoğunlaşır. Issız bir adada ellinci yaş gününü kutlayan aydın Alexander'ın sakin akşamı, yaklaşan bir nükleer felaket haberiyle altüst olur. Bu yıkımı durdurabilmek için kendi varlığından ve sahip olduğu her şeyden vazgeçmeyi göze alan Alexander'ın içsel çatışması, filmin merkezini oluşturur. Şiirsel sinema dilini felsefi ve ruhani bir sorgulamayla birleştiren yapım, 1986 Cannes Film Festivali'nde Büyük Ödül'e (Grand Prix) layık görüldü.",
  },
  {
    id: 'muhurlenmis-zaman',
    title: 'Mühürlenmiş Zaman',
    subtitle: '(İlk baskı: 1985)',
    imageSrc: '/tarkovsky-site/muhurlenmis.webp',
    imageAlt: 'Mühürlenmiş Zaman (İlk baskı: 1985)',
    description:
      "Tarkovsky'nin sinema sanatı, estetik ve kendi filmleri üzerine kaleme aldığı kuramsal başyapıtıdır. İlk olarak 1985'te Almanca (*Die versiegelte Zeit*) yayımlanan kitap, ardından İtalyanca ve İngilizce (*Sculpting in Time*) baskılarıyla dünya çapında sinemacılar ve öğrenciler için temel bir başvuru kaynağı hâline gelmiştir. Eserde yönetmen, filmlerini anlamakta zorlanan izleyicilerle bir diyalog kurmayı amaçlayarak görüntü, ritim, kurgu ve zaman kavramlarına dair düşüncelerini ayrıntılı biçimde açıklar. Kitap ayrıca Tarkovsky'nin yedi uzun metrajlı filmine dair kişisel değerlendirmelerini, babasının şiirlerini ve son günlerinde *Kurban* üzerine yazdığı bölümü içerir.",
  },
];

export const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    year: '1932',
    description:
      "4 Nisan'da Sovyetler Birliği'nin Zavrajye kasabasında doğdu.",
  },
  {
    year: '1954',
    description:
      "Sibirya'daki araştırma gezisinin ardından Moskova'daki Tüm Birlik Devlet Sinematografi Enstitüsü'ne (VGIK) kabul edilerek Mihail Romm'un atölyesinde yönetmenlik eğitimine başladı.",
  },
  {
    year: '1962',
    description:
      "İlk uzun metrajlı filmi *İvan'ın Çocukluğu* (*Ivanovo detstvo*) gösterime girdi ve aynı yıl Venedik Film Festivali'nde Altın Aslan ödülünü kazandı.",
  },
  {
    year: '1966',
    description:
      "15. yüzyıl Rus ikona ressamını konu alan *Andrei Rublev*'i tamamladı; film Sovyet sansürüyle karşılaşmasına karşın uluslararası alanda başyapıt olarak kabul gördü.",
  },
  {
    year: '1972',
    description:
      "Stanisław Lem'in romanından uyarladığı *Solaris* izleyiciyle buluştu ve Cannes Film Festivali'nde Büyük Ödül'ü (Grand Prix) kazandı.",
  },
  {
    year: '1975',
    description:
      'Otobiyografik öğeler taşıyan ve bellek kavramını merkezine alan *Ayna* (*Zerkalo*) gösterime girdi.',
  },
  {
    year: '1979',
    description:
      "Sovyetler Birliği'nde çektiği son uzun metrajlı film olan *Stalker* tamamlandı.",
  },
  {
    year: '1983',
    description:
      "İtalya'da çektiği *Nostalghia* izleyiciyle buluştu ve Cannes Film Festivali'nde FIPRESCI ile Ekümenik Jüri ödüllerini kazandı.",
  },
  {
    year: '1984',
    description:
      "10 Temmuz'da Milano'da düzenlediği basın toplantısında Sovyetler Birliği'ne dönmeyeceğini ve yaşamına Avrupa'da devam edeceğini açıkladı.",
  },
  {
    year: '1985',
    description:
      'Sinema estetiği ve kendi filmleri üzerine yazdığı kuramsal eseri *Mühürlenmiş Zaman* (*Die versiegelte Zeit*) ilk kez Almanca olarak yayımlandı.',
  },
  {
    year: '1986',
    description:
      "İsveç'te çektiği son filmi *Kurban* (*Offret*) Cannes Film Festivali'nde Büyük Ödül'ü kazandı; yönetmen aynı yıl 29 Aralık'ta Paris'te akciğer kanseri nedeniyle hayatını kaybetti.",
  },
];

export const BIBLIOGRAPHY_ITEMS: BibliographyEntry[] = [
  {
    id: 'muhurlenmis-zaman-kitap',
    author: 'Tarkovski, Andrey.',
    parts: [
      { type: 'text', value: ' ' },
      { type: 'italic', value: 'Mühürlenmiş Zaman' },
      { type: 'text', value: ' (' },
      { type: 'italic', value: 'Sculpting in Time' },
      {
        type: 'text',
        value:
          ', ilk baskı 1985). Çev. Füsun Ant / Mazlum Beyhan, Agora Kitaplığı. — Yönetmenin kendi kaleminden sinema kuramı, "zamanı mühürlemek" düşüncesi ve yedi uzun metrajlı filmi üzerine temel birincil kaynak.',
      },
    ],
  },
  {
    id: 'zaman-zaman-icinde',
    author: 'Tarkovski, Andrey.',
    parts: [
      { type: 'text', value: ' ' },
      { type: 'italic', value: 'Zaman Zaman İçinde: Günlükler (1970–1986)' },
      { type: 'text', value: ' (' },
      { type: 'italic', value: 'Time Within Time' },
      {
        type: 'text',
        value:
          '). Agora Kitaplığı / Alfa Yayınları. — Yönetmenin üretim süreçlerini, Sovyet dönemindeki çalışma koşullarını ve sürgün yıllarını birinci elden aktaran günlükleri.',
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
          '. — Doğum ve ölüm tarihleri, biyografik kronoloji ve Sovyet sansürü bağlamı için güvenilir ansiklopedik kaynak.',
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
      { type: 'text', value: '. — ' },
      { type: 'italic', value: 'Andrei Rublev' },
      { type: 'text', value: ', ' },
      { type: 'italic', value: 'Solaris' },
      { type: 'text', value: ', ' },
      { type: 'italic', value: 'Stalker' },
      { type: 'text', value: ', ' },
      { type: 'italic', value: 'Nostalghia' },
      { type: 'text', value: ' ve ' },
      { type: 'italic', value: 'Kurban' },
      { type: 'text', value: ' (' },
      { type: 'italic', value: 'Offret' },
      {
        type: 'text',
        value:
          ') filmlerinin Cannes Film Festivali gösterim ve ödül kayıtlarını doğrulayan resmî festival arşivi.',
      },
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
          ', 2015. — Yönetmenin tüm uzun metrajlı filmografisine ve görsel üslubuna genel bir giriş sunan sinema kurumu rehberi.',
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
          ". Indiana University Press, 1994 (ISBN: 978-0253208873). — Tarkovsky'nin Sovyet film endüstrisindeki konumunu ve filmlerinin biçimsel-tematik yapısını inceleyen kapsamlı akademik çalışma.",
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
          '. — Yönetmenin başlıca filmlerinin yapım künyeleri, restore edilmiş sürümleri ve sinema tarihçilerinin değerlendirmeleri için referans arşiv.',
      },
    ],
  },
];
