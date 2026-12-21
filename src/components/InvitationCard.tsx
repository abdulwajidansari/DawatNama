import { useEffect, useState } from 'react';
import { CalendarPlus, MapPin, Printer, Image as ImageIcon, Share2, MailOpen } from 'lucide-react';
import {
  AudienceType,
  CardMode,
  InviteScope,
  LanguageView,
  WEDDING_DATA,
  downloadCalendarEvent,
  formatGuestSalutation,
  getGoogleMapsUrl,
} from '../data/weddingData';
import { AmbientMotes } from './AmbientMotion';
import { CornerFlourish, CoupleCrest, OrnamentalDivider } from './Ornament';

interface InvitationCardProps {
  audienceType: AudienceType;
  generalSalutationId: string;
  guestName: string;
  honorificId: string;
  customHonorific: string;
  withFamily: boolean;
  inviteScope: InviteScope;
  lang: LanguageView;
  mode: CardMode;
  note: string;
  isPersonalized: boolean;
  onChangeLang: (lang: LanguageView) => void;
  onOpenOriginalCards: () => void;
  onReplayEnvelope: () => void;
  onOpenStudio: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: false,
  };
}

export function InvitationCard({
  audienceType,
  generalSalutationId,
  guestName,
  honorificId,
  customHonorific,
  withFamily,
  inviteScope,
  lang,
  mode,
  note,
  isPersonalized,
  onChangeLang,
  onOpenOriginalCards,
  onReplayEnvelope,
  onOpenStudio,
}: InvitationCardProps) {
  const salutation = formatGuestSalutation(
    guestName,
    honorificId,
    customHonorific,
    withFamily,
    audienceType,
    generalSalutationId
  );
  const showNikah = inviteScope === 'nikah_valima' || inviteScope === 'full';
  const showAqdDinner = inviteScope === 'full';
  const showValima = true;

  const countdownTarget =
    inviteScope === 'valima' ? WEDDING_DATA.events.valima.startIso : WEDDING_DATA.events.nikah.startIso;
  const countdownLabelEn =
    inviteScope === 'valima' ? 'Countdown to Valima Dinner' : 'Countdown to Wedding Ceremony';
  const countdownLabelUr =
    inviteScope === 'valima' ? 'دعوتِ ولیمہ میں باقی وقت' : 'محفلِ عقد میں باقی وقت';

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(countdownTarget));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(countdownTarget));
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(countdownTarget));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [countdownTarget]);

  const englishHeading =
    inviteScope === 'full'
      ? 'Nikah, Nikah Dinner & Valima'
      : inviteScope === 'valima'
      ? 'Valima Reception Invitation'
      : 'Wedding & Valima Invitation';

  const urduHeading =
    inviteScope === 'full'
      ? 'مکمل دعوت نامہ — عقد و ولیمہ'
      : inviteScope === 'valima'
      ? 'دعوتِ ولیمہ مسنونہ'
      : 'دعوتِ محفلِ عقد و ولیمہ';

  const activeEvents = [
    showNikah ? { key: 'nikah' as const, data: WEDDING_DATA.events.nikah } : null,
    showAqdDinner ? { key: 'aqdDinner' as const, data: WEDDING_DATA.events.aqdDinner } : null,
    showValima ? { key: 'valima' as const, data: WEDDING_DATA.events.valima } : null,
  ].filter(Boolean) as {
    key: 'nikah' | 'aqdDinner' | 'valima';
    data: typeof WEDDING_DATA.events.nikah;
  }[];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
      {/* Subtle utility bar above the card */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 animate-fade-up">
        <div className="flex items-center gap-1 p-1 bg-[#EFE8DA] rounded-md border border-[#C9A65C]/25">
          {(
            [
              { id: 'both', label: 'Bilingual' },
              { id: 'ur', label: 'اردو' },
              { id: 'en', label: 'English' },
            ] as { id: LanguageView; label: string }[]
          ).map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onChangeLang(option.id)}
              className={`min-h-[36px] px-3 py-1 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === option.id
                  ? 'bg-[#FBF8F3] text-[#5E1159] shadow-xs'
                  : 'text-[#5C524A] hover:text-[#1F1B18]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isPersonalized && (
            <button
              type="button"
              onClick={onReplayEnvelope}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#1F1B18] bg-[#FBF8F3] border border-[#C9A65C]/40 hover:bg-[#F4EFE6] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MailOpen className="w-4 h-4 text-[#A67C2E]" />
              <span>View Cover</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenOriginalCards()}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#1F1B18] bg-[#FBF8F3] border border-[#C9A65C]/40 hover:bg-[#F4EFE6] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ImageIcon className="w-4 h-4 text-[#A67C2E]" />
            <span>Printed Card</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#1F1B18] bg-[#FBF8F3] border border-[#C9A65C]/40 hover:bg-[#F4EFE6] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#A67C2E]" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {/* Main Ceremonial Card Shell */}
      <article className="print-card-shell relative damask-bg border border-[#C9A65C]/55 card-shadow overflow-hidden animate-fade-up animate-delay-1">
        {/* Top Charcoal & Gold Arch Ribbon with soft ambient motes */}
        <div className="relative charcoal-stripe-bg border-b border-[#C9A65C]/60 px-6 py-8 sm:py-10 text-center overflow-hidden">
          <AmbientMotes tone="gold-dark" className="opacity-70" />

          <div className="relative z-10 space-y-3">
            {lang !== 'en' && (
              <div dir="rtl" className="space-y-1">
                <p className="font-arabic text-2xl sm:text-3xl text-[#E5D4AD] animate-gold-glow">
                  {WEDDING_DATA.bismillahArabic}
                </p>
                <p className="font-arabic text-sm sm:text-base text-[#C9A65C]/90">
                  {WEDDING_DATA.duroodArabic}
                </p>
              </div>
            )}
            {lang === 'both' && <div className="w-20 h-px bg-[#C9A65C]/45 mx-auto" />}
            {lang !== 'ur' && (
              <p className="font-display italic text-base sm:text-lg text-[#E5D4AD]/95 tracking-wide">
                {WEDDING_DATA.bismillahEn}
              </p>
            )}
            <div className="pt-1">
              <CoupleCrest size="sm" />
            </div>
          </div>
        </div>

        {/* Personalized Guest Greeting Strip with subtle shimmer */}
        {(isPersonalized || guestName.trim()) && (
          <div className="gold-shimmer bg-[#5E1159] text-[#FBF8F3] px-6 py-5 text-center border-b border-[#C9A65C]/55">
            <div className="max-w-3xl mx-auto space-y-1">
              {lang !== 'en' && (
                <p className="font-urdu text-lg sm:text-2xl text-[#FBF8F3]" dir="rtl">
                  <span className="text-[#E5D4AD] text-sm sm:text-base ml-2">بخدمتِ گرامی:</span>
                  {salutation.ur}
                </p>
              )}
              {lang !== 'ur' && (
                <p className="font-display text-lg sm:text-2xl tracking-wide text-[#FBF8F3]">
                  <span className="text-[#E5D4AD] text-xs sm:text-sm tracking-[0.14em] mr-2">
                    {mode === 'thanks' ? 'With Gratitude To' : 'Cordially Inviting'}
                  </span>
                  {salutation.en}
                </p>
              )}
              {note.trim() && (
                <p className="text-sm text-[#F4EFE6]/90 italic pt-1 max-w-xl mx-auto">
                  “{note.trim()}”
                </p>
              )}
            </div>
          </div>
        )}

        {/* Inner Double-Frame Container */}
        <div className="relative p-4 sm:p-7 md:p-10">
          <CornerFlourish className="w-10 h-10 sm:w-14 sm:h-14 absolute top-3 left-3 opacity-80" />
          <CornerFlourish className="w-10 h-10 sm:w-14 sm:h-14 absolute top-3 right-3 rotate-90 opacity-80" />
          <CornerFlourish className="w-10 h-10 sm:w-14 sm:h-14 absolute bottom-3 right-3 rotate-180 opacity-80" />
          <CornerFlourish className="w-10 h-10 sm:w-14 sm:h-14 absolute bottom-3 left-3 -rotate-90 opacity-80" />

          <div className="border border-[#C9A65C]/45 bg-[#FBF8F3]/88 px-5 py-8 sm:px-10 sm:py-12">
            {mode === 'thanks' ? (
              /* IZHAR-E-TASHAKKUR (GRATITUDE) MODE */
              <div
                className={`grid gap-10 lg:gap-12 items-start ${
                  lang === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-2xl mx-auto'
                }`}
              >
                {lang !== 'ur' && (
                  <section className="text-center space-y-6 animate-fade-up animate-delay-2">
                    <div className="space-y-2">
                      <p className="text-xs tracking-[0.18em] text-[#A67C2E]">
                        Izhar-e-Tashakkur
                      </p>
                      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#5E1159] text-balance">
                        {WEDDING_DATA.thanks.headingEn}
                      </h1>
                    </div>

                    <OrnamentalDivider />

                    <p className="text-base sm:text-[17px] leading-relaxed text-[#2D2622] max-w-prose mx-auto">
                      {WEDDING_DATA.thanks.messageEn}
                    </p>

                    <div className="py-2 space-y-1">
                      <p className="font-display text-3xl sm:text-4xl font-semibold text-[#5E1159]">
                        {WEDDING_DATA.groom.nameEn}{' '}
                        <span className="font-normal text-[#A67C2E] italic">&amp;</span>{' '}
                        {WEDDING_DATA.bride.nameEn}
                      </p>
                      <p className="text-xs sm:text-sm text-[#5C524A]">
                        1st &amp; 2nd January 2027 · Parbhani
                      </p>
                    </div>

                    <p className="font-display italic text-lg text-[#4A191B]">
                      {WEDDING_DATA.thanks.closingEn}
                    </p>

                    <div className="pt-4 border-t border-[#C9A65C]/30 space-y-1">
                      <p className="font-display text-xl font-semibold text-[#1F1B18]">
                        {WEDDING_DATA.thanks.signatureEn}
                      </p>
                      <p className="text-xs sm:text-sm text-[#5C524A]">
                        {WEDDING_DATA.host.addressEn}
                      </p>
                    </div>
                  </section>
                )}

                {lang !== 'en' && (
                  <section
                    dir="rtl"
                    className={`text-center space-y-6 animate-fade-up animate-delay-3 ${
                      lang === 'both'
                        ? 'lg:border-r lg:border-[#C9A65C]/35 lg:pr-12 pt-8 lg:pt-0 border-t lg:border-t-0 border-[#C9A65C]/35'
                        : ''
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="font-arabic text-lg text-[#A67C2E]">
                        {WEDDING_DATA.thanks.subUr}
                      </p>
                      <h2 className="font-urdu text-4xl sm:text-5xl text-[#5E1159]">
                        {WEDDING_DATA.thanks.headingUr}
                      </h2>
                    </div>

                    <OrnamentalDivider />

                    <p className="font-urdu text-lg sm:text-xl text-[#2D2622] leading-[2.45]">
                      {WEDDING_DATA.thanks.messageUr}
                    </p>

                    <div className="py-2 space-y-1">
                      <p className="font-urdu text-2xl sm:text-3xl text-[#5E1159]">
                        {WEDDING_DATA.groom.nameUr}{' '}
                        <span className="text-[#A67C2E] mx-2">ہمراہ</span>{' '}
                        {WEDDING_DATA.bride.nameUr}
                      </p>
                      <p className="font-urdu-tight text-sm text-[#5C524A]">
                        ۱ و ۲ جنوری ۲۰۲۷ء · پربھنی
                      </p>
                    </div>

                    <p className="font-urdu text-base sm:text-lg text-[#4A191B]">
                      {WEDDING_DATA.thanks.closingUr}
                    </p>

                    <div className="pt-4 border-t border-[#C9A65C]/30 space-y-1">
                      <p className="font-urdu text-xl text-[#1F1B18]">
                        {WEDDING_DATA.thanks.signatureUr}
                      </p>
                      <p className="font-urdu-tight text-sm text-[#5C524A]">
                        {WEDDING_DATA.host.addressUr}
                      </p>
                    </div>
                  </section>
                )}
              </div>
            ) : (
              /* DAWAT NAMA (INVITATION) MODE — Dual-panel layout mirroring the printed card */
              <div
                className={`grid gap-10 lg:gap-12 items-stretch ${
                  lang === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-2xl mx-auto'
                }`}
              >
                {/* ENGLISH PANEL */}
                {lang !== 'ur' && (
                  <section className="flex flex-col justify-between text-center space-y-6 animate-fade-up animate-delay-2">
                    <div className="space-y-4">
                      <p className="text-xs tracking-[0.22em] text-[#A67C2E]">
                        Dawat Nama
                      </p>
                      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#5E1159] tracking-tight text-balance">
                        {englishHeading}
                      </h1>

                      <div className="pt-2 space-y-1">
                        <p className="font-display text-xl sm:text-2xl font-semibold text-[#4A191B]">
                          {WEDDING_DATA.host.en}
                        </p>
                        <p className="text-sm sm:text-base italic text-[#5C524A] max-w-md mx-auto leading-relaxed">
                          Request the pleasure of your company on the auspicious occasion of the{' '}
                          {inviteScope === 'full'
                            ? 'Wedding Ceremony, Nikah Dinner & Valima Reception'
                            : inviteScope === 'valima'
                            ? 'Valima Reception'
                            : 'Wedding Ceremony & Valima Reception'}{' '}
                          of their son
                        </p>
                      </div>
                    </div>

                    <OrnamentalDivider />

                    {/* Bride & Groom Block */}
                    <div className="space-y-3 py-1">
                      <div>
                        <p className="font-display text-4xl sm:text-[46px] font-semibold text-[#5E1159] leading-tight">
                          {WEDDING_DATA.groom.nameEn}
                        </p>
                        <p className="text-xs sm:text-sm text-[#5C524A]">
                          ({WEDDING_DATA.groom.degree})
                        </p>
                      </div>

                      <p className="font-display italic text-xl text-[#A67C2E]">with</p>

                      <div>
                        <p className="font-display text-4xl sm:text-[46px] font-semibold text-[#5E1159] leading-tight">
                          {WEDDING_DATA.bride.nameEn}
                        </p>
                        <p className="text-xs sm:text-sm text-[#5C524A]">
                          ({WEDDING_DATA.bride.degree})
                        </p>
                        <p className="text-sm text-[#4A191B] mt-1.5">
                          {WEDDING_DATA.bride.lineageEn} · {WEDDING_DATA.bride.addressEn}
                        </p>
                      </div>
                    </div>

                    <OrnamentalDivider />

                    {/* Events Timeline List */}
                    <div className="space-y-5">
                      {activeEvents.map(({ key, data }) => (
                        <div key={key} className="space-y-1">
                          <p className="text-xs tracking-[0.14em] text-[#A67C2E]">
                            {data.dayLabelEn}
                          </p>
                          <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#5E1159]">
                            {data.titleEn}
                          </h3>
                          <p className="text-sm sm:text-base font-medium text-[#1F1B18]">
                            {data.dateEn}
                          </p>
                          <p className="text-xs sm:text-sm text-[#5C524A]">
                            {data.hijriEn} · {data.timeEn}
                          </p>
                          <p className="text-sm sm:text-base text-[#4A191B] pt-0.5">
                            {data.venueEn}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-5 border-t border-[#C9A65C]/30">
                      <p className="font-display italic text-base text-[#5C524A]">
                        {WEDDING_DATA.compliments.en}
                      </p>
                    </div>
                  </section>
                )}

                {/* URDU PANEL */}
                {lang !== 'en' && (
                  <section
                    dir="rtl"
                    className={`flex flex-col justify-between text-center space-y-5 animate-fade-up animate-delay-3 ${
                      lang === 'both'
                        ? 'lg:border-r lg:border-[#C9A65C]/35 lg:pr-12 pt-10 lg:pt-0 border-t lg:border-t-0 border-[#C9A65C]/35'
                        : ''
                    }`}
                  >
                    <div className="space-y-4">
                      <h2 className="font-urdu text-3xl sm:text-4xl text-[#5E1159] leading-[2.4] py-1 px-2">
                        {urduHeading}
                      </h2>

                      <div className="pt-1 space-y-2">
                        <div className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 px-2">
                          <span className="font-urdu-tight text-sm sm:text-base text-[#4A191B] px-1">
                            {WEDDING_DATA.groom.titleUr}
                          </span>
                          <span className="font-urdu text-3xl sm:text-[34px] text-[#5E1159] leading-[2.4] px-2">
                            {WEDDING_DATA.groom.nameUr}
                          </span>
                          <span className="font-urdu-tight text-sm sm:text-base text-[#4A191B] px-1">
                            {WEDDING_DATA.groom.duaUr}
                          </span>
                        </div>
                        <p className="text-xs text-[#5C524A] pt-0.5" dir="ltr">
                          ({WEDDING_DATA.groom.degree})
                        </p>
                        <p className="font-urdu-tight text-sm sm:text-base text-[#1F1B18]">
                          {WEDDING_DATA.groom.lineageUr} · {WEDDING_DATA.groom.addressUr}
                        </p>
                      </div>

                      <p className="font-urdu-tight text-base text-[#A67C2E] py-1">ہمراہ</p>

                      <div className="space-y-2">
                        <div className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 px-2">
                          <span className="font-urdu-tight text-sm sm:text-base text-[#4A191B] px-1">
                            {WEDDING_DATA.bride.titleUr}
                          </span>
                          <span className="font-urdu text-3xl sm:text-[34px] text-[#5E1159] leading-[2.4] px-2">
                            {WEDDING_DATA.bride.nameUr}
                          </span>
                          <span className="font-urdu-tight text-sm sm:text-base text-[#4A191B] px-1">
                            {WEDDING_DATA.bride.duaUr}
                          </span>
                        </div>
                        <p className="text-xs text-[#5C524A] pt-0.5" dir="ltr">
                          ({WEDDING_DATA.bride.degree})
                        </p>
                        <p className="font-urdu-tight text-sm sm:text-base text-[#1F1B18]">
                          {WEDDING_DATA.bride.lineageUr} · {WEDDING_DATA.bride.addressUr}
                        </p>
                      </div>

                      <p className="font-urdu text-sm sm:text-base text-[#4A191B] leading-[2.4] max-w-md mx-auto pt-2 px-2">
                        سے رشتہ مناکحت انجام پانا بفضلِ تعالیٰ طے پایا ہے، لہٰذا{' '}
                        {inviteScope === 'full'
                          ? 'محفلِ عقد، دعوتِ طعامِ عقد و ضیافتِ ولیمہ میں آپ کی شرکت و طعام کے متمنی:'
                          : inviteScope === 'valima'
                          ? 'ضیافتِ ولیمہ میں آپ کی شرکت و طعام کے متمنی:'
                          : 'محفلِ عقد میں شرکت اور ضیافتِ ولیمہ میں طعام کے متمنی:'}
                      </p>

                      <div className="pt-2 space-y-1.5">
                        <p className="font-urdu text-xl sm:text-2xl text-[#5E1159] leading-[2.4] px-2">
                          {WEDDING_DATA.host.ur}
                        </p>
                        <p className="font-urdu-tight text-xs sm:text-sm text-[#5C524A] leading-[2.1]">
                          ({WEDDING_DATA.host.rolesUr})
                        </p>
                        <p className="font-urdu-tight text-xs sm:text-sm text-[#5C524A] leading-[2.1]">
                          {WEDDING_DATA.host.addressUr}
                        </p>
                      </div>
                    </div>

                    <OrnamentalDivider />

                    {/* Urdu Events */}
                    <div className="space-y-5">
                      {activeEvents.map(({ key, data }) => (
                        <div key={key} className="space-y-0.5">
                          <h3 className="font-urdu text-xl sm:text-2xl text-[#5E1159]">
                            {data.titleUr}
                          </h3>
                          <p className="font-urdu-tight text-sm sm:text-base text-[#1F1B18]">
                            {data.dateUr}
                          </p>
                          <p className="font-urdu-tight text-sm text-[#5C524A]">
                            {data.dayTimeUr}
                          </p>
                          <p className="font-urdu-tight text-sm sm:text-base text-[#4A191B]">
                            {data.venueUr}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-5 border-t border-[#C9A65C]/30">
                      <p className="font-urdu-tight text-sm sm:text-base text-[#5C524A]">
                        {WEDDING_DATA.compliments.ur}
                      </p>
                    </div>
                  </section>
                )}
              </div>
            )}
          </div>
        </div>
      </article>

      {/* Practical Event Strip (Directions, Add to Calendar & Countdown) — only in invite mode */}
      {mode === 'invite' && (
        <section className="no-print space-y-6 pt-2 animate-fade-up animate-delay-3">
          {/* Countdown Ribbon */}
          {!timeLeft.passed && (
            <div className="relative charcoal-stripe-bg border border-[#C9A65C]/45 px-6 py-7 text-center text-[#FBF8F3] overflow-hidden">
              <AmbientMotes tone="gold-dark" className="opacity-50" />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mb-5">
                  <p className="text-xs tracking-[0.18em] text-[#E5D4AD]">
                    {countdownLabelEn}
                  </p>
                  <span className="text-[#C9A65C]/50 hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <p className="font-urdu-tight text-sm text-[#E5D4AD]" dir="rtl">
                    {countdownLabelUr}
                  </p>
                </div>
                <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-lg mx-auto">
                  {[
                    { label: 'Days', value: timeLeft.days },
                    { label: 'Hours', value: timeLeft.hours },
                    { label: 'Minutes', value: timeLeft.minutes },
                    { label: 'Seconds', value: timeLeft.seconds },
                  ].map((unit) => (
                    <div key={unit.label} className="space-y-1">
                      <div className="font-display text-3xl sm:text-5xl font-semibold text-[#E5D4AD] tabular-nums">
                        {String(unit.value).padStart(2, '0')}
                      </div>
                      <div className="text-xs text-[#D6CEBE]/80">{unit.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Event Schedule, Map & Calendar Actions with subtle hover lift */}
          <div
            className={`grid gap-5 ${
              activeEvents.length === 1
                ? 'grid-cols-1 max-w-xl mx-auto'
                : activeEvents.length === 2
                ? 'grid-cols-1 md:grid-cols-2'
                : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {activeEvents.map(({ key, data }) => (
              <div
                key={key}
                className="bg-[#FFFFFF] border border-[#C9A65C]/35 p-6 flex flex-col justify-between gap-5 transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="space-y-2">
                  <p className="text-xs text-[#A67C2E]">
                    {data.dayLabelEn} · {data.hijriEn}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#5E1159]">
                    {data.titleEn}
                  </h3>
                  <p className="text-sm font-medium text-[#1F1B18]">
                    {data.dateEn} · {data.timeEn}
                  </p>
                  <p className="text-sm text-[#5C524A]">{data.venueEn}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#E5D4AD]/60">
                  <a
                    href={getGoogleMapsUrl(data.mapsQuery)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-medium bg-[#5E1159] hover:bg-[#430A3F] active:scale-[0.98] text-[#FBF8F3] transition-all whitespace-nowrap"
                  >
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>Directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => downloadCalendarEvent(key)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-medium border border-[#C9A65C]/50 text-[#1F1B18] hover:bg-[#F4EFE6] active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer"
                  >
                    <CalendarPlus className="w-4 h-4 text-[#A67C2E] shrink-0" />
                    <span>Add to Calendar</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Subtle host callout at bottom — shown only on the master link */}
      {!isPersonalized && (
        <div className="no-print border-t border-[#C9A65C]/30 pt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="font-display text-lg font-semibold text-[#1F1B18]">
              Send Personalized or General Invites on WhatsApp
            </p>
            <p className="text-xs sm:text-sm text-[#5C524A]">
              Send to a named guest or share a ready broadcast message—choose Nikah &amp; Valima, Full with Nikah Dinner, or Gratitude mode.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenStudio}
            className="gold-shimmer inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-[#1F1B18] hover:bg-[#3A322C] active:scale-[0.98] text-[#FBF8F3] text-sm font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-[#C9A65C]" />
            <span>Open WhatsApp Sender</span>
          </button>
        </div>
      )}
    </div>
  );
}
