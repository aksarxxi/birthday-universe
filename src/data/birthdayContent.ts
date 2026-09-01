  // =============================================================================
// HER LITTLE BIRTHDAY UNIVERSE — CONTENT CONFIGURATION
// =============================================================================
// This is the ONLY file you should need to edit to make this website yours.
// Replace the placeholder text below with your own words, and drop your own
// photos/videos into /public/media using the same filenames referenced here
// (or update the paths to match whatever you name your files).
//
// Everything marked with the pencil note is meant to be rewritten by you.
// =============================================================================

export type TimelineMoment = {
  date: string
  title: string
  message: string
  image: string
  video?: string
}

export type MemoryPhoto = {
  id: string
  image: string
  video?: string
  date: string
  caption: string
  memory: string
  hiddenMessage?: string
}

export type LoveCard = {
  title: string
  shortText: string
  fullMessage: string
}

export type OpenWhenEnvelope = {
  title: string
  message: string
}

export const birthdayContent = {
  // ---------------------------------------------------------------------
  // BASICS — replace with her actual name
  // ---------------------------------------------------------------------
  herName: "My Love",
  yourName: "Me",

  // ---------------------------------------------------------------------
  // SECTION 1 — OPENING
  // ---------------------------------------------------------------------
  opening: {
    line1: "I made a little place for you...",
    line2: "Come in shammuu...",
    buttonLabel: "Enter",
  },

  // ---------------------------------------------------------------------
  // SECTION 2 — THE BIRTHDAY REVEAL
  // ---------------------------------------------------------------------
  reveal: {
    line1: "Today isn't just another day.",
    line2: "It's the day someone very special came into this world.",
    line3: "So I made you something.",
  },

  // ---------------------------------------------------------------------
  // SECTION 3 — THE STORY BEGINS
  // ---------------------------------------------------------------------
  storyIntro: {
    title: "Our little story",
    lead: "Every universe needs a beginning. Ours started with a question.",
  },
  timeline: [
  {
    date: "October 22, 2021",
    title: "The day I asked",
    message:
      "There isn't a picture from that day. But this was one of the first pictures of us, and somehow it feels right to let this memory stand here — where our story began.",
    image: "/media/memory01.png",
  },
    {
      date: "February 11, 2023",
      title: "The answer",
      message: "And then came the answer I had secretly hoped for.",
      image: "/media/memory02.png",
    },
  ] as TimelineMoment[],
  yesMoment: {
    line1: "You said yes.",
    line2: "And somehow, that one little yes became years of memories.",
  },

  // ---------------------------------------------------------------------
  // SECTION 4 — PHOTO MEMORY GALLERY
  // ---------------------------------------------------------------------
  gallerySection: {
    title: "Little pieces of us",
    subtitle: "We don't have thousands of photos. We have the ones that mattered.",
  },
  gallery: [
    {
      id: 'memory-1',
      date: 'October 22, 2021',
      caption: 'The beginning',
      image: '/media/memory01.png',
      memory: "Some beginnings don't leave behind a photograph. They leave behind a feeling.",
    },
    {
      id: "memory-02",
      image: "/media/memory02.png",
      date: "February 11, 2023",
      caption: "The day you said yes",
      memory:
        "I've replayed this moment more times than I could count, and it still makes my chest feel warm.",
    },
    {
      id: "memory-03",
      image: "/media/memory03.png",
      date: "On the way home",
      caption: "A moment I didn't know we'd keep",
      memory:
        "It was just a moment on the way home, but having you beside me made it one worth remembering."
    },
    {
      id: "memory-04",
      image: "/media/memory04.png",
      date: "The evenings I waited",
      caption: "You were always worth the wait",
      memory:
        "I'd wait outside your academy just to have a little time with you. Somehow, the bus rides, the walks, and our little talks became memories I never wanted to end.",
    },
    {
      id: "memory-05",
      image: "/media/memory05.png",
      date: "July 2024",
      caption: "An evening worth remembering",
      memory:
        "A movie, a mall, and a whole day with you. I didn't know then that this simple date would become one of the memories I'd always hold closest to my heart.",
    },
    {
      id: "memory-06",
      image: "/media/memory06.png",
      date: "September 3, 2025",
      caption: "Your day, my favourite memory",
      memory:
        "It was your birthday, but having you beside me made it feel like a gift to me too. A special day with my special person — one I wish I could relive again.",
    },
    {
      id: "memory-video-01",
      image: "/media/memory07.png",
      video: "/media/memory-video-01.mp4",
      date: "A moment we caught on camera",
      caption: "One we still love watching",
      memory:
        "Some memories are special enough to replay. This is one of ours — an edit we both still love.",
    },
    {
      id: "memory-08",
      image: "/media/memory08.png",
      date: "Recently",
      caption: "Still here, still us",
      memory:
        "We don't take as many photos anymore. We just live them. This is one of the ones we caught.",
    },
  ] as MemoryPhoto[],

  // ---------------------------------------------------------------------
  // SECTION 5 — THINGS I LOVE ABOUT YOU
  // ---------------------------------------------------------------------
  loveSection: {
    title: "Things I love about you",
    subtitle: "Tap a card. There is more underneath each one.",
  },
  thingsILove: [
    {
      title: "Your smile",
      shortText: "It still does something to me.",
      fullMessage:
        "There are probably a thousand things I could say about you, but somehow your smile still manages to be one of the first things that comes to mind.",
    },
    {
      title: "Your little habits",
      shortText: "The small things that are so completely you.",
      fullMessage:
        "The way you talk to yourself when you think no one is listening. The way you rearrange things \"for no reason.\" I notice all of it, and I never want you to stop.",
    },
    {
      title: "The way you talk",
      shortText: "Even about nothing, I want to listen.",
      fullMessage:
        "You could tell me about your entire day in perfect, unnecessary detail, and I would still rather listen to that than almost anything else.",
    },
    {
      title: "Your playful side",
      shortText: "You make everything a little less serious.",
      fullMessage:
        "You have this way of turning ordinary moments into something ridiculous and fun, and I think that's one of the most underrated things about you.",
    },
    {
      title: "Your patience",
      shortText: "With me, especially.",
      fullMessage:
        "I know I'm not always easy. Thank you for staying patient with me on the days I didn't deserve it.",
    },
    {
      title: "How you make ordinary moments special",
      shortText: "Nothing feels boring when you're there.",
      fullMessage:
        "Bunking college just to sit beside you in the bus, eating snacks at lulu Market, and getting tired together at Town Hall - ordinary moments that became some of my most romantic memories, simply because they were with you.",
    },
    {
      title: "The person you're becoming",
      shortText: "I'm proud of you, quietly and loudly.",
      fullMessage:
        "Watching you grow into who you're becoming has been one of the most beautiful things I've had the privilege of witnessing up close.",
    },
    {
      title: "The way you make me laugh",
      shortText: "Even when I don't want to.",
      fullMessage:
        "You have this specific talent for making me laugh at the worst possible times, and somehow that's exactly what I need.",
    },
  ] as LoveCard[],

  // ---------------------------------------------------------------------
  // SECTION 6 — OPEN WHEN... ENVELOPES
  // ---------------------------------------------------------------------
  envelopesSection: {
    title: "Open when...",
    subtitle: "A few little letters, just for certain moments.",
  },
  openWhen: [
    {
      title: "Open when you're missing me",
      message:
        "If you're reading this because you miss me, I promise I'm probably missing you right back at this exact second. Distance never made this smaller — if anything, it made it louder.",
    },
    {
      title: "Open when you're having a bad day",
      message:
        "Bad days don't undo good years. Whatever today feels like, it doesn't get to decide how much you're loved. That part stays constant.",
    },
    {
      title: "Open when you need a smile",
      message:
        "Remember the time we couldn't stop laughing over something that genuinely wasn't that funny? Yeah. That's your smile assignment for today.",
    },
    {
      title: "Open when you feel like everything is too much",
      message:
        "You don't have to carry all of it perfectly. You're allowed to put some of it down. I'll help you hold the rest.",
    },
    {
      title: "Open when you want to remember us",
      message:
        "We started with a question and a nervous yes, and somewhere along the way it turned into a whole life together. That's us. That's always going to be us.",
    },
    {
      title: "Open when you're angry with me",
      message:
        "I'm sorry, genuinely. Whatever I did, I want to fix it. You matter more to me than being right about anything ever will.",
    },
    {
      title: "Open when you want to know what you mean to me",
      message:
        "You're the person I want to tell things to first. The one I plan a future around without even thinking about it. That's what you mean to me.",
    },
  ] as OpenWhenEnvelope[],

  // ---------------------------------------------------------------------
  // SECTION 7 — MEMORY CONSTELLATION
  // ---------------------------------------------------------------------
  constellationSection: {
    title: "A sky full of us",
    subtitle: "Click on a star.",
  },
  constellationMessages: [
    "Remember that day when we couldn't stop laughing?",
    "One of my favorite memories is the first trip we took together.",
    "You probably don't remember this, but I do.",
    "This star is for the night we stayed up talking about nothing important.",
    "This one is for the first time you made me feel completely at home.",
    "A wish I made about you, quietly, more than once.",
    "This star is for the version of you that no one else gets to see.",
    "I remember thinking, even then, that I wanted this to last.",
    "This one is for every time you showed up for me without being asked.",
    "A memory I still smile about randomly, out of nowhere.",
    "This star is for the way you said my name that one time.",
    "This one's for the small apology that meant more than it should have.",
    "A reminder of how far we've come since that first question.",
    "This star is just for you. No memory attached. Just you.",
    "This one is for every year I get to keep doing this with you.",
  ],

  // ---------------------------------------------------------------------
  // HIDDEN SECRETS / EASTER EGGS
  // ---------------------------------------------------------------------
  easterEggs: {
    cornerStar: "You found one of my secrets.",
    initials: "Okay... you're getting curious now.",
    lateSection:
      "You weren't supposed to find this yet. But since you're here — hi. I love you.",
    hiddenStar: "There are some memories I could never fit onto this website.",
  },

  // ---------------------------------------------------------------------
  // SECTION 9 — A YEAR OF WISHES
  // ---------------------------------------------------------------------
  wishesSection: {
    title: "For the year ahead",
  },
  wishes: [
    "I hope this year gives you more reasons to smile.",
    "I hope you become even more proud of the person you're becoming.",
    "I hope you achieve the things you've quietly been working toward.",
    "I hope you have more peaceful days than difficult ones.",
    "I hope you never forget how capable you are.",
    "And I hope this year gives you memories worth keeping forever.",
  ],

  // ---------------------------------------------------------------------
  // SECTION 10 — THE FINAL GIFT
  // ---------------------------------------------------------------------
  finalGift: {
    preLine1: "Wait...",
    preLine2: "There's one more thing.",
    giftPrompt: "Open it.",
    revealLine1: "If I could give you one thing today...",
    revealLine2: "I'd give you the ability to see yourself the way I see you.",
  },
  // FINAL_MESSAGE — this should be the longest, most personal message on the site.
  finalMessage: `I don't think you fully understand how much you've changed my life, quietly, over years, one ordinary day at a time.

You were there for the nervous question in 2021 and the answer that made everything after it possible. You've been there for every version of me since — the good days, the hard ones, and all the boring in-between ones that somehow felt good just because you were in them too.

I built this whole little world because I wanted you to see, even just for a few minutes, what I see when I look at you. Not just today, but always.

So happy birthday. Thank you for saying yes. Thank you for staying. I love you more than this website — or any website — could ever properly say.`,

  // ---------------------------------------------------------------------
  // SECTION 11 — THE FINAL SUNRISE
  // ---------------------------------------------------------------------
  finalSunrise: {
    line1: "This year belongs to you.",
    line2: "And this little universe will always have a star with your name on it.",
    finalImage: "/media/final.png",
  },

  // ---------------------------------------------------------------------
  // OPTIONAL MUSIC — drop your own audio file here; control auto-hides if missing
  // ---------------------------------------------------------------------
  music: {
    src: "/media/song.mp3",
  },

  // ---------------------------------------------------------------------
  // NAVIGATION LABELS
  // ---------------------------------------------------------------------
  nav: [
    { id: "opening", label: "Beginning" },
    { id: "story", label: "Us" },
    { id: "gallery", label: "Memories" },
    { id: "wishes", label: "Wishes" },
    { id: "final", label: "Final" },
  ],
}

export type BirthdayContent = typeof birthdayContent
