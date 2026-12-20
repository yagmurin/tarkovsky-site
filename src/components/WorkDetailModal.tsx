import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { type WorkItem } from '../data/tarkovskyData';
import { ExhibitionImage } from './ExhibitionImage';
import { RichText } from './RichText';

interface WorkDetailModalProps {
  work: WorkItem;
  closeLabel: string;
  onClose: () => void;
}

export function WorkDetailModal({
  work,
  closeLabel,
  onClose,
}: WorkDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      data-testid="work-modal-backdrop"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-[#181C1A]/70 dark:bg-[#0B0E0C]/82 backdrop-blur-[2px]"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="work-modal-title"
        data-testid="work-modal-dialog"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#F4F1EA] dark:bg-[#222825] border border-[#D6D0C4] dark:border-[#2F3733] overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-7 sm:py-4 border-b border-[#D6D0C4] dark:border-[#2F3733] bg-[#EAE6DC]/70 dark:bg-[#181C1A]/75 shrink-0">
          <h2
            id="work-modal-title"
            className="font-serif text-[22px] sm:text-[28px] font-medium leading-[1.2] text-[#2C302E] dark:text-[#E6E2D8]"
          >
            {work.title}{' '}
            {work.subtitle && (
              <span className="text-[#846B55] dark:text-[#BFA185] font-normal text-[18px] sm:text-[22px]">
                {work.subtitle}
              </span>
            )}
          </h2>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex items-center justify-center min-h-[42px] min-w-[42px] -mr-1.5 border border-transparent hover:border-[#D6D0C4] dark:hover:border-[#2F3733] text-[#636965] dark:text-[#9BA39D] hover:text-[#2C302E] dark:hover:text-[#E6E2D8] transition-colors duration-200 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="overflow-y-auto">
          <div className="bg-[#EAE6DC] dark:bg-[#181C1A] border-b border-[#D6D0C4] dark:border-[#2F3733]">
            <ExhibitionImage
              src={work.imageSrc}
              alt={work.imageAlt}
              variant="work"
              className="aspect-[16/9] w-full"
            />
          </div>

          <div className="px-6 py-6 sm:px-9 sm:py-8">
            <p className="text-[15.5px] sm:text-[16.5px] leading-[1.85] text-[#2C302E] dark:text-[#E6E2D8]">
              <RichText text={work.description} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
