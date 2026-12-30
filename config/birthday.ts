/**
 * ─────────────────────────────────────────────────────────────
 *  LEANNA'S MEMORY BOOK: everything you can edit is in this file.
 *
 *  Photos  → put files in  public/photos  and write "/photos/name.jpg"
 *  Videos  → put files in  public/videos  and write "/videos/name.mp4"
 *  Music   → put files in  public/music   and write "/music/name.mp3"
 *
 *  Wrap words in *stars* in a title or birthday message to draw over them
 *  with a marker pen.
 *
 *  Leave a photo `src` empty ("") to show a drawn placeholder instead.
 * ─────────────────────────────────────────────────────────────
 */

export type Photo = {
  /** Path inside /public. Use "" for a placeholder. */
  src: string;
  /** Describes the photo for screen readers. */
  alt: string;
  /** Handwritten under the photo. */
  caption: string;
  /** Which part stays visible when the photo is cropped, e.g. "50% 30%". */
  focus?: string;
};

export type Clip = {
  src: string;
  /** Still image shown before the video plays. */
  poster: string;
  alt: string;
  caption: string;
  /** Shape of the video. */
  shape: "portrait" | "landscape";
};

export type Joke = {
  text: string;
  /** Flies out when the card is tapped. */
  emoji: string;
  /** How the card looks. */
  look: "ticket" | "warning" | "dictionary" | "classified" | "receipt";
};

export type Track = { src: string; title: string };

const herName = "Leanna";
const myName = "Manuel";

export const birthday = {
  herName,
  myName,
  /** Written by hand on the cover. */
  dateLabel: "17 January",

  cover: {
    title: `To My Favorite Human, ${herName} 💗`,
    subtitle: "A little book of memories, laughter, chaos and beautiful moments.",
    button: "OPEN YOUR LITTLE SURPRISE ✨",
    photo: {
      src: "/photos/portrait-cover.jpg",
      alt: "Black and white portrait, chin resting on one hand",
      caption: "the main character",
      focus: "45% 52%",
    } satisfies Photo as Photo,
    /** Seen inside the cover once the book opens. */
    belongsTo: "This book belongs to",
    inscription: "Turn the pages slowly. Every one of them is about you.",
    continueButton: "Turn the page",
  },

  celebration: {
    greeting: "HAPPY BIRTHDAY,",
    paragraphs: [
      "Today is all about you. Your smile, your energy, your craziness, your kindness, and everything that makes you *YOU*.",
      "I hope this new chapter brings you *endless happiness*, beautiful opportunities, unforgettable adventures, and everything your heart has been wishing for.",
    ],
    cakeHint: "Make a wish, then tap each candle to blow it out.",
    cakeDone: "Wish sent. No take-backs!",
    relight: "Light them again",
  },

  memories: {
    title: "Our *Memory Wall*",
    intro: "Tap a photo to take it off the wall.",
    /** Add or remove as many as you like. */
    photos: [
      {
        src: "/photos/little-graduate.jpg",
        alt: "A child in a green graduation gown holding pink flowers",
        caption: "The beginning of our beautiful chaos.",
        focus: "50% 12%",
      },
      {
        src: "/photos/golden-light.jpg",
        alt: "Portrait with a ray of golden sunlight across the face",
        caption: "One of those moments I’ll never forget.",
        focus: "50% 20%",
      },
      {
        src: "/photos/sunglasses.jpg",
        alt: "Selfie with big sunglasses, tongue out and a peace sign",
        caption: "Proof that we are never normal.",
        focus: "60% 15%",
      },
      {
        src: "/photos/laughing.jpg",
        alt: "Laughing in the sun with a hand over the mouth",
        caption: "The laughs that never end.",
        focus: "60% 55%",
      },
      {
        src: "/photos/portrait-window.jpg",
        alt: "Black and white portrait, one hand in the hair",
        caption: "A memory worth keeping forever.",
        focus: "50% 48%",
      },
      {
        src: "/photos/today.jpg",
        alt: "Black and white selfie holding a chain between the teeth",
        caption: "Just us being us.",
        focus: "50% 78%",
      },
      {
        src: "/photos/eyes.jpg",
        alt: "The same close-up of an eye repeated four times",
        caption: "My favorite kind of madness.",
        focus: "50% 20%",
      },
      {
        src: "/photos/mirror.jpg",
        alt: "Mirror selfie with a pink phone",
        caption: "More memories to come…",
        focus: "50% 55%",
      },
    ] as Photo[],

    clipsTitle: "And some of them move",
    clips: [
      {
        src: "/videos/clip-1.mp4",
        poster: "/videos/clip-1.jpg",
        alt: "Black and white video selfie wearing a cap",
        caption: "Caught on camera.",
        shape: "landscape",
      },
      {
        src: "/videos/clip-2.mp4",
        poster: "/videos/clip-2.jpg",
        alt: "Video selfie in the sunlight",
        caption: "The sun knows who to follow.",
        shape: "portrait",
      },
      {
        src: "/videos/clip-3.mp4",
        poster: "/videos/clip-3.jpg",
        alt: "Video selfie with long curly hair",
        caption: "Hair: 10. Attitude: 11.",
        shape: "portrait",
      },
    ] as Clip[],
  },

  littleThings: {
    title: "Things That Make You, *YOU* 💗",
    photo: {
      src: "/photos/portrait-smile.jpg",
      alt: "Black and white portrait, smiling softly",
      caption: "yes, you",
      focus: "45% 52%",
    } satisfies Photo as Photo,
    items: [
      "Your beautiful smile.",
      "Your unique personality.",
      "Your ability to make ordinary days special.",
      "Your crazy sense of humor.",
      "Your kindness.",
      "Your unforgettable energy.",
      "The way you make people feel appreciated.",
    ],
  },

  funny: {
    title: "Things We Should Probably *Never* Tell Anyone…",
    intro: "Tap a card if it’s true.",
    jokes: [
      { text: "Our conversations deserve their own Netflix series.", emoji: "🍿", look: "ticket" },
      { text: "We definitely need adult supervision sometimes.", emoji: "🚨", look: "warning" },
      { text: "Normal is not something we know personally.", emoji: "🤪", look: "dictionary" },
      { text: "Some memories are classified information.", emoji: "🤫", look: "classified" },
      { text: "If laughter burned calories, we’d be fitness models.", emoji: "😂", look: "receipt" },
    ] as Joke[],
    /** A pile of "evidence": flick the top photo away to see the next. */
    evidenceNext: "Next exhibit",
    evidence: [
      {
        src: "/photos/sunglasses.jpg",
        alt: "Selfie with big sunglasses, tongue out",
        caption: "Exhibit A",
        focus: "60% 15%",
      },
      {
        src: "/photos/tongue-out.jpg",
        alt: "Selfie with a red cap and glasses, tongue out",
        caption: "Exhibit B",
        focus: "50% 68%",
      },
      {
        src: "/photos/laughing.jpg",
        alt: "Laughing in the sun with a hand over the mouth",
        caption: "Exhibit C",
        focus: "60% 55%",
      },
      {
        src: "/photos/eyes.jpg",
        alt: "The same close-up of an eye repeated four times",
        caption: "Exhibit D",
        focus: "50% 20%",
      },
    ] as Photo[],
  },

  letter: {
    title: `A Letter for ${herName}`,
    button: "OPEN MY LETTER 💌",
    closeButton: "Fold it back up",
    greeting: `Dear ${herName},`,
    paragraphs: [
      "I don’t think words will ever be enough to explain how much you mean to me.",
      "Some people enter our lives and make everything a little brighter. You are one of those people.",
      "Thank you for the laughs, the conversations, the beautiful memories, the crazy moments, and even the little things that might seem insignificant but mean so much.",
      "I hope you never forget how special you are.",
      "No matter how much life changes, I hope we continue creating memories, laughing at ridiculous things, supporting each other, and making unforgettable stories.",
      "You deserve happiness, love, success, peace, and all the beautiful things this world has to offer.",
      `Happy Birthday, ${herName}.`,
      "Keep shining, keep smiling, and never stop being your wonderful self.",
    ],
    closing: "With lots of love,",
    signature: "Your favorite person. ❤️",
  },

  wishes: {
    title: `Dear Universe, Be *Extra Kind* to ${herName}.`,
    items: [
      "More happiness.",
      "More adventures.",
      "More success.",
      "More beautiful memories.",
      "More reasons to smile.",
      "More dreams coming true.",
    ],
    flowersTitle: "Now pick a flower",
    flowersIntro: "Each one hides a wish. Yes, you can open them all.",
    flowers: [
      {
        name: "Rose",
        wish: "I wish you every success. May everything you start this year bloom, because your potential is unreal.",
      },
      {
        name: "Sunflower",
        wish: "I wish you joy that doesn’t run out. Keep the bright smile that does everyone around you so much good.",
      },
      {
        name: "Lavender",
        wish: "I wish you peace and health. Stay protected, surrounded by good energy, and ready to bite into life.",
      },
    ],
  },

  finale: {
    /** The gift to unwrap first: one line per tap. */
    giftTitle: "One Last Surprise",
    giftHints: ["Tap the gift!", "Keep going…", "Almost there…", "Ta-da!"],
    title: "And This Is Just the Beginning…",
    subtitle:
      "Here’s to more memories, more laughter, more madness, and many more birthdays together.",
    message: `Happy Birthday, ${herName}. I’m so glad you exist.`,
    button: "PLAY OUR MEMORIES AGAIN",
    /** These fade into each other inside the frame. */
    photos: [
      { src: "/photos/laughing.jpg", alt: "Laughing in the sun", caption: "", focus: "60% 55%" },
      { src: "/photos/golden-light.jpg", alt: "Portrait in golden light", caption: "", focus: "50% 20%" },
      { src: "/photos/portrait-window.jpg", alt: "Black and white portrait", caption: "", focus: "50% 48%" },
      { src: "/photos/sunglasses.jpg", alt: "Selfie with sunglasses and a peace sign", caption: "", focus: "60% 15%" },
      { src: "/photos/little-graduate.jpg", alt: "A child in a graduation gown", caption: "", focus: "50% 12%" },
    ] as Photo[],
  },

  /** Never starts by itself. Use [] to remove the player entirely. */
  music: [
    { src: "/music/happy-birthday-music-box.mp3", title: "Happy Birthday" },
    { src: "/music/slow-pages.mp3", title: "Slow Pages" },
  ] as Track[],
};

/** Table of contents. The ids match the sections on the page. */
export const chapters = [
  { id: "cover", label: "Cover" },
  { id: "birthday", label: "Birthday" },
  { id: "memories", label: "Memories" },
  { id: "you", label: "You" },
  { id: "funny", label: "Secrets" },
  { id: "letter", label: "Letter" },
  { id: "wishes", label: "Wishes" },
  { id: "finale", label: "Forever" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];
