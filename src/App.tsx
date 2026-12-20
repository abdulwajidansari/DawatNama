import { useMemo, useState } from 'react';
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

export default function App() {
  const initial = useMemo(() => parsePersonalizedUrl(window.location.search), []);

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
    setView('card');
    setShowEnvelope(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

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
          onOpen={() => setShowEnvelope(false)}
        />
      )}

      {/* Clean 3-Zone Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-[#FBF8F3]/95 backdrop-blur-md border-b border-[#C9A65C]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => setView('card')}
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
                view === 'card' && mode === 'invite' ? 'text-[#5E1159] underline underline-offset-8 decoration-[#C9A65C]' : ''
              }`}
            >
              Invitation
            </button>
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'thanks' ? 'invite' : 'thanks');
                setView('card');
              }}
              className={`hover:text-[#5E1159] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'card' && mode === 'thanks' ? 'text-[#5E1159] underline underline-offset-8 decoration-[#C9A65C]' : ''
              }`}
            >
              {mode === 'thanks' ? 'Show Invite' : 'Gratitude'}
            </button>
            <button
              type="button"
              onClick={() => handleOpenOriginalCards('full')}
              className="hover:text-[#5E1159] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Printed Card
            </button>
            <button
              type="button"
              onClick={() => setView('studio')}
              className={`hover:text-[#5E1159] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'studio' ? 'text-[#5E1159] underline underline-offset-8 decoration-[#C9A65C]' : ''
              }`}
            >
              Guest Studio
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <button
            type="button"
            onClick={() => setView(view === 'studio' ? 'card' : 'studio')}
            className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium bg-[#5E1159] hover:bg-[#430A3F] text-[#FBF8F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {view === 'studio' ? 'View Card' : 'WhatsApp Invite'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'studio' ? (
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
            isPersonalized={isPersonalized}
            onChangeLang={setLang}
            onOpenOriginalCards={handleOpenOriginalCards}
            onReplayEnvelope={() => setShowEnvelope(true)}
            onOpenStudio={() => {
              setView('studio');
              window.scrollTo({ top: 0, behavior: 'smooth' });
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
            <button
              type="button"
              onClick={() => handleOpenOriginalCards('dinner')}
              className="hover:text-[#5E1159] transition-colors cursor-pointer whitespace-nowrap"
            >
              Aqd Dinner Card
            </button>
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
                setView('studio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#5E1159] transition-colors cursor-pointer whitespace-nowrap"
            >
              WhatsApp Sender
            </button>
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
