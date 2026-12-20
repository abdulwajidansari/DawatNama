import { useEffect, useMemo, useState } from 'react';
import { Volume2, VolumeX, ArrowLeft } from 'lucide-react';
import { EnvelopeOverlay } from './components/EnvelopeOverlay';
import { InvitationCard } from './components/InvitationCard';
import { OriginalCardsModal } from './components/OriginalCardsModal';
import { WhatsAppStudio } from './components/WhatsAppStudio';
import {
  CardMode,
  InviteScope,
  LanguageView,
  WEDDING_DATA,
  parsePersonalizedUrl,
} from './data/weddingData';
import {
  getSoundEnabled,
  playEnvelopeOpenTone,
  playIslamicTapTone,
  setSoundEnabled,
} from './utils/islamicTone';

export default function App() {
  const initial = useMemo(() => parsePersonalizedUrl(window.location.search), []);

  // Guest mode hides all host WhatsApp sending / studio / mode-switching controls.
  // Only the master link (no guest query parameters) can send invitations.
  const [isGuestLink] = useState(initial.isPersonalized);
  const [isHostPreview, setIsHostPreview] = useState(false);

  const [view, setView] = useState<'card' | 'studio'>(initial.initialView);
  const [guestName, setGuestName] = useState(initial.to);
  const [honorificId, setHonorificId] = useState(initial.honorificId);
  const [customHonorific, setCustomHonorific] = useState(initial.customHonorific);
  const [withFamily, setWithFamily] = useState(initial.withFamily);
  const [inviteScope, setInviteScope] = useState<InviteScope>(initial.inviteScope);
  const [lang, setLang] = useState<LanguageView>(initial.lang);
  const [mode, setMode] = useState<CardMode>(initial.mode);
  const [note, setNote] = useState(initial.note);
  const [isPersonalized, setIsPersonalized] = useState(initial.isPersonalized);

  // Show the ceremonial envelope overlay automatically when opening a personalized guest link
  const [showEnvelope, setShowEnvelope] = useState(initial.isPersonalized && initial.initialView === 'card');

  const [originalModalOpen, setOriginalModalOpen] = useState(false);
  const [originalModalTab, setOriginalModalTab] = useState<'full' | 'dinner'>('full');

  const [soundOn, setSoundOn] = useState(() => getSoundEnabled());

  // Play a gentle Islamic (Maqam Hijaz) chime on every click/tap anywhere on the invitation
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      // Dedicated tones handled directly by these buttons
      if (target.closest('[data-sound="envelope"]') || target.closest('[data-sound="toggle"]')) {
        return;
      }
      playIslamicTapTone();
    };

    document.addEventListener('click', handleGlobalClick, true);
    return () => document.removeEventListener('click', handleGlobalClick, true);
  }, []);

  function handleToggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) {
      playIslamicTapTone();
    }
  }

  function handleOpenEnvelope() {
    playEnvelopeOpenTone();
    setShowEnvelope(false);
  }

  function handleOpenOriginalCards(tab: 'full' | 'dinner') {
    setOriginalModalTab(tab);
    setOriginalModalOpen(true);
  }

  function handlePreviewGuest(params: {
    name: string;
    honorificId: string;
    customHonorific: string;
    withFamily: boolean;
    inviteScope: InviteScope;
    lang: LanguageView;
    mode: CardMode;
    note: string;
  }) {
    setGuestName(params.name);
    setHonorificId(params.honorificId);
    setCustomHonorific(params.customHonorific);
    setWithFamily(params.withFamily);
    setInviteScope(params.inviteScope);
    setLang(params.lang);
    setMode(params.mode);
    setNote(params.note);
    setIsPersonalized(true);
    setIsHostPreview(true);
    setView('card');
    setShowEnvelope(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  const showHostControls = !isGuestLink;

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#1F1B18]">
      {/* Ceremonial Envelope Reveal Overlay */}
      {showEnvelope && (
        <EnvelopeOverlay
          guestName={guestName}
          honorificId={honorificId}
          customHonorific={customHonorific}
          withFamily={withFamily}
          inviteScope={inviteScope}
          lang={lang}
          mode={mode}
          onOpen={handleOpenEnvelope}
        />
      )}

      {/* Clean 3-Zone Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#C9A65C]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 sm:gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => {
              if (showHostControls) setView('card');
              else window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#5E1159] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Dawat Nama
          </button>

          {/* Zone 2: Concise Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C524A]">
            <button
              type="button"
              onClick={() => setView('card')}
              className={`hover:text-[#5E1159] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'card' && mode === 'invite'
                  ? 'text-[#5E1159] underline underline-offset-8 decoration-[#C9A65C]'
                  : ''
              }`}
            >
              {mode === 'thanks' && isGuestLink ? 'Gratitude Note' : 'Invitation'}
            </button>

            {showHostControls && (
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'thanks' ? 'invite' : 'thanks');
                  setView('card');
                }}
                className={`hover:text-[#5E1159] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === 'card' && mode === 'thanks'
                    ? 'text-[#5E1159] underline underline-offset-8 decoration-[#C9A65C]'
                    : ''
                }`}
              >
                {mode === 'thanks' ? 'Show Invite' : 'Gratitude'}
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                handleOpenOriginalCards(inviteScope === 'aqd_dinner' ? 'dinner' : 'full')
              }
              className="hover:text-[#5E1159] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Printed Card
            </button>

            {showHostControls && (
              <button
                type="button"
                onClick={() => setView('studio')}
                className={`hover:text-[#5E1159] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === 'studio'
                    ? 'text-[#5E1159] underline underline-offset-8 decoration-[#C9A65C]'
                    : ''
                }`}
              >
                Guest Studio
              </button>
            )}
          </nav>

          {/* Zone 3: Sound Control + Single Contextual Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-sound="toggle"
              onClick={handleToggleSound}
              aria-label={soundOn ? 'Mute tone' : 'Enable tone'}
              title={soundOn ? 'Islamic chime on (click to mute)' : 'Sound muted (click to enable)'}
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center border border-[#C9A65C]/40 bg-[#FBF8F3] text-[#5E1159] hover:bg-[#F4EFE6] transition-colors cursor-pointer shrink-0"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-[#8C8074]" />}
            </button>

            {showHostControls ? (
              <button
                type="button"
                onClick={() => {
                  setIsHostPreview(false);
                  setView(view === 'studio' ? 'card' : 'studio');
                }}
                className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium bg-[#5E1159] hover:bg-[#430A3F] text-[#FBF8F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {view === 'studio' ? 'View Card' : 'WhatsApp Invite'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() =>
                  handleOpenOriginalCards(inviteScope === 'aqd_dinner' ? 'dinner' : 'full')
                }
                className="md:hidden min-h-[40px] px-3.5 py-2 text-xs font-medium bg-[#5E1159] hover:bg-[#430A3F] text-[#FBF8F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Printed Card
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Host-only preview notice (never shown on actual guest links) */}
      {showHostControls && isHostPreview && view === 'card' && (
        <div className="no-print bg-[#EFE8DA] border-b border-[#C9A65C]/35 px-4 py-2.5 text-center">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-3 text-xs text-[#4A191B]">
            <span>Previewing guest view (guests will not see WhatsApp sending options).</span>
            <button
              type="button"
              onClick={() => {
                setIsHostPreview(false);
                setView('studio');
              }}
              className="inline-flex items-center gap-1 font-medium text-[#5E1159] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Studio</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {showHostControls && view === 'studio' ? (
          <WhatsAppStudio onPreviewGuest={handlePreviewGuest} />
        ) : (
          <InvitationCard
            guestName={guestName}
            honorificId={honorificId}
            customHonorific={customHonorific}
            withFamily={withFamily}
            inviteScope={inviteScope}
            lang={lang}
            mode={mode}
            note={note}
            isPersonalized={isGuestLink || isPersonalized}
            onChangeLang={setLang}
            onOpenOriginalCards={handleOpenOriginalCards}
            onReplayEnvelope={() => setShowEnvelope(true)}
            onOpenStudio={() => {
              if (showHostControls) {
                setIsHostPreview(false);
                setView('studio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="no-print border-t border-[#C9A65C]/30 bg-[#F4EFE6]/70 py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-0.5">
            <p className="font-display text-lg font-semibold text-[#5E1159]">
              {WEDDING_DATA.groom.nameEn} &amp; {WEDDING_DATA.bride.nameEn}
            </p>
            <p className="text-xs text-[#5C524A]">
              1st &amp; 2nd January 2027 · {WEDDING_DATA.host.addressEn}
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs font-medium text-[#5C524A]">
            {(showHostControls || inviteScope === 'full' || inviteScope === 'aqd_dinner') && (
              <button
                type="button"
                onClick={() => handleOpenOriginalCards('dinner')}
                className="hover:text-[#5E1159] transition-colors cursor-pointer whitespace-nowrap"
              >
                Aqd Dinner Card
              </button>
            )}
            {showHostControls && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setMode(mode === 'thanks' ? 'invite' : 'thanks');
                    setView('card');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#5E1159] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {mode === 'thanks' ? 'Switch to Invitation' : 'Izhar-e-Tashakkur'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsHostPreview(false);
                    setView('studio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#5E1159] transition-colors cursor-pointer whitespace-nowrap"
                >
                  WhatsApp Sender
                </button>
              </>
            )}
            {isGuestLink && (
              <button
                type="button"
                onClick={() => handleOpenOriginalCards('full')}
                className="hover:text-[#5E1159] transition-colors cursor-pointer whitespace-nowrap"
              >
                Wedding &amp; Valima Card
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Original Printed Cards Viewer */}
      <OriginalCardsModal
        open={originalModalOpen}
        initialTab={originalModalTab}
        onClose={() => setOriginalModalOpen(false)}
      />
    </div>
  );
}
