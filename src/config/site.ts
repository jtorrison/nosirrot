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
  /**
   * Colour palette (layout is identical in all of them):
   * 'sunset'     APPROVED default: golden hour into afterhours
   * 'current'    black + orange (previous)
   * 'refined'    C: orange + subtle purple details
   * 'afterhours' A: electric purple buttons, hot pink details
   * 'pink'       B: hot pink buttons, lavender details
   * 'sunset'     golden hour: sunset pink buttons, lavender + peach details
   */
  palette: 'sunset' as 'current' | 'refined' | 'afterhours' | 'pink' | 'sunset',

  /** Flip to false before launch to hide every unfilled slot. */
  showPlaceholders: false,

  /** Production URL, no trailing slash. Used for canonical + social cards. */
  domain: 'https://www.nosirrot.com',

  artist: {
    name: 'NOSIRROT',
    role: 'House DJ & Producer',
    base: 'Denver, Colorado',
    /** Signature line from the artist's own published bio. */
    tagline: "Let's go dancing.",
    /**
     * Short bio. Kept to facts from the artist's published Beatport bio.
     * Add only verified credits (venues, festivals, support slots, labels).
     */
    bio: [
      'Denver-based house DJ and producer. Been behind the decks since I was 16.',
      'From Ibiza and New York to Aspen, Italy, Colombia, and everywhere in between. Clubs, headline sets, opening sets, and a whole lot of unforgettable nights.',
      'Just getting started.',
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
    /** Confirmed by NOSIRROT on 7 Dec 2026. */
    bookingEmail: 'jake@dubdbmanagement.com',
    bookingEmailConfirmed: true,
    bookingName: 'Jake',
    bookingCompany: 'DUBDB Management',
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
    { title: 'Aspen', context: 'Opening for Cedric Gervais, January 2026', type: 'file', id: '', src: '/media/clip-aspen-1.mp4', poster: '/media/clip-aspen-1-poster.jpg' },
    { title: 'New York', context: 'Live, February 2026', type: 'file', id: '', src: '/media/clip-ny.mp4', poster: '/media/clip-ny-poster.jpg' },
    { title: 'Aspen', context: 'Opening for Cedric Gervais, January 2026', type: 'file', id: '', src: '/media/clip-aspen-2.mp4', poster: '/media/clip-aspen-2-poster.jpg' },
  ] as Clip[],

  /** LIVE collage: short silent loops (6 s, 480p) cut from the performance clips. */
  live: [
    { src: '/media/live-ny.mp4', poster: '/media/live-ny-poster.jpg', alt: 'NOSIRROT DJing in New York' },
    { src: '/media/live-aspen-1.mp4', poster: '/media/live-aspen-1-poster.jpg', alt: 'NOSIRROT DJing in Aspen' },
    { src: '/media/loop-aspen.mp4', poster: '/media/loop-aspen-poster.jpg', alt: 'Hands up behind the decks in Aspen' },
    { src: '/media/live-aspen-2.mp4', poster: '/media/live-aspen-2-poster.jpg', alt: 'NOSIRROT at the decks in Aspen' },
  ],

  music: {
    soundcloud: 'https://soundcloud.com/nosirrot',
    spotify: 'https://open.spotify.com/artist/0yLWpIq0YZ3AjCQhjTNyEx',
    appleMusic: 'https://music.apple.com/us/artist/nosirrot/1385838647',
    youtube: 'https://www.youtube.com/channel/UC9x4VQFP5Neg6fkJf6-ipgQ',
    mixes: 'https://soundcloud.com/nosirrot/sets/nosirrot-live-dj-mixes',

    /**
     * LISTEN: each item shows small artwork and a Play button that loads the
     * SoundCloud player only when tapped (no third-party iframes on page load).
     * `type` is a plain label: 'Live DJ set', 'Remix', 'Original', 'Playlist'.
     */
    sets: [
      { type: 'Live DJ set', title: 'New York Debut', sub: 'February 2026', url: 'https://soundcloud.com/nosirrot/ny-debut-nosirrot-live-2-6', art: '/media/art-ny.webp' },
      { type: 'Live DJ set', title: 'Halloween 2026', sub: '', url: 'https://soundcloud.com/nosirrot/halloween-2026', art: '/media/art-halloween.webp' },
      { type: 'Playlist', title: 'All NOSIRROT live DJ mixes', sub: '', url: 'https://soundcloud.com/nosirrot/sets/nosirrot-live-dj-mixes', art: '/media/art-mixes.webp' },
    ] as Track[],
    tracks: [
      { type: 'Remix', title: 'Godspeed (NOSIRROT Remix)', sub: 'Frank Ocean', url: 'https://soundcloud.com/nosirrot/frank-ocean-godspeed-nosirrot-remix', art: '' },
      { type: 'Original', title: 'With The Blame', sub: 'feat. JAYNE', url: 'https://soundcloud.com/nosirrot/with-the-blame', art: '', more: { label: 'All platforms', url: 'https://ffm.to/nosi-blame' } },
    ] as Track[],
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
   * ENDORSEMENT: Mike Majlak's video. Put his exact words in `quote`
   * (one or two lines pulled from the video). Empty quote = video only.
   */
  endorsement: {
    name: 'Mike Majlak',
    /** NOSIRROT's own words (not a quote from Mike). */
    body: [
      'Spent a week DJing for Mike and his crew in Ibiza back in 2025. Easily one of the best weeks of my life.',
      'Mike’s become a good friend and was cool enough to record this video for me. You can tell how nervous I am, but I’ll take a good endorsement any day.',
    ],
    quote: '', // only Mike's exact, verified words
    video: '/media/bigmike-final3.mp4', // FINAL3 edit, 0:54
    poster: '/media/bigmike-final3-poster.webp', // 0:44 frame, unedited colour
  },

  booking: {
    /**
     * Booking form, delivered by Formspree (https://formspree.io/f/<ID>).
     * Paste only the ID, e.g. 'xyzabcd'. Empty = no form; email-only booking box.
     * Inquiries go to the Formspree account's inbox (joshtorrison@gmail.com).
     * Conversion event on a SUCCESSFUL submission: booking_inquiry.
     */
    formspreeId: 'xljndbkk', // NOSIRROT booking form → joshtorrison@gmail.com
    eventTypes: ['Club night', 'Concert / live venue', 'Festival', 'Tour / opening slot', 'Private or brand event', 'Other'],
    /** What a booker should put in the email. Shown as a short checklist and pre-filled in the draft. */
    include: ['Date', 'City and venue', 'Type of event', 'Set length', 'Budget'],
    subject: 'Booking inquiry: NOSIRROT',
  },

  referral: {
    code: 'BIGMIKE',
    partner: 'Mike Majlak',
    percent: 10,
    /** Shareable link that opens the booking email with the code in the subject: /bigmike */
    path: '/bigmike',
    terms: '10% off the quoted artist fee. Confirmed in writing with your quote. One per booking.',
  },

  /** Separate site for weddings and local private events. */
  localEvents: {
    name: 'Denver Event DJ',
    url: 'https://denvereventdj.com',
    blurb: 'Looking for a DJ for a wedding, birthday or private event? That’s Denver Event DJ, my events company. This site is for clubs, concert venues, festivals and tours.',
  },

  /**
   * ANALYTICS: fill any that you use; empty = not loaded.
   * The conversion event is `booking_email_click`: someone clicked a booking
   * email link. It is NOT a confirmed booking or a sent email.
   * Other events: book_cta_click, booking_email_copy, video_play, music_click,
   * music_play, social_click, local_events_click, outbound_click.
   */
  analytics: {
    ga4Id: 'G-600Y72Z59Q', // NOSIRROT web stream (www.nosirrot.com), created 7 Dec 2026. Separate from Denver Event DJ.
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

export type Track = { type: string; title: string; sub: string; url: string; art: string; more?: { label: string; url: string } };
export type Moment = { type: 'image' | 'loop'; src: string; poster?: string; alt: string; caption: string; shape: 'wide' | 'tall' };

export const ph = site.showPlaceholders;
export const has = (v: unknown) => typeof v === 'string' && v.trim().length > 0;
