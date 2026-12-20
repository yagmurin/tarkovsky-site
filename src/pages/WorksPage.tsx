import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { type SiteContent } from '../data/translations';
import { ExhibitionImage } from '../components/ExhibitionImage';
import { RichText } from '../components/RichText';
import { WorkDetailModal } from '../components/WorkDetailModal';

interface WorksPageProps {
  content: SiteContent;
}

export function WorksPage({ content }: WorksPageProps) {
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);

  const selectedWork =
    selectedWorkId !== null
      ? content.works.find((item) => item.id === selectedWorkId) ?? null
      : null;

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14">
      <header className="pb-6 sm:pb-8 border-b border-[#D6D0C4] dark:border-[#2F3733]">
        <p className="text-[13px] text-[#846B55] dark:text-[#BFA185] tabular-nums tracking-[0.12em] mb-2">
          {content.home.name} · {content.home.period}
        </p>
        <h1 className="font-serif text-[36px] sm:text-[46px] font-medium leading-[1.1] text-[#2C302E] dark:text-[#E6E2D8]">
          {content.ui.worksHeading}
        </h1>
      </header>

      <section
        aria-label={content.ui.worksHeading}
        data-testid="works-grid"
        className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
      >
        {content.works.map((work) => (
          <article
            key={work.id}
            data-testid={`work-card-${work.id}`}
            className="flex flex-col bg-[#EAE6DC] dark:bg-[#222825] border border-[#D6D0C4] dark:border-[#2F3733] overflow-hidden transition-colors duration-200"
          >
            <ExhibitionImage
              src={work.imageSrc}
              alt={work.imageAlt}
              variant="work"
              className="aspect-[16/10] w-full border-b border-[#D6D0C4] dark:border-[#2F3733]"
            />

            <div className="p-6 sm:p-7 lg:p-8 flex-1 flex flex-col">
              <h2 className="font-serif text-[25px] sm:text-[28px] font-medium leading-[1.2] text-[#2C302E] dark:text-[#E6E2D8]">
                {work.title}{' '}
                {work.subtitle && (
                  <span className="text-[#846B55] dark:text-[#BFA185] font-normal text-[20px] sm:text-[22px]">
                    {work.subtitle}
                  </span>
                )}
              </h2>

              <div
                aria-hidden="true"
                className="w-10 h-px bg-[#D6D0C4] dark:bg-[#2F3733] my-4"
              />

              <p className="text-[15px] leading-[1.78] text-[#636965] dark:text-[#9BA39D]">
                <RichText text={work.description} />
              </p>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => setSelectedWorkId(work.id)}
                  aria-label={`${work.title} — ${content.ui.inspectWork}`}
                  className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 border border-[#D6D0C4] dark:border-[#2F3733] bg-[#F4F1EA]/80 dark:bg-[#181C1A]/80 text-[13px] text-[#3F5246] dark:text-[#87A692] hover:border-[#3F5246] dark:hover:border-[#87A692] hover:bg-[#3F5246] hover:text-[#F4F1EA] dark:hover:bg-[#87A692] dark:hover:text-[#181C1A] transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  <Maximize2
                    aria-hidden="true"
                    className="w-3.5 h-3.5 shrink-0"
                    strokeWidth={1.65}
                  />
                  <span>{content.ui.inspectWork}</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {selectedWork && (
        <WorkDetailModal
          work={selectedWork}
          closeLabel={content.ui.closeModal}
          onClose={() => setSelectedWorkId(null)}
        />
      )}
    </div>
  );
}
