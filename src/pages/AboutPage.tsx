import { type SiteContent } from '../data/translations';
import { ExhibitionImage } from '../components/ExhibitionImage';

interface AboutPageProps {
  content: SiteContent;
}

export function AboutPage({ content }: AboutPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
      <header className="pb-6 sm:pb-8 border-b border-[#D6D0C4] dark:border-[#2F3733]">
        <p className="text-[13px] text-[#846B55] dark:text-[#BFA185] tabular-nums tracking-[0.12em] mb-2">
          {content.home.name} · {content.home.period}
        </p>
        <h1 className="font-serif text-[36px] sm:text-[46px] font-medium leading-[1.1] text-[#2C302E] dark:text-[#E6E2D8]">
          {content.about.heading}
        </h1>
      </header>

      <section
        aria-label={content.about.heading}
        className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-14 items-start"
      >
        <div
          data-testid="about-portrait"
          className="md:col-span-5 lg:col-span-4"
        >
          <div className="border border-[#D6D0C4] dark:border-[#2F3733] bg-[#EAE6DC] dark:bg-[#222825] p-2.5 sm:p-3 transition-colors duration-200">
            <ExhibitionImage
              src={content.about.portraitSrc}
              alt={content.about.portraitAlt}
              variant="portrait"
              className="aspect-square w-full"
            />
          </div>
        </div>

        <div
          data-testid="about-text"
          className="md:col-span-7 lg:col-span-8 space-y-6 max-w-[65ch]"
        >
          {content.about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-[15.5px] sm:text-[16px] leading-[1.85] text-[#2C302E] dark:text-[#E6E2D8]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
