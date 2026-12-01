/**
 * ─────────────────────────────────────────────────────────────
 *  NOSIRROT: SITE CONFIG
 *  Every editable value on the site lives in this one file.
 *
 *  Rules of the road:
 *   • Empty string ('') = not set. Unset links, clips and contacts
 *     are hidden on the live site.
 *   • While `showPlaceholders` is true, unset items render as dashed
 *     "placeholder" slots so you can see what still needs filling.
 *     Set it to false before launch.
 *   • Only add genuine, approved material: real clips, real quotes
 *     with written permission, real credits.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  /** Flip to false before launch to hide every unfilled slot. */
  showPlaceholders: true,

  /** Production URL, no trailing slash. Used for canonical + social cards. */
  domain: 'https://www.YOUR-DOMAIN.com',

  artist: {
    name: 'NOSIRROT',
    role: 'DJ & Electronic Music Producer',
    base: 'Denver, Colorado',
    /** Signature line from the artist's own published bio. */
    tagline: "Let's go dancing.",
    /**
     * Short bio. Kept to facts from the artist's published Beatport bio.
     * Add only verified credits (venues, festivals, support slots, labels).
     */
    bio: [
      'NOSIRROT is a DJ and electronic music producer from Denver, the Mile High City. He makes dirty beats, plays late-night dance parties, and builds his sets around his own productions and edits.',
      'From Denver’s dance venues to Aspen and a February 2026 set in New York, the job is the same: bring people together and get the room moving. Let’s go dancing.',
    ],
    /** Quick facts shown beside the bio. Edit or remove freely. */
    facts: [
      { label: 'Based', value: 'Denver, CO' },
      { label: 'Format', value: 'DJ sets · Original productions' },
      { label: 'Sound', value: '' }, // e.g. 'House / Bass'. Empty = hidden
      { label: 'Available for', value: 'Clubs · Festivals · Brand events' },
    ],
  },

  /**
   * LOGO: drop your files in /public/brand/ and set the paths.
   * SVG preferred (sharp at any size, tiny file). White/light version for the dark site.
   * Empty = the typed NOSIRROT wordmark is used.
   */
  logo: {
    header: '/brand/logo-white-600.png',
    hero: '/brand/logo-white-1600.png',
    favicon: '',
  },

  contact: {
    /** Booking goes straight to email. No form. */
    /**
     * NOT CONFIRMED. Two candidates have come up: jake@wdbrecords.com and
     * jake@dubdbmanagement.com. Set the right one, then flip
     * bookingEmailConfirmed to true. The production build (GitHub Actions)
     * refuses to deploy until this is confirmed.
     */
    bookingEmail: 'jake@wdbrecords.com',
    bookingEmailConfirmed: false,
    bookingName: 'Jake',
    bookingCompany: 'WDB Records / WDB Bookings',
    management: {
      name: '', // optional, e.g. a separate manager
      email: '',
      phone: '',
    },
  },

  /**
   * HERO VIDEO: genuine performance footage only.
   * Encode with scripts/compress-video.sh, drop files in /public/media/,
   * and reference them as '/media/filename.mp4'.
   * Mobile files are served under 768px wide; desktop above.
   * Video only loads after the page is interactive and is skipped for
   * Save-Data / 2G connections and reduced-motion users (poster shows instead).
   */
  hero: {
    /** Desktop: landscape still (NYC). Mobile: portrait loop (NYC). */
    poster: '/media/hero-desktop.webp',
    posterMobile: '/media/hero-mobile-poster.jpg',
    mobile: { webm: '/media/hero-mobile.webm', mp4: '/media/hero-mobile.mp4' },
    desktop: { webm: '', mp4: '' }, // add a landscape loop later if you shoot one
  },

  /** About section portrait. */
  portrait: '/media/artist.webp',

  /**
   * MOMENTS: a small, high-quality collage. Keep it to 4 to 6 of the best.
   * type 'image' or 'loop' (short silent video). `caption` should be factual.
   */
  moments: [
    { type: 'image', src: '/media/ny-1.webp', alt: 'NOSIRROT smiling behind the decks in New York', caption: 'New York', shape: 'wide' },
    { type: 'loop', src: '/media/loop-aspen.mp4', poster: '/media/loop-aspen-poster.jpg', alt: 'Hands up behind the decks in Aspen', caption: 'Aspen', shape: 'tall' },
    { type: 'image', src: '/media/ny-4.webp', alt: 'NOSIRROT playing under red light in New York', caption: 'New York', shape: 'tall' },
    { type: 'image', src: '/media/aspen-3.webp', alt: 'A packed room under purple light in Aspen', caption: 'Aspen', shape: 'tall' },
    { type: 'image', src: '/media/aspen-flyer.webp', alt: 'Madame Ushi Aspen flyer: Cedric Gervais with NOSIRROT', caption: 'Aspen with Cedric Gervais', shape: 'tall' },
  ] as Moment[],

  /**
   * SELECTED PERFORMANCE CLIPS: genuine footage only.
   * type: 'youtube' (id = video ID), 'vimeo' (id = numeric ID),
   *       or 'file' (src = '/media/clip.mp4').
   * Clips load only when tapped (click-to-play facade), keeping the page light.
   * `context` should be factual: e.g. 'Live set · [Venue], Denver · 2026'.
   */
  clips: [
    { title: 'New York', context: 'Live, February 2026', type: 'file', id: '', src: '/media/clip-ny.mp4', poster: '/media/clip-ny-poster.jpg' },
    { title: 'Aspen', context: 'Live at Madame Ushi', type: 'file', id: '', src: '/media/clip-aspen-1.mp4', poster: '/media/clip-aspen-1-poster.jpg' },
    { title: 'Aspen', context: 'Live at Madame Ushi', type: 'file', id: '', src: '/media/clip-aspen-2.mp4', poster: '/media/clip-aspen-2-poster.jpg' },
  ] as Clip[],

  music: {
    soundcloud: 'https://soundcloud.com/nosirrot',
    spotify: 'https://open.spotify.com/artist/0yLWpIq0YZ3AjCQhjTNyEx',
    appleMusic: 'https://music.apple.com/us/artist/nosirrot/1385838647',
    youtube: 'https://www.youtube.com/channel/UC9x4VQFP5Neg6fkJf6-ipgQ',
    mixes: 'https://soundcloud.com/nosirrot/sets/nosirrot-live-dj-mixes',

    /**
     * START HERE: the three things a promoter should hear first.
     * Paste the exact track URLs where marked. Until then each card
     * falls back to the profile link shown in `fallback`.
     */
    highlights: [
      {
        label: 'Most played mix',
        title: 'Live in New York',
        sub: 'February 2026',
        platform: 'SoundCloud',
        url: '', // paste the SoundCloud link to the New York set
        fallback: 'https://soundcloud.com/nosirrot/sets/nosirrot-live-dj-mixes',
      },
      {
        label: 'Most popular edit',
        title: 'Frank Ocean, Godspeed',
        sub: 'NOSIRROT Remix',
        platform: 'SoundCloud',
        url: 'https://soundcloud.com/nosirrot/frank-ocean-godspeed-nosirrot-remix',
        fallback: 'https://soundcloud.com/nosirrot',
      },
      {
        label: 'Most popular original',
        title: 'With the Blame',
        sub: 'Original',
        platform: 'Spotify',
        url: '', // paste the Spotify track link
        fallback: 'https://open.spotify.com/artist/0yLWpIq0YZ3AjCQhjTNyEx',
      },
    ],

    /** SoundCloud track to load in the player when tapped. */
    soundcloudEmbed: 'https://soundcloud.com/nosirrot/frank-ocean-godspeed-nosirrot-remix',

    /** Original productions. Paste each Spotify track URL; empty = artist page. */
    originals: [
      { title: 'With the Blame', url: '' },
      { title: 'It’s Ok', url: '' },
      { title: 'Feel Good Machine', url: '' },
      { title: 'Dusk', url: '' },
    ],
  },

  /** Primary artist Instagram: @nosirrot. */
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/nosirrot/' },
    { label: 'SoundCloud', url: 'https://soundcloud.com/nosirrot' },
    { label: 'Spotify', url: 'https://open.spotify.com/artist/0yLWpIq0YZ3AjCQhjTNyEx' },
    { label: 'YouTube', url: 'https://www.youtube.com/channel/UC9x4VQFP5Neg6fkJf6-ipgQ' },
    { label: 'Facebook', url: 'https://www.facebook.com/nosirrot' },
  ],

  /**
   * ENDORSEMENT: Big Mike's video. Put his exact words in `quote`
   * (one or two lines pulled from the video). Empty quote = video only.
   */
  endorsement: {
    name: 'BIG MIKE',
    context: 'We played together for a week in Ibiza.',
    quote: '', // paste Big Mike's exact line from the video
    video: '/media/bigmike.mp4',
    poster: '/media/bigmike-poster.webp',
  },

  booking: {
    /** What a booker should put in the email. Shown as a short checklist and pre-filled in the draft. */
    include: ['Date', 'City and venue', 'Type of event', 'Set length', 'Budget'],
    subject: 'Booking inquiry: NOSIRROT',
  },

  referral: {
    code: 'BIGMIKE',
    partner: 'BIG MIKE',
    percent: 10,
    /** Shareable link that opens the booking email with the code in the subject: /bigmike */
    path: '/bigmike',
    terms: '10% off the quoted artist fee. Confirmed in writing with your quote. One per booking.',
  },

  /** Separate site for weddings and local private events. */
  localEvents: {
    name: 'Denver Event DJ',
    url: 'https://denvereventdj.com',
    blurb: 'Planning a wedding, corporate party or private event in the Denver area? Book those through Denver Event DJ, my local events company.',
  },

  /**
   * ANALYTICS: fill any that you use; empty = not loaded.
   * The conversion event is `booking_email_click`: someone clicked a booking
   * email link. It is NOT a confirmed booking or a sent email.
   * Other events: book_cta_click, booking_email_copy, video_play, music_click,
   * music_play, social_click, local_events_click, outbound_click.
   */
  analytics: {
    ga4Id: '', // 'G-XXXXXXXXXX'. Use a NEW web stream for nosirrot, not Denver Event DJ's, so leads stay separate.
    googleAds: { id: '', leadLabel: '' }, // 'AW-XXXXXXXXX', conversion label
    metaPixelId: '',
    plausibleDomain: '', // 'your-domain.com' (cookieless alternative)
  },
};

export type Clip = {
  title: string;
  context: string;
  type: 'youtube' | 'vimeo' | 'file';
  id: string;
  src: string;
  poster: string;
};

export type Moment = { type: 'image' | 'loop'; src: string; poster?: string; alt: string; caption: string; shape: 'wide' | 'tall' };

export const ph = site.showPlaceholders;
export const has = (v: unknown) => typeof v === 'string' && v.trim().length > 0;
