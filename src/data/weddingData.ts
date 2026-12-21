export type InviteScope = 'nikah_valima' | 'full' | 'valima';
export type CardMode = 'invite' | 'thanks';
export type LanguageView = 'both' | 'ur' | 'en';
export type AudienceType = 'named' | 'general';

export interface HonorificOption {
  id: string;
  labelEn: string;
  labelUr: string;
  suffixEn?: string;
  suffixUr?: string;
}

export interface GeneralSalutationOption {
  id: string;
  labelEn: string;
  labelUr: string;
  greetingEn: string;
  greetingUr: string;
}

export interface GuestRecord {
  id: string;
  name: string;
  honorificId: string;
  customHonorific: string;
  withFamily: boolean;
  inviteScope: InviteScope;
  lang: LanguageView;
  mode: CardMode;
  phone: string;
  note: string;
  sentAt: string | null;
  createdAt: string;
}

export interface PersonalizedParams {
  audienceType: AudienceType;
  generalSalutationId: string;
  to: string;
  honorificId: string;
  customHonorific: string;
  withFamily: boolean;
  inviteScope: InviteScope;
  lang: LanguageView;
  mode: CardMode;
  note: string;
  isPersonalized: boolean;
}

export const WEDDING_DATA = {
  bismillahArabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  duroodArabic: 'الصَّلٰوۃُ وَالسَّلَامُ عَلَیْکَ یَا رَسُوْلَ اللّٰہ ﷺ',
  bismillahEn: 'ALLAH, in the name of, the Most Affectionate, the Merciful.',

  host: {
    en: 'Mrs. & Mr. Maulana Muhammad Rafiuddin Ashrafi',
    ur: 'مولانا محمد رفیع الدین اشرفی واہلیہ',
    rolesUr: 'رکن آل انڈیا مسلم پرسنل لا بورڈ، صدر IMPAC مہاراشٹرا',
    addressUr: 'جامعہ اشرفیہ نوریہ، ٹیچر کالونی، درگاہ روڈ، پربھنی',
    addressEn: 'Jamia Ashrafia Nooriya, Teacher Colony, Dargah Road, Parbhani',
  },

  groom: {
    nameEn: 'Ahmed Raza',
    nameUr: 'احمد رضا',
    titleUr: 'قرة العین',
    duaUr: 'سلمہ',
    degree: 'B.E. Mechanical',
    lineageUr: 'ابن رفیع الدین اشرفی',
    addressUr: 'درگاہ روڈ، پربھنی',
    lineageEn: 'Son of Mrs. & Mr. Maulana Muhammad Rafiuddin Ashrafi',
  },

  bride: {
    nameEn: 'Binish Anam',
    nameUr: 'بنش انعم',
    titleUr: 'قرة العین',
    duaUr: 'سلمہا',
    degree: 'B.Tech. Food',
    lineageUr: 'بنت شیخ عبد الباری انصاری صاحب',
    addressUr: 'مومن پورہ، پربھنی',
    lineageEn: 'D/o Shaikh Abdul Bari Ansari Sahab',
    addressEn: 'R/o Momin Pura, Parbhani',
  },

  compliments: {
    en: 'With Best Compliments From: All Relatives & Friends',
    ur: 'المنتظرین: جمیع عزیز و اقارب، دوست احباب',
  },

  originalCards: {
    fullCard: {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_2.23.39_PM_03d670b6.jpeg',
      titleEn: 'Wedding Ceremony & Valima Reception Card',
      titleUr: 'دعوت نامہ (محفلِ عقد و دعوتِ ولیمہ)',
      aspect: 'square' as const,
    },
    aqdDinnerCard: {
      src: '/assets/aistudio/walima_1836b0e9.jpeg',
      titleEn: 'Aqd Dinner Card (Friday, 1st January 2027)',
      titleUr: 'دعوتِ طعامِ عقد (بروز جمعہ، یکم جنوری ۲۰۲۷ء)',
      aspect: 'landscape' as const,
    },
  },

  events: {
    nikah: {
      id: 'nikah',
      dayLabelEn: 'Day 1 · 1st Jan',
      dayLabelUr: 'پہلا دن · یکم جنوری',
      titleEn: 'Wedding Ceremony (Nikah)',
      titleUr: 'محفلِ عقد',
      dateEn: 'Friday, 1st January 2027',
      hijriEn: '22 Rajab-ul-Murajjab 1448 H.',
      dateUr: '۱ جنوری ۲۰۲۷ء بمطابق ۲۲ رجب المرجب ۱۴۴۸ھ',
      dayTimeUr: 'بروز جمعہ بعد نمازِ عصر',
      timeEn: 'After Namaz-e-Asar',
      venueEn: 'Hazrat Bilal Masjid, Grand Corner, Parbhani',
      venueUr: 'مسجد حضرت بلال، گرینڈ کارنر، پربھنی',
      mapsQuery: 'Hazrat Bilal Masjid Grand Corner Parbhani Maharashtra',
      startIso: '2027-01-01T16:30:00+05:30',
      icsStart: '20270101T110000Z',
      icsEnd: '20270101T123000Z',
    },
    aqdDinner: {
      id: 'aqd_dinner',
      dayLabelEn: 'Day 1 · Dinner',
      dayLabelUr: 'پہلا دن · طعام',
      titleEn: 'Nikah Dinner (After Magrib)',
      titleUr: 'دعوتِ طعامِ عقد',
      dateEn: 'Friday, 1st January 2027',
      hijriEn: '22 Rajab-ul-Murajjab 1448 H.',
      dateUr: '۱ جنوری ۲۰۲۷ء بمطابق ۲۲ رجب المرجب ۱۴۴۸ھ',
      dayTimeUr: 'بروز جمعہ بعد نمازِ مغرب',
      timeEn: 'After Namaz-e-Magrib',
      venueEn: 'Ali Garden Function Hall, Dargah Road, Parbhani',
      venueUr: 'علی گارڈن فنکشن ہال، درگاہ روڈ، پربھنی',
      mapsQuery: 'Ali Garden Function Hall Dargah Road Parbhani Maharashtra',
      startIso: '2027-01-01T18:15:00+05:30',
      icsStart: '20270101T124500Z',
      icsEnd: '20270101T160000Z',
    },
    valima: {
      id: 'valima',
      dayLabelEn: 'Day 2 · 2nd Jan',
      dayLabelUr: 'دوسرا دن · ۲ جنوری',
      titleEn: 'Valima Reception (Dinner)',
      titleUr: 'دعوتِ ولیمہ مسنونہ (طعام)',
      dateEn: 'Saturday, 2nd January 2027',
      hijriEn: '23 Rajab-ul-Murajjab 1448 H.',
      dateUr: '۲ جنوری ۲۰۲۷ء بمطابق ۲۳ رجب المرجب ۱۴۴۸ھ',
      dayTimeUr: 'بروز ہفتہ بعد نمازِ مغرب',
      timeEn: 'After Namaz-e-Magrib',
      venueEn: 'Ali Garden Function Hall, Dargah Road, Parbhani',
      venueUr: 'علی گارڈن فنکشن ہال، درگاہ روڈ، پربھنی',
      mapsQuery: 'Ali Garden Function Hall Dargah Road Parbhani Maharashtra',
      startIso: '2027-01-02T18:15:00+05:30',
      icsStart: '20270102T124500Z',
      icsEnd: '20270102T163000Z',
    },
  },

  thanks: {
    headingEn: 'With Heartfelt Gratitude',
    headingUr: 'اظہارِ تشکر',
    subUr: 'جزاکم اللّٰہ خیراً کثیراً',
    messageEn:
      'With immense gratitude and joy, we sincerely thank you for gracing the auspicious Wedding Ceremony & Valima Reception of our beloved son Ahmed Raza with Binish Anam. Your esteemed presence, warm wishes, and heartfelt prayers made this occasion truly blessed and unforgettable.',
    messageUr:
      'ہم تہہ دل سے آپ کے شکر گزار ہیں کہ آپ نے اپنی مصروفیات سے قیمتی وقت نکال کر ہمارے نورِ نظر احمد رضا اور بنتِ شیخ عبد الباری انصاری صاحب کی محفلِ عقد و دعوتِ ولیمہ میں شرکت فرمائی۔ آپ کی تشریف آوری، نیک تمناؤں اور دعاؤں نے ہماری خوشیوں کو دوبالا کر دیا۔ اللہ تعالیٰ آپ کو اس کا بہترین اجر عطا فرمائے۔',
    closingEn: 'Remembering the newlyweds in your kind prayers.',
    closingUr: 'نوبیاہتا جوڑے کو اپنی خصوصی دعاؤں میں یاد رکھیں۔',
    signatureEn: 'Maulana Muhammad Rafiuddin Ashrafi & Family',
    signatureUr: 'الداعی: مولانا محمد رفیع الدین اشرفی و اہلِ خانہ',
  },
};

export const HONORIFICS: HonorificOption[] = [
  { id: 'janab', labelEn: 'Janab', labelUr: 'محترم جناب', suffixEn: 'Sahab', suffixUr: 'صاحب' },
  { id: 'maulana', labelEn: 'Maulana', labelUr: 'حضرت مولانا', suffixEn: 'Sahab', suffixUr: 'صاحب' },
  { id: 'mufti', labelEn: 'Mufti', labelUr: 'حضرت مفتی', suffixEn: 'Sahab', suffixUr: 'صاحب' },
  { id: 'hafiz', labelEn: 'Hafiz', labelUr: 'حافظ', suffixEn: 'Sahab', suffixUr: 'صاحب' },
  { id: 'qari', labelEn: 'Qari', labelUr: 'قاری', suffixEn: 'Sahab', suffixUr: 'صاحب' },
  { id: 'dr', labelEn: 'Dr.', labelUr: 'ڈاکٹر', suffixEn: 'Sahab', suffixUr: 'صاحب' },
  { id: 'mrs_mr', labelEn: 'Mrs. & Mr.', labelUr: 'محترمہ و محترم' },
  { id: 'mohtarma', labelEn: 'Mohtarma', labelUr: 'محترمہ', suffixEn: 'Sahiba', suffixUr: 'صاحبہ' },
  { id: 'bhai', labelEn: 'Brother', labelUr: 'برادرِ مکرم', suffixEn: 'Sahab', suffixUr: 'صاحب' },
  { id: 'none', labelEn: 'No prefix', labelUr: 'بغیر القاب' },
  { id: 'custom', labelEn: 'Custom', labelUr: 'اپنی مرضی سے' },
];

export const GENERAL_SALUTATIONS: GeneralSalutationOption[] = [
  {
    id: 'guests',
    labelEn: 'Respected Guests (Aam)',
    labelUr: 'معزز مہمانِ گرامی',
    greetingEn: 'Respected Guest',
    greetingUr: 'محترم مہمانِ گرامی',
  },
  {
    id: 'relatives',
    labelEn: 'Dear Relatives',
    labelUr: 'عزیز و اقارب',
    greetingEn: 'Dear Relatives',
    greetingUr: 'عزیز و اقارب',
  },
  {
    id: 'friends',
    labelEn: 'Dear Friends & Ahbab',
    labelUr: 'دوست و احباب',
    greetingEn: 'Dear Friends',
    greetingUr: 'معزز دوست و احباب',
  },
  {
    id: 'elders',
    labelEn: 'Respected Elders & Scholars',
    labelUr: 'بزرگان و علمائے کرام',
    greetingEn: 'Respected Elders',
    greetingUr: 'بزرگانِ محترم',
  },
  {
    id: 'colleagues',
    labelEn: 'Colleagues & Well-Wishers',
    labelUr: 'رفقائے کار و خیر خواہان',
    greetingEn: 'Dear Colleagues',
    greetingUr: 'معزز رفقائے کار',
  },
];

export const INVITE_SCOPES: { id: InviteScope; labelEn: string; labelUr: string; shortEn: string }[] = [
  {
    id: 'nikah_valima',
    labelEn: 'Nikah (1 Jan Asar) & Valima Dinner (2 Jan)',
    labelUr: 'محفلِ عقد (۱ جنوری عصر) و دعوتِ ولیمہ (۲ جنوری مغرب)',
    shortEn: 'Nikah & Valima Dinner',
  },
  {
    id: 'full',
    labelEn: 'Full Invitation (Nikah, Nikah Dinner & Valima)',
    labelUr: 'مکمل دعوت (محفلِ عقد، طعامِ عقد و دعوتِ ولیمہ)',
    shortEn: 'Nikah + Nikah Dinner + Valima',
  },
  {
    id: 'valima',
    labelEn: 'Valima Dinner Only (2 Jan Magrib)',
    labelUr: 'صرف دعوتِ ولیمہ مسنونہ (۲ جنوری بعد مغرب)',
    shortEn: 'Valima Dinner · 2 Jan',
  },
];

export function formatGuestSalutation(
  name: string,
  honorificId: string,
  customHonorific: string,
  withFamily: boolean,
  audienceType: AudienceType = 'named',
  generalSalutationId = 'guests'
): { en: string; ur: string } {
  const cleanName = name.trim();

  if (audienceType === 'general' || !cleanName) {
    const preset =
      GENERAL_SALUTATIONS.find((g) => g.id === generalSalutationId) || GENERAL_SALUTATIONS[0];
    return {
      en: withFamily ? `${preset.greetingEn} & Family` : preset.greetingEn,
      ur: withFamily ? `${preset.greetingUr} مع اہل و عیال` : preset.greetingUr,
    };
  }

  const preset = HONORIFICS.find((h) => h.id === honorificId) || HONORIFICS[0];
  let prefixEn = preset.labelEn;
  let prefixUr = preset.labelUr;
  const suffixEn = preset.suffixEn || '';
  const suffixUr = preset.suffixUr || '';

  if (honorificId === 'none') {
    prefixEn = '';
    prefixUr = '';
  } else if (honorificId === 'custom') {
    prefixEn = customHonorific.trim();
    prefixUr = customHonorific.trim();
  }

  const alreadyHasSahabEn = /\bsahab\b|\bsahib\b|\bsahiba\b/i.test(cleanName);
  const alreadyHasSahabUr = /صاحب|صاحبہ/.test(cleanName);

  const enParts = [
    prefixEn,
    cleanName,
    suffixEn &&
    !alreadyHasSahabEn &&
    honorificId !== 'none' &&
    honorificId !== 'custom' &&
    honorificId !== 'mrs_mr'
      ? suffixEn
      : '',
  ].filter(Boolean);

  const urParts = [
    prefixUr,
    cleanName,
    suffixUr &&
    !alreadyHasSahabUr &&
    honorificId !== 'none' &&
    honorificId !== 'custom' &&
    honorificId !== 'mrs_mr'
      ? suffixUr
      : '',
  ].filter(Boolean);

  let en = enParts.join(' ');
  let ur = urParts.join(' ');

  if (withFamily) {
    en = `${en} & Family`;
    ur = `${ur} مع اہل و عیال`;
  }

  return { en, ur };
}

export function buildPersonalizedUrl(
  baseOrigin: string,
  params: {
    audienceType?: AudienceType;
    generalSalutationId?: string;
    name: string;
    honorificId: string;
    customHonorific?: string;
    withFamily: boolean;
    inviteScope: InviteScope;
    lang: LanguageView;
    mode: CardMode;
    note?: string;
  }
): string {
  const url = new URL(baseOrigin || window.location.origin);
  url.pathname = '/';
  url.search = '';

  const isGeneral = params.audienceType === 'general' || !params.name.trim();

  if (isGeneral) {
    url.searchParams.set('g', '1');
    if (params.generalSalutationId && params.generalSalutationId !== 'guests') {
      url.searchParams.set('gs', params.generalSalutationId);
    }
  } else {
    url.searchParams.set('to', params.name.trim());
    if (params.honorificId && params.honorificId !== 'janab') {
      url.searchParams.set('h', params.honorificId);
    }
    if (params.honorificId === 'custom' && params.customHonorific?.trim()) {
      url.searchParams.set('hc', params.customHonorific.trim());
    }
  }

  if (params.withFamily) {
    url.searchParams.set('fam', '1');
  }
  if (params.inviteScope !== 'nikah_valima') {
    url.searchParams.set('invite', params.inviteScope);
  }
  if (params.lang !== 'both') {
    url.searchParams.set('lang', params.lang);
  }
  if (params.mode === 'thanks') {
    url.searchParams.set('mode', 'thanks');
  }
  if (params.note?.trim()) {
    url.searchParams.set('note', params.note.trim());
  }
  if (!url.search) {
    url.searchParams.set('g', '1');
  }
  return url.toString();
}

export function parsePersonalizedUrl(
  search: string
): PersonalizedParams & { initialView: 'card' | 'studio' } {
  const sp = new URLSearchParams(search);
  const to = sp.get('to') || '';
  const generalSalutationId = sp.get('gs') || 'guests';
  const audienceType: AudienceType = to.trim() ? 'named' : 'general';
  const honorificId = sp.get('h') || 'janab';
  const customHonorific = sp.get('hc') || '';
  const withFamily = sp.get('fam') === '1';

  const rawScope = sp.get('invite') as string | null;
  let inviteScope: InviteScope = 'nikah_valima';
  if (rawScope === 'full' || rawScope === 'valima' || rawScope === 'nikah_valima') {
    inviteScope = rawScope;
  } else if (rawScope === 'aqd_dinner') {
    inviteScope = 'full';
  }

  const rawLang = sp.get('lang') as LanguageView | null;
  const lang: LanguageView = rawLang && ['both', 'ur', 'en'].includes(rawLang) ? rawLang : 'both';
  const rawMode = sp.get('mode') as CardMode | null;
  const mode: CardMode = rawMode === 'thanks' ? 'thanks' : 'invite';
  const note = sp.get('note') || '';
  const isStudioRequested = sp.get('view') === 'studio' || sp.get('studio') === '1';
  const view: 'card' | 'studio' = isStudioRequested ? 'studio' : 'card';

  const hasGuestParam =
    !isStudioRequested &&
    (sp.has('g') ||
      sp.has('gs') ||
      Boolean(to.trim()) ||
      sp.has('h') ||
      sp.has('hc') ||
      sp.has('fam') ||
      sp.has('invite') ||
      sp.has('lang') ||
      sp.has('mode') ||
      sp.has('note'));

  return {
    audienceType,
    generalSalutationId,
    to,
    honorificId,
    customHonorific,
    withFamily,
    inviteScope,
    lang,
    mode,
    note,
    isPersonalized: hasGuestParam,
    initialView: view,
  };
}

export function formatWhatsAppMessage(params: {
  audienceType?: AudienceType;
  generalSalutationId?: string;
  name: string;
  honorificId: string;
  customHonorific?: string;
  withFamily: boolean;
  inviteScope: InviteScope;
  lang: LanguageView;
  mode: CardMode;
  note?: string;
  inviteUrl: string;
}): string {
  const salutation = formatGuestSalutation(
    params.name,
    params.honorificId,
    params.customHonorific || '',
    params.withFamily,
    params.audienceType || (params.name.trim() ? 'named' : 'general'),
    params.generalSalutationId || 'guests'
  );

  if (params.mode === 'thanks') {
    const urBlock = [
      'بِسْمِ اللّٰہِ الرَّحْمٰنِ الرَّحِیْمِ',
      '',
      'السلام علیکم ورحمۃ اللّٰہ وبرکاتہ',
      `*بخدمتِ گرامی: ${salutation.ur}*`,
      '',
      '*اظہارِ تشکر*',
      'ہم تہہ دل سے آپ کے شکر گزار ہیں کہ آپ نے ہمارے نورِ نظر *احمد رضا* کی محفلِ عقد و دعوتِ ولیمہ میں شرکت فرما کر ہماری خوشیوں کو دوبالا کیا۔ آپ کی دعاؤں اور نیک تمناؤں کے لیے جزاکم اللّٰہ خیراً۔',
      params.note?.trim() ? `\n${params.note.trim()}` : '',
      '',
      `تشکر کا کارڈ دیکھنے کے لیے لنک کھولیں:\n${params.inviteUrl}`,
      '',
      'والسلام،',
      '*مولانا محمد رفیع الدین اشرفی و اہلِ خانہ* (پربھنی)',
    ]
      .filter((line) => line !== undefined)
      .join('\n')
      .replace(/\n{3,}/g, '\n\n');

    const enBlock = [
      'Assalamu Alaikum wa Rahmatullahi wa Barakatuh',
      `*Respected ${salutation.en},*`,
      '',
      '*Izhar-e-Tashakkur (Heartfelt Gratitude)*',
      'Thank you sincerely for gracing the Wedding Ceremony & Valima Reception of our son *Ahmed Raza* with *Binish Anam*. Your presence and prayers meant the world to our family.',
      params.note?.trim() ? `\n${params.note.trim()}` : '',
      '',
      `View our gratitude note here:\n${params.inviteUrl}`,
      '',
      'Warm regards,',
      '*Maulana Muhammad Rafiuddin Ashrafi & Family*, Parbhani',
    ]
      .filter(Boolean)
      .join('\n');

    if (params.lang === 'ur') return urBlock;
    if (params.lang === 'en') return enBlock;
    return `${urBlock}\n\n──────────────\n\n${enBlock}`;
  }

  const eventsUr: string[] = [];
  const eventsEn: string[] = [];

  if (params.inviteScope === 'nikah_valima' || params.inviteScope === 'full') {
    eventsUr.push(
      `• *محفلِ عقد:* ۱ جنوری ۲۰۲۷ء بمطابق ۲۲ رجب ۱۴۴۸ھ، بروز جمعہ بعد نمازِ عصر\n  مسجد حضرت بلال، گرینڈ کارنر، پربھنی`
    );
    eventsEn.push(
      `• *Wedding Ceremony (Nikah):* Friday, 1st Jan 2027 (After Asar)\n  Hazrat Bilal Masjid, Grand Corner, Parbhani`
    );
  }
  if (params.inviteScope === 'full') {
    eventsUr.push(
      `• *دعوتِ طعامِ عقد:* ۱ جنوری ۲۰۲۷ء، بروز جمعہ بعد نمازِ مغرب\n  علی گارڈن فنکشن ہال، درگاہ روڈ، پربھنی`
    );
    eventsEn.push(
      `• *Nikah Dinner:* Friday, 1st Jan 2027 (After Magrib)\n  Ali Garden Function Hall, Dargah Road, Parbhani`
    );
  }
  if (params.inviteScope === 'nikah_valima' || params.inviteScope === 'full' || params.inviteScope === 'valima') {
    eventsUr.push(
      `• *دعوتِ ولیمہ (طعام):* ۲ جنوری ۲۰۲۷ء بمطابق ۲۳ رجب ۱۴۴۸ھ، بروز ہفتہ بعد نمازِ مغرب\n  علی گارڈن فنکشن ہال، درگاہ روڈ، پربھنی`
    );
    eventsEn.push(
      `• *Valima Reception (Dinner):* Saturday, 2nd Jan 2027 (23 Rajab 1448 H.), After Magrib\n  Ali Garden Function Hall, Dargah Road, Parbhani`
    );
  }

  const headingUr =
    params.inviteScope === 'full'
      ? 'مکمل دعوت نامہ — عقد، طعامِ عقد و ولیمہ'
      : params.inviteScope === 'valima'
      ? 'دعوتِ ولیمہ مسنونہ'
      : 'دعوت نامہ — محفلِ عقد و ولیمہ';

  const headingEn =
    params.inviteScope === 'full'
      ? 'Wedding, Nikah Dinner & Valima Invitation'
      : params.inviteScope === 'valima'
      ? 'Valima Reception Invitation'
      : 'Wedding Ceremony (Nikah) & Valima Invitation';

  const urInvite = [
    'بِسْمِ اللّٰہِ الرَّحْمٰنِ الرَّحِیْمِ',
    '',
    'السلام علیکم ورحمۃ اللّٰہ وبرکاتہ',
    `*بخدمتِ گرامی: ${salutation.ur}*`,
    '',
    `*${headingUr}*`,
    'نہایت ادب و احترام کے ساتھ ہمارے نورِ نظر *احمد رضا* ہمراہ *بنش انعم* کی خوشی کے موقع پر آپ کو شرکت کی پرخلوص دعوت دی جاتی ہے۔',
    '',
    ...eventsUr,
    params.note?.trim() ? `\n${params.note.trim()}` : '',
    '',
    `آپ کا خصوصی ڈیجیٹل دعوت نامہ:\n${params.inviteUrl}`,
    '',
    'الداعی:',
    '*مولانا محمد رفیع الدین اشرفی و اہلِ خانہ*',
    'درگاہ روڈ، پربھنی',
  ]
    .filter((line) => line !== undefined)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');

  const enInvite = [
    'Assalamu Alaikum wa Rahmatullahi wa Barakatuh',
    `*Dear ${salutation.en},*`,
    '',
    `*${headingEn}*`,
    'With immense pleasure, we cordially invite you to grace the auspicious wedding celebrations of our son *Ahmed Raza* (B.E. Mechanical) with *Binish Anam* (B.Tech. Food).',
    '',
    ...eventsEn,
    params.note?.trim() ? `\n${params.note.trim()}` : '',
    '',
    `Open your personal invitation card:\n${params.inviteUrl}`,
    '',
    'With regards,',
    '*Mrs. & Mr. Maulana Muhammad Rafiuddin Ashrafi*',
    'Dargah Road, Parbhani',
  ]
    .filter((line) => line !== undefined)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');

  if (params.lang === 'ur') return urInvite;
  if (params.lang === 'en') return enInvite;
  return `${urInvite}\n\n──────────────\n\n${enInvite}`;
}

export function buildWhatsAppLink(phone: string, message: string): string {
  const digits = phone.replace(/[^\d]/g, '');
  const normalized =
    digits.length === 10
      ? `91${digits}`
      : digits.length > 0
      ? digits
      : '';
  const encoded = encodeURIComponent(message);
  return normalized ? `https://wa.me/${normalized}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
}

export function getGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function downloadCalendarEvent(eventKey: 'nikah' | 'aqdDinner' | 'valima'): void {
  const ev = WEDDING_DATA.events[eventKey];
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Dawat Nama//Ahmed Raza & Binish Anam//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${ev.id}-20270101@dawatnama.parbhani`,
    'DTSTAMP:20261220T000000Z',
    `DTSTART:${ev.icsStart}`,
    `DTEND:${ev.icsEnd}`,
    `SUMMARY:${ev.titleEn} — Ahmed Raza & Binish Anam`,
    `LOCATION:${ev.venueEn}`,
    'DESCRIPTION:Hosted by Mrs. & Mr. Maulana Muhammad Rafiuddin Ashrafi, Dargah Road, Parbhani.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${ev.id}-ahmed-raza-binish-anam.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
