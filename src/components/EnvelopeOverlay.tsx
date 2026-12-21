import { useState } from 'react';
import { MailOpen } from 'lucide-react';
import {
  AudienceType,
  CardMode,
  InviteScope,
  LanguageView,
  WEDDING_DATA,
  formatGuestSalutation,
} from '../data/weddingData';
import { AmbientMotes } from './AmbientMotion';
import { CornerFlourish, CoupleCrest } from './Ornament';

interface EnvelopeOverlayProps {
  audienceType: AudienceType;
  generalSalutationId: string;
  guestName: string;
  honorificId: string;
  customHonorific: string;
  withFamily: boolean;
  inviteScope: InviteScope;
  lang: LanguageView;
  mode: CardMode;
  onOpen: () => void;
}

export function EnvelopeOverlay({
  audienceType,
  generalSalutationId,
  guestName,
  honorificId,
  customHonorific,
  withFamily,
  inviteScope,
  lang,
  mode,
  onOpen,
}: EnvelopeOverlayProps) {
  const [isOpening, setIsOpening] = useState(false);

  const salutation = formatGuestSalutation(
    guestName,
    honorificId,
    customHonorific,
    withFamily,
    audienceType,
    generalSalutationId
  );

  const scopeTitleUr =
    mode === 'thanks'
      ? 'اظہارِ تشکر'
      : inviteScope === 'full'
      ? 'مکمل دعوت نامہ — عقد، طعام و ولیمہ'
      : inviteScope === 'valima'
      ? 'دعوتِ ولیمہ مسنونہ'
      : 'دعوت نامہ — عقد و ولیمہ';

  const scopeTitleEn =
    mode === 'thanks'
      ? 'Heartfelt Gratitude'
      : inviteScope === 'full'
      ? 'Nikah, Nikah Dinner & Valima'
      : inviteScope === 'valima'
      ? 'Valima Reception Invitation'
      : 'Wedding Ceremony & Valima';

  function handleOpenClick() {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 520);
  }

  return (
    <div
      className={`fixed inset-0 z-50 charcoal-stripe-bg flex items-center justify-center p-4 sm:p-6 overflow-hidden ${
        isOpening ? 'animate-envelope-exit pointer-events-none' : ''
      }`}
    >
      <AmbientMotes tone="gold-dark" />

      <div className="relative z-10 w-full max-w-xl bg-[#1F1C19]/92 border border-[#C9A65C]/50 shadow-2xl px-6 py-10 sm:px-12 sm:py-14 text-center animate-fade-up">
        <CornerFlourish className="w-10 h-10 sm:w-12 sm:h-12 absolute top-3 left-3 opacity-85" />
        <CornerFlourish className="w-10 h-10 sm:w-12 sm:h-12 absolute top-3 right-3 rotate-90 opacity-85" />
        <CornerFlourish className="w-10 h-10 sm:w-12 sm:h-12 absolute bottom-3 right-3 rotate-180 opacity-85" />
        <CornerFlourish className="w-10 h-10 sm:w-12 sm:h-12 absolute bottom-3 left-3 -rotate-90 opacity-85" />

        <div className="space-y-2 mb-6 animate-fade-up animate-delay-1">
          <p className="font-arabic text-xl sm:text-2xl text-[#E5D4AD] animate-gold-glow" dir="rtl">
            {WEDDING_DATA.bismillahArabic}
          </p>
          <p className="text-xs tracking-[0.2em] text-[#C9A65C]/85">
            {mode === 'thanks' ? 'Izhar-e-Tashakkur' : 'Dawat Nama'}
          </p>
        </div>

        <div className="animate-fade-up animate-delay-2">
          <CoupleCrest />
        </div>

        <div className="mt-5 mb-6 space-y-1.5 animate-fade-up animate-delay-2">
          {lang !== 'en' && (
            <p className="font-urdu text-2xl sm:text-3xl text-[#F4EFE6]" dir="rtl">
              {scopeTitleUr}
            </p>
          )}
          {lang !== 'ur' && (
            <p className="font-display text-2xl sm:text-3xl font-medium text-[#E5D4AD] tracking-wide">
              {scopeTitleEn}
            </p>
          )}
          <p className="text-xs sm:text-sm text-[#D6CEBE]/80 pt-1">
            Ahmed Raza &amp; Binish Anam · Parbhani
          </p>
        </div>

        <div className="border-y border-[#C9A65C]/35 py-6 my-6 space-y-2.5 bg-[#161412]/45 animate-fade-up animate-delay-3">
          {lang !== 'en' && (
            <div dir="rtl" className="space-y-0.5">
              <p className="font-urdu-tight text-sm text-[#C9A65C]">بخدمتِ گرامی</p>
              <p className="font-urdu text-xl sm:text-2xl text-[#FBF8F3] font-medium">
                {salutation.ur}
              </p>
            </div>
          )}

          {lang === 'both' && <div className="w-16 h-px bg-[#C9A65C]/35 mx-auto my-2" />}

          {lang !== 'ur' && (
            <div className="space-y-1">
              <p className="text-xs tracking-[0.14em] text-[#C9A65C]">
                {mode === 'thanks' ? 'With sincere thanks to' : 'Cordially inviting'}
              </p>
              <p className="font-display text-2xl sm:text-[26px] text-[#FBF8F3] font-semibold">
                {salutation.en}
              </p>
            </div>
          )}
        </div>

        <div className="animate-fade-up animate-delay-4">
          <button
            type="button"
            data-sound="envelope"
            onClick={handleOpenClick}
            className="gold-shimmer inline-flex items-center justify-center gap-2.5 min-h-[50px] px-9 py-3 bg-[#C9A65C] hover:bg-[#D5B570] active:scale-[0.98] text-[#1A1816] font-medium text-sm sm:text-base transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5D4AD] whitespace-nowrap shadow-lg"
          >
            <MailOpen className="w-4 h-4 shrink-0" />
            <span>
              {lang === 'ur'
                ? mode === 'thanks'
                  ? 'تشکر نامہ کھولیں'
                  : 'دعوت نامہ کھولیں'
                : mode === 'thanks'
                ? 'Open Gratitude Note'
                : 'Open Invitation'}
            </span>
          </button>
        </div>

        <p className="text-xs text-[#C9A65C]/70 mt-6 animate-fade-up animate-delay-4">
          {WEDDING_DATA.host.en}
        </p>
      </div>
    </div>
  );
}
