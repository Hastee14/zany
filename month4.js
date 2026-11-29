/* ============================================================================
   ☕  THE ICED COFFEE — month four.

   EVERYTHING YOU EDIT IS IN THIS FILE.

   She builds the drink a step at a time, in order, and each thing she adds
   hands her one quarter of the letter. When the drink is done, so is it.

   Keep it to four steps -- the glass is drawn to take exactly these.

   PHOTOS point at pictures already in this folder so you can see it working.
   Drop your own in and change the `photo` lines. A photo that isn't there
   yet shows a label saying which file is missing, so nothing breaks quietly.
   Leave `photo` as "" for a part with no picture.

   MUSIC: put your mp3 at audio/month4.mp3 (or change `song` below). It starts
   when she taps the first ingredient, because browsers won't play it sooner.
   Until the file exists the page is simply quiet. `volume` is 0 to 1 and runs
   through a gain node, so it works on her phone as well as a laptop.
   ============================================================================ */
const MONTH4 = {
  glassLabel: "Zany's order",

  steps: [
    {
      icon: "🧊",
      name: "ice",
      title: "REPLACE ME",
      letter: "REPLACE ME — the first quarter of the letter.",
      photo: "petal1.jpg",
    },
    {
      icon: "☕",
      name: "espresso",
      title: "REPLACE ME",
      letter: "REPLACE ME — the second quarter.",
      photo: "petal3.jpg",
    },
    {
      icon: "🥛",
      name: "milk",
      title: "REPLACE ME",
      letter: "REPLACE ME — the third quarter.",
      photo: "petal2.jpg",
    },
    {
      icon: "🥤",
      name: "straw",
      title: "REPLACE ME",
      letter: "REPLACE ME — the last quarter.",
      photo: "petal4.jpg",
    },
  ],

  finale: {
    sleeve: "Happy 4 Months, baby 🫶",
    /* Your spec ran out mid-sentence at `finale: { message:` -- this is the
       line that sits above the whole letter once the drink is done. */
    message: "REPLACE ME",
    photo: "us2.jpg",
    closing: "Can't wait to make you one for real every morning 🫶",
  },

  song: "audio/month4.mp3",
  volume: 0.1,
};
