// ============================================================
// BURDEN PH: everything you update lives in this file.
// Change the text between the quotes, save, upload. That's it.
// ============================================================
window.BURDEN = {
  city: "Cebu City, Philippines",
  crew: "Tiles Breaker Crew",
  established: 2018,

  // Booking email. It only appears (bottom of the page and booking page) when showEmail is true.
  email: "hxcburden@gmail.com",
  showEmail: false,

  // ---------- BOOKING PAGE (burden.ph/book) ----------
  booking: {
    bio: "Burden PH is a seven-piece hardcore band from Cebu City, Philippines. Formed in 2018, they carry the 032 flag and play fast, heavy, honest hardcore. Their latest release is Walk Your Truth (2025), featuring Aries of Saving Ruth and Ayong of Grip.",
    // photos promoters can download
    photos: [
      { src: "assets/header.jpg", alt: "The seven members of Burden PH outside at night, wide" },
      { src: "assets/header-mobile.jpg", alt: "The seven members of Burden PH outside at night, tall" },
      { src: "assets/press/burden-live-01.jpg", alt: "Singer in a cap shouting into the microphone, fist raised" },
      { src: "assets/press/burden-live-02.jpg", alt: "Guitarist and the crowd in green light" },
      { src: "assets/press/burden-live-03.jpg", alt: "Bass player in a number 33 shirt" },
      { src: "assets/press/burden-live-04.jpg", alt: "Singer in a blue cap with the microphone, eyes closed" },
      { src: "assets/press/burden-live-05.jpg", alt: "Drummer behind the kit" },
      { src: "assets/press/burden-live-06.jpg", alt: "Singer bent over the microphone in front of the crowd" },
      { src: "assets/press/burden-live-07.jpg", alt: "Guitarist looking down at the fretboard" },
      { src: "assets/press/burden-live-08.jpg", alt: "People moving in the pit" },
      { src: "assets/press/burden-live-09.jpg", alt: "Guitarist in blue light in front of the drums" }
    ]
  },

  // ---------- SHOWS ----------
  // Date format is YEAR-MONTH-DAY. Shows move from "Next" to "Played"
  // on their own the day after. maps is an optional link for the venue: Google Maps or its page.
  // If the day isn't out yet, use YEAR-MONTH. poster, link and bands are optional.
  shows: [
    { date: "2026-12-06", name: "Total Chaos", loc: "Priority Club", maps: "https://www.facebook.com/priorityclubcebu" },
    { date: "2026-12-19", name: "Xmas Mosh (Black Boxx Anniv)", loc: "Priority Club", maps: "https://www.facebook.com/priorityclubcebu" },
    {
      date: "2027-01", name: "Friends, Fun, Hardcore: The Annual Show", loc: "Cebu City, venue to be announced", maps: "",
      poster: "assets/show-ffh-2027.webp", link: "https://www.facebook.com/photo/?fbid=1862684542523452",
      bands: "Tooth Gore (UK), Challenger, Do By Heart, Saving Ruth, Turnpike, Dread, Wayward, Queen City Crew, Kick In Da Face, Gardo, Sift, Thought, xWitholdx, Outlier, Loaded Gun, Nowhere To Run and All Hands On Deck"
    }
  ],

  // ---------- RECORDS (newest first) ----------
  // The first one is also featured at the top of the page.
  // bandcamp is optional: add the link to that exact release.
  // lyrics: paste the words between the two ` marks, line breaks and all.
  // A Lyrics button then shows on that record. Empty means no button.
  releases: [
    {
      title: "Walk Your Truth", year: "2025",
      feat: "feat. Aries (Saving Ruth) & Ayong (Grip)",
      cover: "assets/walk-your-truth.jpg",
      spotify: "https://open.spotify.com/album/3Wl30rMNEzY37fpBigYxQQ", bandcamp: "",
      lyrics: ``
    },
    {
      title: "Mind Over Matter", year: "2024", feat: "",
      cover: "assets/mind-over-matter.jpg",
      spotify: "https://open.spotify.com/album/4Wrtwxi7UU2IrMJxt3QqBo", bandcamp: "",
      lyrics: ``
    },
    {
      title: "We Stand and Fight", year: "2023", feat: "",
      cover: "assets/we-stand-and-fight.jpg",
      spotify: "https://open.spotify.com/album/732k9Bl62DKoTjVEgHx0L8", bandcamp: "",
      lyrics: ``
    },
    {
      title: "Lethal Society", year: "2023", feat: "",
      cover: "assets/lethal-society.jpg",
      spotify: "https://open.spotify.com/album/7q2ysMW9IfaMKZNB4vxv77", bandcamp: "",
      lyrics: ``
    }
  ],

  // ---------- LIVE SETS (newest first) ----------
  // id is the part of the YouTube address after watch?v=
  videosBy: "Cebu Scene",
  videosByUrl: "https://www.youtube.com/@CebuScene",
  videos: [
    { id: "CLlDPIrfcMs", event: "Queen City Crew 23rd Anniv Show", date: "2026-09-12", note: "Main cam", pic: "assets/set-qcc-2026.webp" },
    { id: "VoIyv9c-AYM", event: "FFH SRA 31st Anniversary", date: "2026-01-17", note: "", pic: "assets/set-ffh-2026.webp" },
    { id: "UOe-dLVMZu0", event: "QCC 22nd Anniversary", date: "2025-06-21", note: "Full set", pic: "assets/set-qcc-2025.webp" },
    { id: "hecklL4IRqQ", event: "Grip EP Launch", date: "2024-06-01", note: "Main cam", pic: "assets/set-grip-2024.webp" },
    { id: "RSq-f-SPH9g", event: "Malevolence Cebu Tour", date: "2019-02-25", note: "Full set", pic: "assets/set-malevolence-2019.webp" }
  ],

  // Photos from shows, in the moving row under the videos. Add a file to assets/ and its name here.
  // alt says what is in the photo, for people who use a screen reader.
  photos: [
    { src: "assets/live-01.webp", alt: "Singer in a cap shouting into the microphone, fist raised" },
    { src: "assets/live-02.webp", alt: "Guitarist and the crowd in green light" },
    { src: "assets/live-03.webp", alt: "Bass player in a number 33 shirt" },
    { src: "assets/live-04.webp", alt: "Singer in a blue cap with the microphone, eyes closed" },
    { src: "assets/live-05.webp", alt: "Drummer behind the kit" },
    { src: "assets/live-06.webp", alt: "Singer bent over the microphone in front of the crowd" },
    { src: "assets/live-07.webp", alt: "Guitarist looking down at the fretboard" },
    { src: "assets/live-08.webp", alt: "People moving in the pit" },
    { src: "assets/live-09.webp", alt: "Guitarist in blue light in front of the drums" }
  ],

  // ---------- MERCH ----------
  merch: {
    name: "Burden PH T-shirt",
    price: "₱600", priceUsd: "$9.57",
    front: "assets/merch-front.jpg", back: "assets/merch-back.jpg",
    order: "https://docs.google.com/forms/d/e/1FAIpQLScOKVtDfVXFyvGhnIN_B9VcE793Flo7CVEqW5Ml3gOiVOvFyg/viewform",
    // sizes must match the order form. Take a size out of the list when it sells out.
    sizes: ["XS", "S", "M", "L", "XL", "XXL", "XXXL"],
    sizeField: "entry.1212348438"
  },

  influences: [
    "Madball", "Expire", "Backtrack", "Terror", "Trapped Under Ice", "Hatebreed",
    "Lionheart", "Your Demise", "Guilt Trip", "Incendiary", "Comeback Kid", "First Blood"
  ],

  // ---------- THE SCENE ----------
  // Friends and people we want to send visitors to. Add, remove or reorder lines freely.
  // When one of these names also appears in a show's bands or a record's feat, it turns into a link there too.
  scene: [
    { name: "Cebu Scene", what: "Films the live sets on this page", url: "https://www.youtube.com/@CebuScene" },
    { name: "Queen City Crew", what: "Cebu hardcore. We play their anniversary shows", url: "https://www.facebook.com/queencitycrewph" },
    { name: "Saving Ruth", what: "Aries is on Walk Your Truth", url: "https://www.facebook.com/savingruthph" },
    { name: "Friends, Fun, Hardcore", what: "Puts on the annual show", url: "https://www.facebook.com/Friendsfunandhxc" },
    { name: "Kick In Da Face", what: "Shared the stage with us in 2026", url: "https://www.facebook.com/KickInDaFace" },
    { name: "Gardo", what: "Shared the stage with us in 2026", url: "https://www.facebook.com/gardohardcore" },
    { name: "Turnpike", what: "Cebu hardcore, on the January 2027 show with us", url: "https://www.facebook.com/turnpikehxc" },
    { name: "Unite Asia", what: "Wrote about Mind Over Matter in 2024", url: "https://uniteasia.org/hardcore-band-burden-drop-burden-philippines/" }
  ],

  // ---------- LINKS ----------
  socials: [
    { name: "Instagram",   url: "https://instagram.com/burdenhardcore" },
    { name: "Facebook",    url: "https://facebook.com/burdenhardcore" },
    { name: "YouTube",     url: "https://youtube.com/@burdencebuhardcore8491" },
    { name: "Spotify",     url: "https://open.spotify.com/artist/0r69p8100feXvwZyKvrk4G" },
    { name: "Apple Music", url: "https://music.apple.com/artist/1677537996" },
    { name: "Bandcamp",    url: "https://burdenph032.bandcamp.com" },
    { name: "Linktree",    url: "https://linktr.ee/burdenph" }
  ]
};
