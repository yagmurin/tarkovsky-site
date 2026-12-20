import { ArrowUpRight } from 'lucide-react';
import { type SiteContent } from '../data/translations';

interface BibliographyPageProps {
  content: SiteContent;
}

export function BibliographyPage({ content }: BibliographyPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
      <header className="pb-6 sm:pb-8 border-b border-[#D6D0C4] dark:border-[#2F3733]">
        <p className="text-[13px] text-[#846B55] dark:text-[#BFA185] tabular-nums tracking-[0.12em] mb-2">
          {content.home.name} · {content.home.period}
        </p>
        <h1 className="font-serif text-[36px] sm:text-[46px] font-medium leading-[1.1] text-[#2C302E] dark:text-[#E6E2D8]">
          {content.ui.bibliographyHeading}
        </h1>
      </header>

      <section
        aria-label={content.ui.bibliographyHeading}
        data-testid="bibliography-list"
        className="mt-10 sm:mt-14 max-w-4xl"
      >
        <ol className="border-t border-b border-[#D6D0C4] dark:border-[#2F3733] divide-y divide-[#D6D0C4] dark:divide-[#2F3733]">
          {content.bibliography.map((entry, index) => (
            <li
              key={entry.id}
              className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-[44px_1fr] gap-2 sm:gap-5 items-baseline"
            >
              <span className="text-[13px] text-[#846B55] dark:text-[#BFA185] tabular-nums tracking-[0.08em]">
                {String(index + 1).padStart(2, '0')}
              </span>

              <p className="text-[15px] sm:text-[15.5px] leading-[1.82] text-[#636965] dark:text-[#9BA39D]">
                <strong className="font-semibold text-[#2C302E] dark:text-[#E6E2D8]">
                  {entry.author}
                </strong>
                {entry.parts.map((part, partIndex) => {
                  if (part.type === 'italic') {
                    return (
                      <em
                        key={partIndex}
                        className="italic text-[#2C302E] dark:text-[#E6E2D8]"
                      >
                        {part.value}
                      </em>
                    );
                  }
                  if (part.type === 'link') {
                    return (
                      <a
                        key={partIndex}
                        href={part.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-baseline gap-0.5 text-[#3F5246] dark:text-[#87A692] font-medium underline underline-offset-4 decoration-[#846B55]/60 dark:decoration-[#BFA185]/60 hover:text-[#846B55] dark:hover:text-[#BFA185] hover:decoration-[#846B55] dark:hover:decoration-[#BFA185] transition-colors duration-200"
                      >
                        <span>{part.label}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="w-3.5 h-3.5 self-center shrink-0"
                          strokeWidth={1.75}
                        />
                      </a>
                    );
                  }
                  return <span key={partIndex}>{part.value}</span>;
                })}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
