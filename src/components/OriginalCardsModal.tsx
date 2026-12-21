import { useEffect, useState } from 'react';
import { X, Download } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

interface OriginalCardsModalProps {
  open: boolean;
  allowDinnerCard?: boolean;
  onClose: () => void;
}

export function OriginalCardsModal({
  open,
  allowDinnerCard = false,
  onClose,
}: OriginalCardsModalProps) {
  const [activeTab, setActiveTab] = useState<'full' | 'dinner'>('full');
  const [imageError, setImageError] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (open && !allowDinnerCard) {
      setActiveTab('full');
    }
  }, [open, allowDinnerCard]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const current =
    allowDinnerCard && activeTab === 'dinner'
      ? WEDDING_DATA.originalCards.aqdDinnerCard
      : WEDDING_DATA.originalCards.fullCard;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1A1816]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-label="Original Printed Invitation Card"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#FBF8F3] border border-[#C9A65C]/50 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#C9A65C]/30 bg-[#F4EFE6]">
          {allowDinnerCard ? (
            <div className="flex items-center gap-1 p-1 bg-[#EAE2D3] rounded-md">
              <button
                type="button"
                onClick={() => setActiveTab('full')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'full'
                    ? 'bg-[#FBF8F3] text-[#5E1159] shadow-xs'
                    : 'text-[#5C524A] hover:text-[#1F1B18]'
                }`}
              >
                Nikah &amp; Valima Card
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('dinner')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'dinner'
                    ? 'bg-[#FBF8F3] text-[#5E1159] shadow-xs'
                    : 'text-[#5C524A] hover:text-[#1F1B18]'
                }`}
              >
                Nikah Dinner Card
              </button>
            </div>
          ) : (
            <p className="font-display text-lg font-semibold text-[#5E1159] truncate">
              {current.titleEn}
            </p>
          )}

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={current.src}
              download={
                allowDinnerCard && activeTab === 'dinner'
                  ? 'ahmed-raza-nikah-dinner-card.jpeg'
                  : 'ahmed-raza-valima-card.jpeg'
              }
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs font-medium text-[#1F1B18] border border-[#C9A65C]/50 hover:bg-[#EAE2D3] transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close card viewer"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-[#5C524A] hover:text-[#1F1B18] hover:bg-[#EAE2D3] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6 flex items-center justify-center bg-[#2A2521]">
          {!imageError[activeTab] ? (
            <img
              src={current.src}
              alt={current.titleEn}
              referrerPolicy="no-referrer"
              onError={() => setImageError((prev) => ({ ...prev, [activeTab]: true }))}
              className="max-h-[70vh] w-auto object-contain shadow-2xl border border-[#C9A65C]/30 bg-white"
            />
          ) : (
            <div className="w-full max-w-md py-16 px-8 text-center bg-[#FBF8F3] border border-[#C9A65C]/40">
              <p className="font-display text-xl text-[#5E1159] mb-2">{current.titleEn}</p>
              <p className="font-urdu text-lg text-[#4A191B]" dir="rtl">
                {current.titleUr}
              </p>
            </div>
          )}
        </div>

        <div className="px-5 py-3 border-t border-[#C9A65C]/30 bg-[#F4EFE6] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C524A]">
          <span>{current.titleEn}</span>
          <span className="font-urdu-tight text-sm text-[#4A191B]" dir="rtl">
            {current.titleUr}
          </span>
        </div>
      </div>
    </div>
  );
}
