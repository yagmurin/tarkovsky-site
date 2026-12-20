import { ArrowRight } from 'lucide-react';
import { type PageId } from '../data/tarkovskyData';
import { type SiteContent } from '../data/translations';
import { ExhibitionImage } from '../components/ExhibitionImage';

interface HomePageProps {
  content: SiteContent;
  onNavigate: (page: PageId) => void;
}

export function HomePage({ content, onNavigate }: HomePageProps) {
  const sectionLinks = content.navItems.filter((item) => item.id !== 'home');

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 sm:pt-10">
      <section
        aria-label={content.home.name}
        data-testid="home-hero"
        className="relative overflow-hidden border border-[#D6D0C4] dark:border-[#2F3733] bg-[#EAE6DC] dark:bg-[#222825] md:min-h-[540px] lg:min-h-[600px] md:flex md:items-center transition-colors duration-200"
      >
        {/* Cover image: normal flow above text on mobile; full-bleed background on desktop */}
        <div
          data-testid="home-hero-media"
          className="relative w-full aspect-[16/10] md:aspect-auto md:absolute md:inset-0"
        >
          <ExhibitionImage
            src={content.home.coverImageSrc}
            alt={content.home.coverImageAlt}
            variant="cover"
            className="w-full h-full"
            imgClassName="object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 pointer-events-none bg-gradient-to-r from-[#F4F1EA]/92 via-[#F4F1EA]/72 via-[46%] to-transparent dark:from-[#181C1A]/96 dark:via-[#181C1A]/86 dark:via-[48%] dark:to-[#181C1A]/25"
          />
        </div>

        {/* Text block: directly beneath image on mobile, seated in left empty area on desktop */}
        <div
          data-testid="home-hero-content"
          className="relative z-10 bg-[#F4F1EA] dark:bg-[#181C1A] md:bg-transparent md:dark:bg-transparent border-t border-[#D6D0C4] dark:border-[#2F3733] md:border-t-0 px-6 py-8 sm:px-9 sm:py-10 md:px-12 md:py-14 lg:px-16 lg:py-16 md:w-[58%] lg:w-[54%] transition-colors duration-200"
        >
          <p className="text-[13px] text-[#846B55] dark:text-[#BFA185] tabular-nums tracking-[0.14em] mb-3">
            {content.home.period}
          </p>

          <h1 className="font-serif text-[38px] sm:text-[46px] lg:text-[54px] font-medium leading-[1.08] tracking-[-0.01em] text-[#2C302E] dark:text-[#E6E2D8]">
            {content.home.name}
          </h1>

          <p className="font-serif italic text-[22px] sm:text-[26px] text-[#3F5246] dark:text-[#87A692] leading-snug mt-2">
            {content.home.title}
          </p>

          <div
            aria-hidden="true"
            className="w-12 h-px bg-[#D6D0C4] dark:bg-[#2F3733] my-6"
          />

          <p className="font-serif text-[20px] sm:text-[22px] leading-[1.45] text-[#2C302E] dark:text-[#E6E2D8] mb-4 text-balance">
            {content.home.slogan}
          </p>

          <p className="text-[15px] leading-[1.8] text-[#636965] dark:text-[#9BA39D] max-w-[54ch]">
            {content.home.intro}
          </p>
        </div>
      </section>

      {/* Quiet exhibition doorway navigation using only the exact page names */}
      <nav
        aria-label={content.ui.pagesNav}
        className="mt-10 sm:mt-14 border-t border-b border-[#D6D0C4] dark:border-[#2F3733] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#D6D0C4] dark:divide-[#2F3733]"
      >
        {sectionLinks.map((item, idx) => (
          <a
            key={item.id}
            href={item.hash}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.id);
            }}
            className={`group py-5 sm:px-6 lg:first:pl-0 lg:last:pr-0 flex items-center justify-between gap-4 transition-colors duration-200 hover:text-[#3F5246] dark:hover:text-[#87A692] ${
              idx >= 2
                ? 'sm:border-t sm:border-[#D6D0C4] dark:sm:border-[#2F3733] lg:border-t-0'
                : ''
            } ${
              idx % 2 === 1
                ? 'sm:border-l sm:border-[#D6D0C4] dark:sm:border-[#2F3733] lg:border-l-0'
                : ''
            }`}
          >
            <span className="flex items-baseline gap-3">
              <span className="text-[12px] text-[#846B55] dark:text-[#BFA185] tabular-nums tracking-[0.08em]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="font-serif text-[21px] text-[#2C302E] dark:text-[#E6E2D8] group-hover:text-[#3F5246] dark:group-hover:text-[#87A692] transition-colors duration-200">
                {item.label}
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="w-4 h-4 text-[#846B55] dark:text-[#BFA185] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#3F5246] dark:group-hover:text-[#87A692] shrink-0"
              strokeWidth={1.5}
            />
          </a>
        ))}
      </nav>
    </div>
  );
}
