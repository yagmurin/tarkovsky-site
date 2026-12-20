import { type SiteContent } from '../data/translations';
import { RichText } from '../components/RichText';

interface TimelinePageProps {
  content: SiteContent;
}

export function TimelinePage({ content }: TimelinePageProps) {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
      <header className="pb-6 sm:pb-8 border-b border-[#D6D0C4] dark:border-[#2F3733]">
        <p className="text-[13px] text-[#846B55] dark:text-[#BFA185] tabular-nums tracking-[0.12em] mb-2">
          {content.home.name} · {content.home.period}
        </p>
        <h1 className="font-serif text-[36px] sm:text-[46px] font-medium leading-[1.1] text-[#2C302E] dark:text-[#E6E2D8]">
          {content.ui.timelineHeading}
        </h1>
      </header>

      <section
        aria-label={content.ui.timelineHeading}
        data-testid="timeline-list"
        className="mt-10 sm:mt-14 max-w-4xl"
      >
        <ol className="relative space-y-6 sm:space-y-8">
          {/* Continuous vertical timeline rule */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[11px] sm:left-[103px] w-px bg-[#D6D0C4] dark:bg-[#2F3733]"
          />

          {content.timeline.map((item) => (
            <li
              key={item.year}
              className="relative grid grid-cols-[24px_1fr] sm:grid-cols-[84px_40px_1fr] items-start gap-x-4 sm:gap-x-0"
            >
              {/* Desktop year column */}
              <div className="hidden sm:block text-right pr-4 pt-3.5">
                <time className="font-serif text-[26px] leading-none font-medium text-[#3F5246] dark:text-[#87A692] tabular-nums">
                  {item.year}
                </time>
              </div>

              {/* Structural node on the vertical timeline */}
              <div className="flex justify-center pt-[18px] sm:pt-[22px] relative z-10">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#3F5246] dark:bg-[#87A692] ring-4 ring-[#F4F1EA] dark:ring-[#181C1A]"
                />
              </div>

              {/* Entry card */}
              <div className="bg-[#EAE6DC] dark:bg-[#222825] border border-[#D6D0C4] dark:border-[#2F3733] px-5 py-4 sm:px-7 sm:py-5 transition-colors duration-200">
                <time className="sm:hidden block font-serif text-[23px] leading-none font-medium text-[#3F5246] dark:text-[#87A692] tabular-nums mb-2">
                  {item.year}
                </time>
                <p className="text-[15px] sm:text-[15.5px] leading-[1.78] text-[#2C302E] dark:text-[#E6E2D8]">
                  <RichText text={item.description} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
