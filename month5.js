/* ============================================================================
   🪔  THE MEHNDI NIGHT — month five.

   EVERYTHING YOU EDIT IS IN THIS FILE.

   She taps the mehndi cone on the thaal; it lifts off, comes to the card and
   pipes the letter out line by line, the tip following the words as they go.

   The letter is one paragraph per entry. A blank line is left between them
   automatically, so write them as you'd say them.

   MUSIC: `song` is a file in this folder. It starts as soon as the page opens
   -- the tap on the lock counts as the gesture a browser needs. `volume` is 0
   to 1 and runs through a gain node, because iOS ignores an audio element's
   own volume; that gain is the only thing that works on her phone.
   ============================================================================ */
const MONTH5 = {
  hint: "tap the mehndi cone 🤍",
  skip: "show it all",
  cardTitle: "for my zany",

  letter: [
    "HI MY BABY MY PRINCESS MY EVERYTHING.",
    "I CAN'T BELIEVE IT'S BEEN 5 MONTHS. 5 months since I started living. Because life hadn't started before I met you.",
    "Jaan I want to thank you for loving me like you do. For being the best girlfriend I could ever ask for. You make me the happiest always and I'm sooo happy you're mine.",
    "I still think about our time as friends. I had no idea that being besties with you would turn into the best 5 months of my life. You're in everything I see now baby. Every sunset. Every song. Every thought that crosses my mind. You don't only make me smile. But you make my heart. My mind. My soul. All of me smile.",
    "I FINALLY GOT TO SEE YOU THIS MONTH MY LOVE. IRL. I got to see my pretty girl. Not on a screen but right in front of me. It was hard to not faint bruh. I still can't believe I have the prettiest girl ever. You're not just pretty in pictures my love. You're the kind of pretty that's somehow even prettier in real life. The kind of pretty where you don't have to say any words, your eyes say all of them. The kind of pretty where I forget what I was saying when looking at you. Prettier than the prettiest sunsets and the prettiest flowers. You're my favorite view in the universe.",
    "Meri jaan but I won't lie. This month wasn't easy. Some days we felt soo far. Some days I missed you so much I didn't know what to do with myself. But I realized that even on days where we barely talked, my heart still only wanted you. My heart still yearned for you. My heart still belonged to you. And it always will.",
    "Because Zany. I love you on every kind of day. I love you when you're tired. When you're sad. The days you feel off and don't even know why. Baby you don't have to be okay for me to love you. You don't have to be smiling or yapping or happy all the time. You can always be you 🫶. The moon doesn't stop being beautiful when it's hidden behind the clouds, and neither do you. Every version of you is mine. And I love every single one ❤️",
    "My princess one day it will be us 24/7 being together. Cuddling hugging and kissing all the time. I really can't wait. I can't wait to marry you Zany. I can't wait to see you walk in as the prettiest bride. I can't wait until home is somewhere we both live. I can't wait to do all the things we said we would do together. To spend the rest of my life with my wifey ❤️❤️",
    "Zany you make me wanna be better. Like in every single way. A better person, a better boyfriend, a better everything. You believe in me even on the days I don't believe in myself. You make me the best version of myself my love. I'm the happiest with you. Before you I was just getting through the days. Now I look forward to every single one. And it's all because of you. I'm not the same guy I was 5 months ago. You didn't change me jaanu. You just brought out the best version of me that was always waiting for someone like you.",
    "BABY IT'S ALMOST JANUARY. JUST A LITTLE BIT MORE UNTIL I SEE YOU. So close to holding your hand. So close to hugging you soooooo tight and not letting go. Hands on your waist 😛. So close to seeing your cutie face and your cutie smile where your eyes squint. So close to seeing my zanyyyyyyyy. I HAVE SO MUCH FUN WITH YOU I'M SOSOSOSOSO EXCITEDDDDD.",
    "Thank you for being my home jaanu. Thank you for taking care of my heart and making me feel so loved. It's yours to keep for eternity 🫶",
    "Happy 5 months my baby. I love you more than I could ever say. More than words could ever express. I love you forever my zany ❤️❤️❤️❤️❤️❤️❤️❤️❤️",
  ],

  signoff: "Yours for eternity,\nHissy 🫶",

  /* ---------- The two prints taped up beside the letter, one on each
     side. On a phone there is no room in the margins, so they drop to the
     bottom of the letter instead. ---------- */
  sidePhotos: [
    { src: "m5-us.jpg", alt: "Zany at a mehndi night", caption: "my pretty girl" },
    { src: "m5-us2.jpg", alt: "Zany at a wedding, in lilac", caption: "my princess" },
  ],

  /* ---------- The photo inside the letter itself, at the end. ---------- */
  photo: {
    src: "m5-smile.jpg",
    alt: "Zany smiling",
    caption: "my favorite pic of my smiley jaanu",
  },

  /* ---------- The way out, under the photo. ---------- */
  close: "← back to the months",

  /* ---------- Music. Leave `song` as "" for a quiet page.
     `volume` is 0 to 1, and it is a real level on her phone too: the track
     is routed through a gain node because iOS ignores a plain volume.
     Ishq Wala Love is a loud master, so it sits well under the others. --- */
  song: "song5.m4a",
  volume: 0.08,
};
