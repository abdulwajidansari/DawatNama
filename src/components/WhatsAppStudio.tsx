import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Plus,
  Search,
  Send,
  Trash2,
  UserPlus,
} from 'lucide-react';
import {
  AudienceType,
  CardMode,
  GENERAL_SALUTATIONS,
  GuestRecord,
  HONORIFICS,
  INVITE_SCOPES,
  InviteScope,
  LanguageView,
  buildPersonalizedUrl,
  buildWhatsAppLink,
  formatGuestSalutation,
  formatWhatsAppMessage,
} from '../data/weddingData';

const STORAGE_KEY = 'dawat_nama_guest_list_v1';

interface WhatsAppStudioProps {
  onPreviewGuest: (params: {
    audienceType: AudienceType;
    generalSalutationId: string;
    name: string;
    honorificId: string;
    customHonorific: string;
    withFamily: boolean;
    inviteScope: InviteScope;
    lang: LanguageView;
    mode: CardMode;
    note: string;
  }) => void;
}

function loadGuests(): GuestRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((g) => ({
      ...g,
      inviteScope:
        g.inviteScope === 'full' || g.inviteScope === 'valima' || g.inviteScope === 'nikah_valima'
          ? g.inviteScope
          : g.inviteScope === 'aqd_dinner'
          ? 'full'
          : 'nikah_valima',
    }));
  } catch {
    return [];
  }
}

export function WhatsAppStudio({ onPreviewGuest }: WhatsAppStudioProps) {
  const [audienceType, setAudienceType] = useState<AudienceType>('named');
  const [generalSalutationId, setGeneralSalutationId] = useState('guests');
  const [name, setName] = useState('');
  const [honorificId, setHonorificId] = useState('janab');
  const [customHonorific, setCustomHonorific] = useState('');
  const [withFamily, setWithFamily] = useState(true);
  // Default: Nikah (1 Jan Asar) & Valima Dinner (2 Jan Magrib)
  const [inviteScope, setInviteScope] = useState<InviteScope>('nikah_valima');
  const [lang, setLang] = useState<LanguageView>('both');
  const [mode, setMode] = useState<CardMode>('invite');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [baseUrl, setBaseUrl] = useState(() =>
    typeof window !== 'undefined' ? window.location.origin : ''
  );

  const [guests, setGuests] = useState<GuestRecord[]>(() => loadGuests());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'sent'>('all');
  const [showBulkAdd, setShowBulkAdd] = useState(false);
  const [bulkText, setBulkText] = useState('');

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(guests));
    } catch {
      // Ignore storage quota errors
    }
  }, [guests]);

  const effectiveBaseUrl = useMemo(() => {
    const trimmed = baseUrl.trim().replace(/\/+$/, '');
    if (trimmed && /^https?:\/\//i.test(trimmed)) return trimmed;
    return typeof window !== 'undefined' ? window.location.origin : 'https://example.com';
  }, [baseUrl]);

  const salutation = useMemo(
    () =>
      formatGuestSalutation(
        name,
        honorificId,
        customHonorific,
        withFamily,
        audienceType,
        generalSalutationId
      ),
    [name, honorificId, customHonorific, withFamily, audienceType, generalSalutationId]
  );

  const inviteUrl = useMemo(
    () =>
      buildPersonalizedUrl(effectiveBaseUrl, {
        audienceType,
        generalSalutationId,
        name,
        honorificId,
        customHonorific,
        withFamily,
        inviteScope,
        lang,
        mode,
        note,
      }),
    [
      effectiveBaseUrl,
      audienceType,
      generalSalutationId,
      name,
      honorificId,
      customHonorific,
      withFamily,
      inviteScope,
      lang,
      mode,
      note,
    ]
  );

  const whatsAppMessage = useMemo(
    () =>
      formatWhatsAppMessage({
        audienceType,
        generalSalutationId,
        name,
        honorificId,
        customHonorific,
        withFamily,
        inviteScope,
        lang,
        mode,
        note,
        inviteUrl,
      }),
    [
      audienceType,
      generalSalutationId,
      name,
      honorificId,
      customHonorific,
      withFamily,
      inviteScope,
      lang,
      mode,
      note,
      inviteUrl,
    ]
  );

  const whatsAppHref = useMemo(
    () => buildWhatsAppLink(audienceType === 'general' ? '' : phone, whatsAppMessage),
    [audienceType, phone, whatsAppMessage]
  );

  async function copyText(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1800);
  }

  function handleSaveGuest(markSent = false) {
    const cleanName = name.trim();
    if (!cleanName || audienceType === 'general') return;

    const record: GuestRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName,
      honorificId,
      customHonorific: customHonorific.trim(),
      withFamily,
      inviteScope,
      lang,
      mode,
      phone: phone.trim(),
      note: note.trim(),
      sentAt: markSent ? new Date().toISOString() : null,
      createdAt: new Date().toISOString(),
    };

    setGuests((prev) => [record, ...prev]);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  }

  function handleBulkImport() {
    const lines = bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const newRecords: GuestRecord[] = lines.map((line, index) => {
      const [rawName, rawPhone] = line.split(',').map((p) => p.trim());
      return {
        id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
        name: rawName || line,
        honorificId,
        customHonorific: customHonorific.trim(),
        withFamily,
        inviteScope,
        lang,
        mode,
        phone: rawPhone || '',
        note: '',
        sentAt: null,
        createdAt: new Date().toISOString(),
      };
    });

    setGuests((prev) => [...newRecords, ...prev]);
    setBulkText('');
    setShowBulkAdd(false);
  }

  function markGuestSent(id: string) {
    setGuests((prev) =>
      prev.map((g) => (g.id === id ? { ...g, sentAt: new Date().toISOString() } : g))
    );
  }

  function removeGuest(id: string) {
    setGuests((prev) => prev.filter((g) => g.id !== id));
  }

  function loadGuestIntoForm(g: GuestRecord) {
    setAudienceType('named');
    setName(g.name);
    setHonorificId(g.honorificId);
    setCustomHonorific(g.customHonorific);
    setWithFamily(g.withFamily);
    setInviteScope(g.inviteScope);
    setLang(g.lang);
    setMode(g.mode);
    setPhone(g.phone);
    setNote(g.note);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function exportGuestsCsv() {
    if (guests.length === 0) return;
    const header = [
      'Name',
      'Honorific',
      'With Family',
      'Card Type',
      'Mode',
      'Language',
      'Phone',
      'Status',
      'Link',
    ];
    const rows = guests.map((g) => {
      const link = buildPersonalizedUrl(effectiveBaseUrl, {
        ...g,
        audienceType: 'named',
      });
      return [
        g.name,
        g.honorificId === 'custom' ? g.customHonorific : g.honorificId,
        g.withFamily ? 'Yes' : 'No',
        g.inviteScope,
        g.mode,
        g.lang,
        g.phone,
        g.sentAt ? 'Sent' : 'Pending',
        link,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',');
    });
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dawat-nama-guest-list.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const filteredGuests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return guests.filter((g) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'sent' && Boolean(g.sentAt)) ||
        (statusFilter === 'pending' && !g.sentAt);
      if (!matchesStatus) return false;
      if (!q) return true;
      return g.name.toLowerCase().includes(q) || g.phone.toLowerCase().includes(q);
    });
  }, [guests, searchQuery, statusFilter]);

  const sentCount = guests.filter((g) => g.sentAt).length;
  const pendingCount = guests.length - sentCount;

  const currentScopeMeta = INVITE_SCOPES.find((s) => s.id === inviteScope) || INVITE_SCOPES[0];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10 animate-fade-up">
      {/* Studio Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#C9A65C]/35 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs tracking-[0.16em] text-[#A67C2E]">
            Master WhatsApp Sender · Personal &amp; General
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#5E1159] text-balance">
            Send Wedding Invitations
          </h1>
          <p className="text-sm text-[#5C524A] max-w-2xl">
            Send a named invitation to special guests or switch to{' '}
            <span className="font-medium text-[#1F1B18]">General (Aam)</span> to forward one clean
            message to groups and relatives.
          </p>
        </div>

        {/* Mode Toggle: Invitation vs Thanks */}
        <div
          className="inline-flex items-center gap-1 p-1 bg-[#EFE8DA] border border-[#C9A65C]/30 rounded-md self-start md:self-auto"
          role="group"
          aria-label="Card Mode"
        >
          <button
            type="button"
            onClick={() => setMode('invite')}
            className={`min-h-[40px] px-4 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'invite'
                ? 'bg-[#5E1159] text-[#FBF8F3] shadow-xs'
                : 'text-[#5C524A] hover:text-[#1F1B18]'
            }`}
          >
            Dawat Nama
          </button>
          <button
            type="button"
            onClick={() => setMode('thanks')}
            className={`min-h-[40px] px-4 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'thanks'
                ? 'bg-[#5E1159] text-[#FBF8F3] shadow-xs'
                : 'text-[#5C524A] hover:text-[#1F1B18]'
            }`}
          >
            Izhar-e-Tashakkur
          </button>
        </div>
      </div>

      {/* Main 2-Column Builder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#C9A65C]/35 p-6 sm:p-8 space-y-6">
          {/* Audience Type Switch: Named vs General (Aam Takhatub) */}
          <div className="space-y-2">
            <span className="block text-sm font-medium text-[#1F1B18]">Addressing Mode</span>
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#EFE8DA] border border-[#C9A65C]/30 rounded-md">
              <button
                type="button"
                onClick={() => setAudienceType('named')}
                className={`min-h-[42px] px-3 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  audienceType === 'named'
                    ? 'bg-[#FBF8F3] text-[#5E1159] shadow-xs'
                    : 'text-[#5C524A] hover:text-[#1F1B18]'
                }`}
              >
                Named Guest (خاص نام)
              </button>
              <button
                type="button"
                onClick={() => setAudienceType('general')}
                className={`min-h-[42px] px-3 py-2 text-xs sm:text-sm font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                  audienceType === 'general'
                    ? 'bg-[#FBF8F3] text-[#5E1159] shadow-xs'
                    : 'text-[#5C524A] hover:text-[#1F1B18]'
                }`}
              >
                General / Aam (عام)
              </button>
            </div>
          </div>

          <div className="space-y-5">
            {audienceType === 'named' ? (
              <>
                {/* Guest Name */}
                <div className="space-y-1.5">
                  <label htmlFor="guest-name" className="block text-sm font-medium text-[#1F1B18]">
                    Guest Name (English or Urdu)
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Imran Khan or عمران خان"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#C9A65C]/45 text-[#1F1B18] placeholder:text-[#8C8074] focus:outline-none focus:border-[#5E1159]"
                  />
                </div>

                {/* Honorific & With Family */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="honorific" className="block text-sm font-medium text-[#1F1B18]">
                      Honorific / Title
                    </label>
                    <select
                      id="honorific"
                      value={honorificId}
                      onChange={(e) => setHonorificId(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2.5 text-sm bg-[#FBF8F3] border border-[#C9A65C]/45 text-[#1F1B18] focus:outline-none focus:border-[#5E1159]"
                    >
                      {HONORIFICS.map((h) => (
                        <option key={h.id} value={h.id}>
                          {h.labelEn} — {h.labelUr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-sm font-medium text-[#1F1B18]">Family Option</span>
                    <label className="flex items-center gap-3 min-h-[44px] px-3.5 bg-[#FBF8F3] border border-[#C9A65C]/45 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={withFamily}
                        onChange={(e) => setWithFamily(e.target.checked)}
                        className="w-4 h-4 accent-[#5E1159]"
                      />
                      <span className="text-sm text-[#1F1B18]">With Family / مع اہل و عیال</span>
                    </label>
                  </div>
                </div>

                {honorificId === 'custom' && (
                  <div className="space-y-1.5">
                    <label
                      htmlFor="custom-honorific"
                      className="block text-sm font-medium text-[#1F1B18]"
                    >
                      Custom Title
                    </label>
                    <input
                      id="custom-honorific"
                      type="text"
                      value={customHonorific}
                      onChange={(e) => setCustomHonorific(e.target.value)}
                      placeholder="e.g., Hazrat Allama, Chacha, Uncle"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#C9A65C]/45 text-[#1F1B18] focus:outline-none focus:border-[#5E1159]"
                    />
                  </div>
                )}
              </>
            ) : (
              /* General (Aam Takhatub) controls for easy forwarding */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="general-salutation"
                    className="block text-sm font-medium text-[#1F1B18]"
                  >
                    General Greeting (Aam Takhatub)
                  </label>
                  <select
                    id="general-salutation"
                    value={generalSalutationId}
                    onChange={(e) => setGeneralSalutationId(e.target.value)}
                    className="w-full min-h-[44px] px-3 py-2.5 text-sm bg-[#FBF8F3] border border-[#C9A65C]/45 text-[#1F1B18] focus:outline-none focus:border-[#5E1159]"
                  >
                    {GENERAL_SALUTATIONS.map((gs) => (
                      <option key={gs.id} value={gs.id}>
                        {gs.labelEn} — {gs.labelUr}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-sm font-medium text-[#1F1B18]">Family Option</span>
                  <label className="flex items-center gap-3 min-h-[44px] px-3.5 bg-[#FBF8F3] border border-[#C9A65C]/45 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={withFamily}
                      onChange={(e) => setWithFamily(e.target.checked)}
                      className="w-4 h-4 accent-[#5E1159]"
                    />
                    <span className="text-sm text-[#1F1B18]">With Family / مع اہل و عیال</span>
                  </label>
                </div>
              </div>
            )}

            {/* Invite Scope (only for Invite mode) */}
            {mode === 'invite' && (
              <div className="space-y-1.5">
                <label htmlFor="invite-scope" className="block text-sm font-medium text-[#1F1B18]">
                  Which Event Card to Send
                </label>
                <select
                  id="invite-scope"
                  value={inviteScope}
                  onChange={(e) => setInviteScope(e.target.value as InviteScope)}
                  className="w-full min-h-[44px] px-3 py-2.5 text-sm bg-[#FBF8F3] border border-[#C9A65C]/45 text-[#1F1B18] focus:outline-none focus:border-[#5E1159]"
                >
                  {INVITE_SCOPES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.labelEn}
                    </option>
                  ))}
                </select>
                <p
                  className="block w-full pt-1.5 pb-1 text-xs text-[#5C524A] font-urdu-tight text-right leading-[2.2]"
                  dir="rtl"
                >
                  {currentScopeMeta.labelUr}
                </p>
              </div>
            )}

            {/* Message Language & Optional Phone */}
            <div className={`grid grid-cols-1 gap-4 ${audienceType === 'named' ? 'sm:grid-cols-2' : ''}`}>
              <div className="space-y-1.5">
                <span className="block text-sm font-medium text-[#1F1B18]">Language</span>
                <div className="grid grid-cols-3 gap-1 p-1 bg-[#EFE8DA] rounded-md border border-[#C9A65C]/30 min-h-[44px]">
                  {(
                    [
                      { id: 'both', label: 'Both' },
                      { id: 'ur', label: 'اردو' },
                      { id: 'en', label: 'Eng' },
                    ] as { id: LanguageView; label: string }[]
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLang(opt.id)}
                      className={`text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                        lang === opt.id
                          ? 'bg-[#FBF8F3] text-[#5E1159] shadow-xs'
                          : 'text-[#5C524A] hover:text-[#1F1B18]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {audienceType === 'named' && (
                <div className="space-y-1.5">
                  <label htmlFor="guest-phone" className="block text-sm font-medium text-[#1F1B18]">
                    WhatsApp Number <span className="font-normal text-[#8C8074]">(optional)</span>
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile (+91 auto)"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#C9A65C]/45 text-[#1F1B18] placeholder:text-[#8C8074] tabular-nums focus:outline-none focus:border-[#5E1159]"
                  />
                </div>
              )}
            </div>

            {/* Optional Personal Note */}
            <div className="space-y-1.5">
              <label htmlFor="personal-note" className="block text-sm font-medium text-[#1F1B18]">
                Short Note <span className="font-normal text-[#8C8074]">(optional)</span>
              </label>
              <textarea
                id="personal-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Aap ki tashrif aawri ka intezar rahega."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FBF8F3] border border-[#C9A65C]/45 text-[#1F1B18] placeholder:text-[#8C8074] focus:outline-none focus:border-[#5E1159] resize-none"
              />
            </div>

            {/* Base URL */}
            <div className="pt-3 border-t border-[#E5D4AD]/60 space-y-1.5">
              <label htmlFor="base-url" className="block text-xs font-medium text-[#5C524A]">
                Invitation Website URL (Vercel link used in messages)
              </label>
              <input
                id="base-url"
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                className="w-full min-h-[40px] px-3 py-2 text-xs bg-[#FBF8F3] border border-[#C9A65C]/35 text-[#5C524A] focus:outline-none focus:border-[#5E1159]"
              />
            </div>
          </div>

          {/* Save to list & preview actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                onPreviewGuest({
                  audienceType,
                  generalSalutationId,
                  name,
                  honorificId,
                  customHonorific,
                  withFamily,
                  inviteScope,
                  lang,
                  mode,
                  note,
                })
              }
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium border border-[#C9A65C]/55 text-[#1F1B18] hover:bg-[#F4EFE6] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Eye className="w-4 h-4 text-[#A67C2E]" />
              <span>Preview as Guest</span>
            </button>

            {audienceType === 'named' && (
              <button
                type="button"
                onClick={() => handleSaveGuest(false)}
                disabled={!name.trim()}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium border border-[#5E1159]/35 text-[#5E1159] hover:bg-[#5E1159]/5 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
              >
                {savedNotice ? <Check className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                <span>{savedNotice ? 'Saved to List' : 'Save to Guest List'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Live Preview Column */}
        <div className="lg:col-span-6 space-y-5">
          {/* Personalized Envelope Header Preview */}
          <div className="charcoal-stripe-bg border border-[#C9A65C]/50 p-6 text-center space-y-2">
            <p className="text-xs tracking-[0.16em] text-[#C9A65C]">
              Guest Sees on Opening Link
            </p>
            {lang !== 'en' && (
              <p className="font-urdu text-xl sm:text-2xl text-[#FBF8F3]" dir="rtl">
                بخدمتِ گرامی: {salutation.ur}
              </p>
            )}
            {lang !== 'ur' && (
              <p className="font-display text-xl sm:text-2xl text-[#E5D4AD]">
                {salutation.en}
              </p>
            )}
            <p className="text-xs text-[#D6CEBE]/75 truncate pt-1" title={inviteUrl}>
              {inviteUrl}
            </p>
          </div>

          {/* WhatsApp Message Preview — per-line dir="auto" for clean Urdu & English rendering */}
          <div className="bg-[#FFFFFF] border border-[#C9A65C]/35 overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 bg-[#F4EFE6] border-b border-[#C9A65C]/30">
              <span className="text-sm font-medium text-[#1F1B18]">
                {audienceType === 'general' ? 'General WhatsApp Message' : 'WhatsApp Message Preview'}
              </span>
              <span className="text-xs text-[#5C524A]">
                {mode === 'thanks' ? 'Izhar-e-Tashakkur' : currentScopeMeta.shortEn}
              </span>
            </div>

            <div className="px-5 py-4 text-xs sm:text-[13px] font-body text-[#2D2622] leading-relaxed max-h-[320px] overflow-y-auto bg-[#FBF8F3]/60 space-y-0.5">
              {whatsAppMessage.split('\n').map((line, i) => (
                <p
                  key={i}
                  dir="auto"
                  className={line.trim() === '' ? 'h-2.5' : 'break-words'}
                >
                  {line}
                </p>
              ))}
            </div>

            <div className="p-4 sm:p-5 border-t border-[#C9A65C]/30 bg-[#F4EFE6]/60 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  if (audienceType === 'named' && name.trim()) handleSaveGuest(true);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 bg-[#1B6B46] hover:bg-[#155537] text-white text-sm font-medium transition-colors whitespace-nowrap"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>
                  {audienceType === 'general' ? 'Forward on WhatsApp' : 'Send via WhatsApp'}
                </span>
              </a>

              <button
                type="button"
                onClick={() => copyText(inviteUrl, 'link')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 text-sm font-medium border border-[#C9A65C]/55 bg-[#FBF8F3] text-[#1F1B18] hover:bg-[#EFE8DA] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedKey === 'link' ? (
                  <Check className="w-4 h-4 text-[#1B6B46]" />
                ) : (
                  <Copy className="w-4 h-4 text-[#A67C2E]" />
                )}
                <span>{copiedKey === 'link' ? 'Copied Link' : 'Copy Link'}</span>
              </button>

              <button
                type="button"
                onClick={() => copyText(whatsAppMessage, 'msg')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 text-sm font-medium border border-[#C9A65C]/55 bg-[#FBF8F3] text-[#1F1B18] hover:bg-[#EFE8DA] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedKey === 'msg' ? (
                  <Check className="w-4 h-4 text-[#1B6B46]" />
                ) : (
                  <Copy className="w-4 h-4 text-[#A67C2E]" />
                )}
                <span>{copiedKey === 'msg' ? 'Copied' : 'Copy Text'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Saved Guest List Section */}
      <section className="bg-[#FFFFFF] border border-[#C9A65C]/35 overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-[#C9A65C]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-[#5E1159]">
              Saved Named Guest List
            </h2>
            <p className="text-xs text-[#5C524A] tabular-nums">
              {guests.length} total · {sentCount} sent · {pendingCount} pending (saved on this device)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowBulkAdd((v) => !v)}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium border border-[#C9A65C]/50 text-[#1F1B18] hover:bg-[#F4EFE6] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#A67C2E]" />
              <span>Bulk Add Names</span>
            </button>
            {guests.length > 0 && (
              <button
                type="button"
                onClick={exportGuestsCsv}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium border border-[#C9A65C]/50 text-[#1F1B18] hover:bg-[#F4EFE6] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#A67C2E]" />
                <span>Export CSV</span>
              </button>
            )}
          </div>
        </div>

        {/* Bulk Add Panel */}
        {showBulkAdd && (
          <div className="p-5 sm:p-6 bg-[#F4EFE6] border-b border-[#C9A65C]/30 space-y-3">
            <p className="text-xs sm:text-sm text-[#4A191B]">
              Paste one guest per line (optional phone after comma). All imported guests will use the currently selected honorific, event card, language, and mode above.
            </p>
            <textarea
              rows={4}
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              placeholder={'Imran Khan, 9876543210\nSalman Qureshi\nFarhan Siddiqui, 9123456789'}
              className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#C9A65C]/45 focus:outline-none focus:border-[#5E1159]"
            />
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleBulkImport}
                className="min-h-[40px] px-4 py-2 text-sm font-medium bg-[#5E1159] hover:bg-[#430A3F] text-[#FBF8F3] transition-colors cursor-pointer"
              >
                Add Guests
              </button>
              <button
                type="button"
                onClick={() => setShowBulkAdd(false)}
                className="min-h-[40px] px-4 py-2 text-sm font-medium text-[#5C524A] hover:text-[#1F1B18] transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Filter & Search Bar */}
        {guests.length > 0 && (
          <div className="px-5 sm:px-6 py-3.5 border-b border-[#E5D4AD]/60 bg-[#FBF8F3]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-[#8C8074] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guest or phone..."
                className="w-full min-h-[38px] pl-9 pr-3 py-1.5 text-sm bg-[#FFFFFF] border border-[#C9A65C]/35 text-[#1F1B18] focus:outline-none focus:border-[#5E1159]"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#EFE8DA] rounded-md self-start sm:self-auto">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'pending', label: 'Pending' },
                  { id: 'sent', label: 'Sent' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    statusFilter === f.id
                      ? 'bg-[#FFFFFF] text-[#5E1159] shadow-xs'
                      : 'text-[#5C524A] hover:text-[#1F1B18]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Guest Rows */}
        {filteredGuests.length === 0 ? (
          <div className="px-6 py-12 text-center space-y-2">
            <p className="font-display text-xl text-[#4A191B]">
              {guests.length === 0 ? 'No named guests saved yet' : 'No matching guests found'}
            </p>
            <p className="text-sm text-[#5C524A] max-w-md mx-auto">
              {guests.length === 0
                ? 'Choose Named Guest above to save individual invitations, or switch to General / Aam to forward one message to multiple people at once.'
                : 'Try adjusting your search query or status filter.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E5D4AD]/60">
            {filteredGuests.map((g) => {
              const gSalutation = formatGuestSalutation(
                g.name,
                g.honorificId,
                g.customHonorific,
                g.withFamily,
                'named'
              );
              const gUrl = buildPersonalizedUrl(effectiveBaseUrl, {
                ...g,
                audienceType: 'named',
              });
              const gMsg = formatWhatsAppMessage({
                audienceType: 'named',
                name: g.name,
                honorificId: g.honorificId,
                customHonorific: g.customHonorific,
                withFamily: g.withFamily,
                inviteScope: g.inviteScope,
                lang: g.lang,
                mode: g.mode,
                note: g.note,
                inviteUrl: gUrl,
              });
              const gWaHref = buildWhatsAppLink(g.phone, gMsg);
              const scopeLabel =
                g.mode === 'thanks'
                  ? 'Izhar-e-Tashakkur'
                  : INVITE_SCOPES.find((s) => s.id === g.inviteScope)?.shortEn ||
                    'Nikah & Valima Dinner';

              return (
                <div
                  key={g.id}
                  className="px-5 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FBF8F3] transition-colors"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <button
                        type="button"
                        onClick={() => loadGuestIntoForm(g)}
                        className="font-display text-lg font-semibold text-[#1F1B18] hover:text-[#5E1159] transition-colors text-left cursor-pointer"
                      >
                        {gSalutation.en}
                      </button>
                      <span className="text-xs text-[#8C8074]">·</span>
                      <span className="text-xs text-[#5C524A]">{scopeLabel}</span>
                      {g.phone && (
                        <>
                          <span className="text-xs text-[#8C8074]">·</span>
                          <span className="text-xs text-[#5C524A] tabular-nums">{g.phone}</span>
                        </>
                      )}
                      <span className="text-xs text-[#8C8074]">·</span>
                      <span
                        className={`text-xs font-medium ${
                          g.sentAt ? 'text-[#1B6B46]' : 'text-[#A67C2E]'
                        }`}
                      >
                        {g.sentAt ? 'Sent' : 'Pending'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={gWaHref}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => markGuestSent(g.id)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-medium bg-[#1B6B46] hover:bg-[#155537] text-white transition-colors whitespace-nowrap"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{g.sentAt ? 'Resend' : 'Send'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(gUrl, g.id)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium border border-[#C9A65C]/45 text-[#1F1B18] hover:bg-[#F4EFE6] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedKey === g.id ? (
                        <Check className="w-3.5 h-3.5 text-[#1B6B46]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#A67C2E]" />
                      )}
                      <span>{copiedKey === g.id ? 'Copied' : 'Link'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onPreviewGuest({
                          audienceType: 'named',
                          generalSalutationId: 'guests',
                          name: g.name,
                          honorificId: g.honorificId,
                          customHonorific: g.customHonorific,
                          withFamily: g.withFamily,
                          inviteScope: g.inviteScope,
                          lang: g.lang,
                          mode: g.mode,
                          note: g.note,
                        })
                      }
                      aria-label={`Preview invite for ${g.name}`}
                      className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center border border-[#C9A65C]/45 text-[#5C524A] hover:text-[#1F1B18] hover:bg-[#F4EFE6] transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeGuest(g.id)}
                      aria-label={`Delete ${g.name}`}
                      className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center border border-[#C9A65C]/30 text-[#8C8074] hover:text-[#7F1D1D] hover:border-[#7F1D1D]/40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
