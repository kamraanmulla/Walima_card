export interface CoupleInfo {
  groom: string;
  groomParentage: string;
  bride: string;
  brideParentage: string;
}

export interface WeddingEvent {
  id: 'first-nikah' | 'second-nikah' | 'waleema';
  navLabel: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  couple?: CoupleInfo;
  dayAndDate: string;
  hijriDate: string;
  timeDisplay: string;
  venueLines: string[];
  venueShort: string;
  /** Only Waleema & Reception carries the supplied location QR code */
  hasLocationQr?: boolean;
  countdown: {
    label: string;
    targetIsoIST: string;
    isDateOnlyNote: boolean;
    targetNote: string;
  };
}

export const INVOCATION = {
  lead: 'In the name of',
  name: 'Allah',
  closing: 'the most Beneficent & the most Merciful.',
  centerPhrase: 'Insha-Allah',
} as const;

export const HOST_INFO = {
  names: 'Mrs. & Mr. Mushtaque Ahmed Khan',
  message:
    'request the pleasure of your company on the auspicious occasion of the Wedding Ceremony of their Sons',
} as const;

export const COUPLES: {
  first: CoupleInfo;
  second: CoupleInfo;
} = {
  first: {
    groom: 'Imran Khan',
    groomParentage: '(S/o. Mushtaque Ahmed Khan)',
    bride: 'Nargis Bano',
    brideParentage: '(D/o. Gayasuddin Shah)',
  },
  second: {
    groom: 'Saddam Hussain',
    groomParentage: '(S/o. Mushtaque Ahmed Khan)',
    bride: 'Saniya',
    brideParentage: '(D/o. Late Hanif Mulla)',
  },
};

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'first-nikah',
    navLabel: 'First Nikah',
    categoryLabel: 'First Ceremony',
    title: 'NIKAH',
    subtitle: 'Imran Khan & Nargis Bano',
    couple: COUPLES.first,
    dayAndDate: 'On Thursday 14th January 2027',
    hijriDate: '5th Shaban 1448 Hijri',
    timeDisplay: 'After Namaz-e-Isha',
    venueLines: ['Premier Marriage Ground,', 'Kurla (W), Mumbai - 400 070.'],
    venueShort: 'Premier Marriage Ground, Kurla (W), Mumbai',
    countdown: {
      label: 'First Nikah',
      // Targets start of the ceremony day in IST — exact clock time is not invented
      targetIsoIST: '2027-01-14T00:00:00+05:30',
      isDateOnlyNote: true,
      targetNote: 'Thursday 14th January 2027 · After Namaz-e-Isha (IST)',
    },
  },
  {
    id: 'second-nikah',
    navLabel: 'Second Nikah',
    categoryLabel: 'Second Ceremony',
    title: 'NIKAH',
    subtitle: 'Saddam Hussain & Saniya',
    couple: COUPLES.second,
    dayAndDate: 'On Saturday 16th January 2027',
    hijriDate: '7th Shaban 1448 Hijri',
    timeDisplay: 'After Namaz-e-Asr',
    venueLines: ['Jama Masjid, Uran'],
    venueShort: 'Jama Masjid, Uran',
    countdown: {
      label: 'Second Nikah',
      // Targets start of the ceremony day in IST — exact clock time is not invented
      targetIsoIST: '2027-01-16T00:00:00+05:30',
      isDateOnlyNote: true,
      targetNote: 'Saturday 16th January 2027 · After Namaz-e-Asr (IST)',
    },
  },
  {
    id: 'waleema',
    navLabel: 'Waleema',
    categoryLabel: 'Celebration & Dinner',
    title: 'WALEEMA & RECEPTION',
    subtitle: 'In Honour of Both Newlywed Couples',
    dayAndDate: 'On Sunday 17th January 2027',
    hijriDate: '8th Shaban 1448 Hijri',
    timeDisplay: '7.00 p.m. to 11.00 p.m.',
    venueLines: [
      'Bharti Banquet Hall, Near Nangeshah Baba Dargah,',
      'Karanja Road, Uran - 400 702.',
    ],
    venueShort: 'Bharti Banquet Hall, Uran - 400 702',
    hasLocationQr: true,
    countdown: {
      label: 'Waleema & Reception',
      targetIsoIST: '2027-01-17T19:00:00+05:30',
      isDateOnlyNote: false,
      targetNote: 'Sunday 17th January 2027 · 7.00 p.m. to 11.00 p.m. IST',
    },
  },
];

// Preserved verbatim from card.jpeg — including both Haji Mohammed Salim Khan and Salim Khan
export const COMPLIMENTS_HEADING = 'With Best Compliments From';

export const COMPLIMENTS_NAMES: string[] = [
  'Haji Mohammed Salim Khan',
  'Irfan Khan',
  'Rafiq Khan',
  'Imran Ansari',
  'Saif Shaikh',
  'Riyaz Ahmed Khan',
  'Aslam Khan',
  'Aziz Khan',
  'Nasim Khan',
  'Shamim Khan',
  'Salim Khan',
  'Jamil Khan',
];

export const COMPLIMENTS_CLOSING = 'All Relatives & Friends.';
