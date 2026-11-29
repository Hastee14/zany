/* ============================================================================
   ☕  THE ICED COFFEE — month four.

   EVERYTHING YOU EDIT IS IN THIS FILE.

   She builds the drink a step at a time, in order, and each thing she adds
   hands her one quarter of the letter. When the drink is done, so is it.

   Keep it to four steps -- the glass is drawn to take exactly these.

   PHOTOS point at pictures already in this folder. Drop your own in and
   change the `photo` lines; one that isn't there yet shows a label saying
   which file is missing. Leave `photo` as "" for a part with no picture.

   MUSIC: Alfaaz, as song4.m4a. It starts as soon as the page opens -- the
   tap on the lock counts as the gesture a browser needs. `volume` is 0 to 1 and
   runs through a gain node -- iOS ignores an audio element's own volume, so
   the gain is the only thing that actually works on her phone. Nudge this
   one number if it isn't right.
   ============================================================================ */
const MONTH4 = {
  glassLabel: "Zany's order",
  startHint: "tap the ice to start",

  steps: [
    {
      icon: "🧊",
      name: "ice",
      title: "the ice",
      letter: "Baby. You are literally like ice cubes. Whenever I'm stressed, and there's a lot on my mind and everything feels like too much, you just cool me down. One \"baby\" from you and it feels like all the problems in the world disappear. You're my comfort jaanu. You're my peace ❤️❤️❤️",
      photo: "m4-1.jpg",
    },
    {
      icon: "☕",
      name: "espresso",
      title: "the espresso",
      letter: "YOU ARE LITERALLY A SHOT OF ESPRESSO. Not just one. But multiple. Baby you recharge me. I want nothing more after a long day than to talk to my Zany. You believe in me more than I believe in myself baby. And I'm so happy I have you with me always 🫶🫶",
      photo: "m4-2.jpg",
    },
    {
      icon: "🥛",
      name: "milk",
      title: "the milk",
      letter: "My love. Even my worst days get better when you're in them. They get sweet. Your yap, your HEHEHEHHEEH, the reels you send me, all the conversations we have make life so much better. Life before you was just like plain black coffee. Now it's my favorite drink ❤️❤️",
      photo: "m4-3.jpg",
    },
    {
      icon: "🥤",
      name: "straw",
      title: "the straw",
      letter: "And you know what. Coffee isn't complete without a straw. And I'm not complete without you baby. You're the missing piece of my puzzle. You have my heart always. I CAN'T WAIT FOR JANUARY. To finally see you and hug you and hold your hand. And one day I'll be making you this every morning ❤️❤️❤️❤️❤️",
      photo: "m4-4.jpg",
    },
  ],

  finale: {
    sleeve: "Happy 4 months, baby 🫶",
  },

  /* ---------- The whole letter, behind the envelope ---------- */
  letter: {
    button: "open your letter 💌",
    envelope: "for my zany",
    heading: "HIII BABYYYYYYY.",
    body: [
      "I WANNA SAY. It's been 4 months. Wow I can't believe it. 4 months of my baby being mine. 4 MONTHS SINCE LIFE GAVE ME MY BIGGEST BLESSING",
      "Baby if I told last year hissy that I would be this in love with someone. He wouldn't believe me. You don't understand how in love with you I am jaanu. You came into my life and everything changed. You're my best friend. My favorite person ever. The first person I wanna tell everything to and the last person I want to talk to before I sleep. You are literally all I could ask for.",
      "Baby these 4 months have been the best. But they haven't been easy. Long distance. Me being away from you 😔. But through it all you were there. And even through all this distance. I've never felt closer to anyone in my whole life. And one day it's going to be over jaanu and I'm going to be kissing you and cuddling with you 24/7.",
      "Zany I'm so lucky to be loved by you. You love sooo hard. With your whole heart. You love everything around you and somehow you still have so much love left for me. I don't know what I did to deserve someone like you. But I'm going to spend every day making you the happiest girl ever. I'm going to love you forever. My heart is yours for eternity. Only yours.",
      "My princess. I don't think I ever knew what love was until I found you. I thought it was something you just fall into. But with you it feels like something I come home to.",
      "I wish I could tell you how much I love you jaanu. If I could gather every star in the sky, every word ever written, every song ever sung. It still wouldn't be enough to tell you how much I love you. And still every day. My heart finds a little more room to love you even more if that was even possible",
      "And jaanu it's almost januaryyyyy. I can't wait to finally hang out with you. To finally see my baby. To finally hold your hand. And hold your face telling you how much I love you. AND I CANT WAIT TO HUG YOU BABY. Hugging my baby's waist. I can't wait to finally be with you. I miss you so much.",
      "And one day there won't be any distance. It will be just us. Cuddling and having fun every day. Going on the most random sidequests all the time. A whole lifetime of ordinary days that feel extraordinary because you are in them, baby.",
      "People spend their whole lives looking for a place that feels like home. But I found mine. In a girl with the cutest smile where she squints her eyes. And a laugh that makes all the problems in the world disappear. My pretty baby no matter how many days pass. Even when the sun doesn't rise and all the stars burn out and disappear. I'll always be here. Loving you. And choosing you every second my love. You are the best decision I've made and I love you forever and ever ❤️",
      "Thank you for loving me baby. Thank you for loving me the way you do.",
      "Happy 4 months meri jaan. I can't wait to love you for the rest of my life and more ❤️❤️❤️❤️",
      "I love you more than words could ever say",
    ],
    signoff: "Yours for eternity,\nHissy 🫶",
    photo: "petal5.jpg",
    closing: "Can't wait to make you one for real every morning 🫶",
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

  song: "song4.m4a",
  volume: 0.2,
};
