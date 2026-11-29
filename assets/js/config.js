/**
 * Wedding invite — single source of truth for editable content.
 * Change names, date, venue, coords, tracks, or share URL here.
 */
window.INVITE_CONFIG = Object.freeze({
  groom: {
    name: 'مجدي',
    title: 'مهندس برمجيات',
  },
  bride: {
    name: 'هاجر',
    title: 'كلية التمريض',
  },
  monogram: 'م & هـ',
  eventLabel: 'حفل زفاف',

  /** Ceremony datetime in Africa/Cairo (ISO with offset UTC+2 for this date; Mansoura local time) */
  datetime: '2026-12-03T18:00:00+02:00',
  timezone: 'Africa/Cairo',
  dateDisplay: 'الخميس ٣ ديسمبر ٢٠٢٦',
  timeDisplay: 'الساعة ٦ مساءً بتوقيت المنصورة',

  venue: {
    name: 'قاعة الرحاب',
    address: 'طلخا، تحت كوبري السكة الحديد',
    /** Google Maps address point: 392P+CXC, Kamel Abu Leila, Talkha, Dakahlia 7625401; venue entrance not independently verified. */
    lat: 31.0510625,
    lng: 31.3873906,
  },

  verses: {
    opening:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا',
    detail: 'وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    closing: 'بارك الله لكما وبارك عليكما وجمع بينكما في خير',
  },

  share: {
    title: 'زفاف مجدي وهاجر | ٣ ديسمبر ٢٠٢٦ — ٦ مساءً',
    text: 'بكل الحب ندعوكم لمشاركتنا فرحة زفاف مجدي وهاجر — الخميس ٣ ديسمبر ٢٠٢٦، الساعة ٦ مساءً بتوقيت المنصورة، قاعة الرحاب — طلخا، تحت كوبري السكة الحديد.',
    url: 'https://mega-org.github.io/katb-ketab-invite/',
  },

  audio: {
    /** Default track id from `tracks` */
    defaultTrackId: 'anisat-rouhi',
    fadeInMs: 3000,
    tracks: [
      {
        id: 'anisat-rouhi',
        title: 'أنيسة روحي',
        artist: 'زياد أيمن',
        src: 'assets/audio/anisat-rouhi.mp3',
        license: '',
      },
    ],
  },

  calendar: {
    title: 'حفل زفاف مجدي وهاجر',
    description:
      'حفل زفاف مجدي وهاجر — الخميس ٣ ديسمبر ٢٠٢٦، الساعة ٦ مساءً بتوقيت المنصورة، قاعة الرحاب — طلخا، تحت كوبري السكة الحديد.',
    durationMinutes: 120,
  },
});
