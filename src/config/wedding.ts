/**
 * Sree Madhav & Sai Manvitha — Royal Indian Wedding Invitation Configuration
 */

export const weddingData = {
  // Couple Details
  bride: "Sai Manvitha",
  groom: "Sree Madhav",
  brideFull: "Sai Manvitha Nimmagadda",
  groomFull: "Sree Madhav Boyapati",
  
  // Parents & Family
  brideParents: "Late Ajay Babu Nimmagadda & Smt. Kavitha",
  brideGrandparents: "",
  groomParents: "Sri Kishore Babu Boyapati & Smt. Sasi Rekha",
  
  // Main Wedding Ceremony Date & Time (for Countdown — Muhurtham 24th Feb 2027, 11:40 AM CST)
  weddingDate: "2027-02-24T11:40:00-06:00",
  displayWeddingDate: "Wednesday, 24th February 2027",
  weddingTime: "11:40 AM Onwards • Breakfast & Lunch Follows",
  
  // Main Wedding Venue
  mainVenue: "The Bliss Signature Hall",
  mainAddress: "4381 US-377, Aubrey, TX 76227",
  mainMapUrl: "https://maps.app.goo.gl/nsqVLxTicH9wa7Ma6?g_st=ac",

  // Background Music
  musicUrl: "/music.mp3",

  // All Sequential Wedding Events (4v through 5v)
  events: [
    {
      id: "cocktail",
      videoIndex: 4,
      videoSrc: "/4v.mp4",
      title: "Cocktail & Mehndi",
      date: "Thursday, 10th December 2026",
      shortDate: "10th December 2026",
      time: "5:30 PM Onwards",
      note: "Music, henna & celebratory toasts",
      venueName: "Wedding Opera",
      venueAddress: "B-9, Ring Road, Dr. Lohia Industrial Area, Tri Nagar, Delhi – 110035",
      mapUrl: "https://maps.app.goo.gl/nsqVLxTicH9wa7Ma6?g_st=ac",
      badgeColor: "from-emerald-600/20 to-teal-800/30",
    },
    {
      id: "haldi",
      videoIndex: 5,
      videoSrc: "/5v.mp4",
      title: "Haldi & Chooda Ceremony",
      date: "Friday, 11th December 2026",
      shortDate: "11th December 2026",
      time: "9:30 AM Onwards",
      note: "Auspicious turmeric blessings & bridal chooda",
      venueName: "Shyam Niwas",
      venueAddress: "B1/257, UGF, Paschim Vihar, New Delhi – 110063",
      mapUrl: "https://maps.app.goo.gl/nsqVLxTicH9wa7Ma6?g_st=ac",
      badgeColor: "from-yellow-400/20 to-amber-500/30",
    },
  ],

  // Blessings & RSVP (retained for config compatibility; 7-vid is ignored)
  closing: {
    videoIndex: 7,
    videoSrc: "",
    nieceMessage: "My Bua's big day! Come celebrate with us!",
    nieceAuthor: "Presha",
    rsvpSide: "Dadke & Nanke",
    contacts: [
      {
        name: "Vijay Arora",
        phone: "+91 97110 50005",
        rawPhone: "9711050005",
      },
      {
        name: "Gaurav Arora",
        phone: "+91 97580 48145",
        rawPhone: "9758048145",
      },
    ],
  },
};

/** Navigation anchors */
export const navSections = [
  { id: "home", label: "Opening" },
  { id: "countdown", label: "Countdown" },
  { id: "cocktail", label: "Event 4" },
  { id: "haldi", label: "Event 5" },
];

/** Video clip references (1v through 5v) */
export const clips = {
  one: { src: "/1v.mp4", poster: "" },
  two: { src: "/2v.mp4", poster: "" },
  three: { src: "/3v.mp4", poster: "" },
  four: { src: "/4v.mp4", poster: "" },
  five: { src: "/5v.mp4", poster: "" },
};
