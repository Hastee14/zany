/* ============================================================================
   ☕  THE ICED COFFEE — month four.

   EVERYTHING YOU EDIT IS IN THIS FILE.

   She builds the drink a step at a time, in order, and each thing she adds
   hands her one quarter of the letter. When the drink is done, so is it.

   Keep it to four steps -- the glass is drawn to take exactly these.

   PHOTOS point at pictures already in this folder. Drop your own in and
   change the `photo` lines; one that isn't there yet shows a label saying
   which file is missing. Leave `photo` as "" for a part with no picture.

   MUSIC: put your mp3 at audio/month4.mp3. It starts when she taps the
   first ingredient, because browsers won't play it sooner. Until the file
   exists the page is simply quiet. `volume` is 0 to 1 and runs through a
   gain node, so it works on her phone as well as a laptop.
   ============================================================================ */
const MONTH4 = {
  glassLabel: "Zany's order",
  startHint: "tap the ice to start",

  steps: [
    {
      icon: "🧊",
      name: "ice",
      title: "the ice",
      letter: "Baby you are literally my ice cubes 😭 Whenever I'm stressed or overthinking or everything feels like too much, you just cool me down. One “hissy” from you and I'm okay again. Like how do you even do that?? You're my calm, jaanu. Always.",
      photo: "petal1.jpg",
    },
    {
      icon: "☕",
      name: "espresso",
      title: "the espresso",
      letter: "You are literally a shot of espresso. Like no, 3 shots 😭 You give me SO much energy. Whenever I feel like I can't do it, you're the one hyping me up and reminding me I can. You believe in me more than I believe in myself baby. I'm literally running on you 🫶",
      photo: "petal3.jpg",
    },
    {
      icon: "🥛",
      name: "milk",
      title: "the milk",
      letter: "And you make everything sooo much softer. Even my worst days get sweet when you're in them. Your yap, your laugh, your HEHEHEHE, your billion reels a day. Life before you was just plain black coffee bruh. Now it's literally my favourite drink ❤️",
      photo: "petal2.jpg",
    },
    {
      icon: "🥤",
      name: "straw",
      title: "the straw",
      letter: "And you know what? A coffee isn't finished without a straw. And I'm not finished without you 😭 You're the part that makes everything complete. I CAN'T WAIT FOR JANUARY. To finally see you and hug you and hold your hand. And one day I'll be making you this every morning. YAYAYAY 🫶",
      photo: "petal4.jpg",
    },
  ],

  finale: {
    sleeve: "Happy 4 months, baby 🫶",
  },

  /* ---------- The whole letter, behind the envelope ---------- */
  letter: {
    button: "open your letter 💌",
    envelope: "for my zany",
    heading: "Baby,",
    body: [
      "4 months. I keep saying it out loud because it still doesn't feel real. 4 months of you being mine. 4 months of the best thing that's ever happened to me.",
      "If someone told me a year ago that I'd fall this hard for someone, that I'd have someone who knows me better than I know myself, someone who makes even the worst days feel okay, I wouldn't have believed them. And then there was you.",
      "These last 4 months haven't always been easy. We started long distance almost straight away. I moved to a new country, you've had hard days at home, and we've both had days where everything felt like too much. But through all of it, you were there. And I was there for you. And somehow, even with thousands of kilometres between us, I've never felt closer to anyone in my whole life.",
      "You're my best friend first. You're the person I want to tell everything to. The good things, the stupid things, the things I can't tell anyone else. You're the person who makes me laugh when I don't even want to. You're the person I think about first when I wake up and last before I sleep. And honestly most of the time in between too 😭",
      "I love how you love. You love so hard, baby. With your whole heart. You love your family, your friends, everyone around you, and somehow you still have so much love left for me. I don't know what I did to deserve that, but I'm going to spend every day trying to.",
      "I love the little things too. Your squinty smile. Your voice when you're sleepy. Your random facts. The way you say “hissy” like it's the most normal word in the world. The way you put meaning into everything, every flower, every color, every little detail. You make life feel like it means more.",
      "And now January is so close. I'm going to see you. I'm going to finally hug you, after all this time. I've imagined it so many times I think my heart is going to explode when it actually happens. And it's only the beginning. One day there'll be no airports, no goodbyes, no time zones. Just us. Dancing in our room. Iced coffee every morning. Forever.",
      "Thank you for choosing me, every single day. Thank you for loving me the way you do. Thank you for being exactly who you are.",
      "Happy 4 months, baby. Here's to every month after this one, and to forever.",
      "I love you more than words could ever say.",
    ],
    signoff: "Always yours,\nHissy",
    photo: "us2.jpg",
    closing: "Can't wait to make you one for real every morning 🫶",
  },

  /* ---------- How to make her ---------- */
  recipe: {
    title: "Recipe: Zany",
    items: [
      "1 cup of the biggest heart in the world",
      "2 spoons of yap (heaped)",
      "a pinch of HEHEHEHE",
      "endless squinty smiles",
      "a splash of chaos",
      "stir with love, serve with forehead kisses",
    ],
    makes: "Makes: 1 love of my life",
  },

  /* ---------- January. She ticks these off; they stay ticked. ---------- */
  todo: {
    title: "When I see you in January",
    items: [
      "hold your hand and not let go",
      "our first hug ever",
      "hold your face and tell you how much I love you",
      "look at your eyes in person",
      "go on a random sidequest",
      "get you an iced coffee",
      "make a billion TikToks",
      "take a billion pictures of you",
    ],
  },

  /* ---------- The receipt ---------- */
  receipt: {
    shop: "HISSY'S COFFEE",
    subtitle: "one iced latte, made with love",
    order: "ORDER #004",
    items: [
      { name: "Ice, extra", price: "0.00" },
      { name: "Double espresso", price: "0.00" },
      { name: "Oat milk", price: "0.00" },
      { name: "Straw, with heart", price: "0.00" },
      { name: "4 months of us", price: "priceless" },
    ],
    total: "0.00",
    footer: "no charge, ever ❀\nserved by your Hissy",
  },

  song: "audio/month4.mp3",
  volume: 0.1,
};
