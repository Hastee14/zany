/* ============================================================================
   The iced coffee: she builds the drink a step at a time, and each thing she
   adds hands over a quarter of the letter. Content lives in month4.js.
   ============================================================================ */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const make = (tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  // Interior of the glass runs y=3 at the rim to y=266 at the floor. The
  // liquid group is drawn with its surface at y=0 and slid down, so the level
  // is just a translate: empty sits below the floor, espresso at 60% full,
  // milk at 85%.
  const LVL_EMPTY = 272;
  const LVL_COFFEE = 108;
  const LVL_MILK = 44;

  const GLASS_D =
    "M-66,0 L-55,236 C-54,262 -38,272 0,272 C38,272 54,262 55,236 L66,0 Z";
  // Leans against the inside of the right rim and bends near the top, the
  // way a bendy straw does, instead of standing up in the middle.
  const STRAW_D = "M-16,242 L34,4 C36,-10 38,-26 42,-36 C46,-48 54,-58 62,-62";
  const INSIDE_D =
    "M-61,3 L-50,235 C-49,257 -35,266 0,266 C35,266 49,257 50,235 L61,3 Z";
  // one wavelength wide enough to slide without showing its ends
  const WAVE_D =
    "M-200,0 C-170,-7 -140,7 -110,0 C-80,-7 -50,7 -20,0 C10,-7 40,7 70,0 " +
    "C100,-7 130,7 160,0 C190,-7 220,7 250,0 L250,420 L-200,420 Z";

  /* ---------------------------------------------------------------- glass */
  function buildGlass(label) {
    const svg = make("svg", {
      viewBox: "-135 -120 270 440",
      class: "m4-svg",
      role: "img",
      "aria-label": "A tall glass of iced coffee",
    });

    const defs = make("defs");
    const grad = (id, stops, vertical) => {
      const g = make("linearGradient", {
        id: id, x1: "0", y1: "0", x2: vertical ? "0" : "1", y2: vertical ? "1" : "0",
      });
      stops.forEach(([o, c]) => g.appendChild(make("stop", { offset: o, "stop-color": c })));
      defs.appendChild(g);
    };

    const clip = make("clipPath", { id: "m4Inside" });
    clip.appendChild(make("path", { d: INSIDE_D }));
    defs.appendChild(clip);

    const above = make("clipPath", { id: "m4AboveRim" });
    above.appendChild(make("rect", { x: -200, y: -200, width: 400, height: 206 }));
    defs.appendChild(above);

    grad("m4Coffee", [["0%", "#5a2d18"], ["40%", "#40200f"], ["100%", "#2c1409"]], true);
    grad("m4Latte", [
      ["0%", "#e8cda8"], ["16%", "#d6ae82"], ["48%", "#9c6a3d"], ["100%", "#3a1c0c"],
    ], true);
    grad("m4Glass", [
      ["0%", "rgba(255,255,255,.42)"], ["14%", "rgba(255,255,255,.08)"],
      ["55%", "rgba(255,255,255,.04)"], ["86%", "rgba(255,255,255,.08)"],
      ["100%", "rgba(255,255,255,.38)"],
    ], false);

    const sh = make("radialGradient", { id: "m4Shadow" });
    [["0%", "rgba(20,2,10,.5)"], ["70%", "rgba(20,2,10,.18)"], ["100%", "rgba(20,2,10,0)"]]
      .forEach(([o, c]) => sh.appendChild(make("stop", { offset: o, "stop-color": c })));
    defs.appendChild(sh);

    // diagonal stripes, used as a STROKE so they wrap around the straw
    const stripe = make("pattern", {
      id: "m4Stripe", width: 15, height: 15,
      patternUnits: "userSpaceOnUse", patternTransform: "rotate(38)",
    });
    stripe.appendChild(make("rect", { width: 7, height: 15, fill: "#fff1f5" }));
    defs.appendChild(stripe);

    // the part of the straw under the coffee is softened, as if seen through it
    const blur = make("filter", { id: "m4Submerged" });
    blur.appendChild(make("feGaussianBlur", { stdDeviation: "1.1" }));
    defs.appendChild(blur);

    svg.appendChild(defs);
    const g = make("g", { class: "m4-glass" });

    g.appendChild(make("ellipse", { cx: 0, cy: 284, rx: 76, ry: 14, fill: "url(#m4Shadow)" }));

    /* ---- the pourers, above the rim ---- */
    const cup = make("g", { class: "m4-pourer m4-cup" });
    cup.appendChild(make("path", {
      d: "M-26,-6 L26,-6 L21,22 A10,10 0 0 1 11,30 L-11,30 A10,10 0 0 1 -21,22 Z",
      fill: "#fdeef1", stroke: "#e892a6", "stroke-width": 3,
    }));
    cup.appendChild(make("path", {
      d: "M26,2 A12,12 0 0 1 26,20", fill: "none", stroke: "#e892a6", "stroke-width": 3,
    }));
    cup.appendChild(make("ellipse", { cx: 0, cy: -6, rx: 26, ry: 6, fill: "#3b1c0c" }));
    cup.setAttribute("transform", "translate(-54,-78)");
    g.appendChild(cup);

    const jug = make("g", { class: "m4-pourer m4-jug" });
    jug.appendChild(make("path", {
      d: "M-22,-8 L18,-8 L26,2 L14,30 A8,8 0 0 1 6,36 L-14,36 A8,8 0 0 1 -22,28 Z",
      fill: "#fdeef1", stroke: "#e892a6", "stroke-width": 3,
    }));
    jug.appendChild(make("path", {
      d: "M-22,2 A11,11 0 0 0 -22,22", fill: "none", stroke: "#e892a6", "stroke-width": 3,
    }));
    jug.appendChild(make("ellipse", { cx: -2, cy: -8, rx: 20, ry: 5, fill: "#fffdf9" }));
    jug.setAttribute("transform", "translate(-54,-78)");
    g.appendChild(jug);

    // the streams they pour
    const stream = make("g", { class: "m4-stream" });
    stream.appendChild(make("path", {
      d: "M-30,-48 C-22,-16 -14,-8 -10,14", class: "m4-stream-coffee",
      stroke: "#3b1c0c", "stroke-width": 7, "stroke-linecap": "round", fill: "none",
    }));
    stream.appendChild(make("path", {
      d: "M-30,-48 C-22,-16 -14,-8 -10,14", class: "m4-stream-milk",
      stroke: "#fffaf2", "stroke-width": 7, "stroke-linecap": "round", fill: "none",
    }));
    g.appendChild(stream);

    /* ---- what's in the glass ---- */
    const inside = make("g", { "clip-path": "url(#m4Inside)" });

    // the liquid: a wavy surface with the body hanging beneath it
    const liquid = make("g", { class: "m4-liquid" });
    const coffee = make("g", { class: "m4-fill m4-fill-coffee" });
    coffee.appendChild(make("path", { d: WAVE_D, fill: "url(#m4Coffee)", class: "m4-wave" }));
    liquid.appendChild(coffee);
    const latte = make("g", { class: "m4-fill m4-fill-latte" });
    latte.appendChild(make("path", { d: WAVE_D, fill: "url(#m4Latte)", class: "m4-wave m4-wave-2" }));
    // foam: a soft bright line riding the surface rather than a flat cut
    latte.appendChild(make("path", {
      d: WAVE_D, fill: "none", stroke: "#fff4e4", "stroke-width": 7,
      opacity: 0.6, class: "m4-wave m4-wave-2 m4-foam",
    }));
    liquid.appendChild(latte);

    // a swirl of milk still turning through the middle
    const mid = make("g", { class: "m4-midswirl" });
    mid.appendChild(make("path", {
      d: "M-68,74 C-40,56 -14,92 12,70 C38,48 58,84 70,64 L70,104 C56,122 36,92 10,112 C-16,132 -42,98 -68,116 Z",
      fill: "#f3ddc0", opacity: 0.34,
    }));
    liquid.appendChild(mid);
    inside.appendChild(liquid);

    // milk blooming down through it
    const bloom = make("g", { class: "m4-bloom" });
    [
      [-18, 24, 1.0, 0], [16, 40, 0.8, 0.35], [-4, 64, 1.15, 0.7],
      [26, 86, 0.72, 1.05], [-28, 100, 0.9, 1.4],
    ].forEach(([x, y, sc, d]) => {
      const b = make("g", { class: "m4-cloud", transform: "translate(" + x + "," + y + ")" });
      b.style.animationDelay = d + "s";
      b.appendChild(make("path", {
        d: "M-30,0 C-30,-16 -12,-24 0,-16 C12,-26 32,-18 30,0 C32,16 10,22 0,14 C-12,22 -32,16 -30,0 Z",
        fill: "#fff3e2", transform: "scale(" + sc + ")",
      }));
      bloom.appendChild(b);
    });
    inside.appendChild(bloom);

    // the straw's submerged length: inside the glass, behind the ice, and
    // softened as though seen through the coffee
    const strawIn = make("g", { class: "m4-straw m4-straw-in", filter: "url(#m4Submerged)" });
    strawIn.appendChild(make("path", {
      d: STRAW_D, stroke: "#c96f8d", "stroke-width": 23,
      "stroke-linecap": "round", fill: "none", opacity: 0.62,
    }));
    strawIn.appendChild(make("path", {
      d: STRAW_D, stroke: "url(#m4Stripe)", "stroke-width": 23,
      "stroke-linecap": "round", fill: "none", opacity: 0.3,
    }));
    inside.appendChild(strawIn);

    // ice, resting on the floor then floating
    const iceG = make("g", { class: "m4-ice" });
    [
      [-24, 150, -13, 1.0], [20, 162, 12, 0.92], [-4, 206, 8, 1.06],
      [30, 222, -10, 0.84], [-30, 244, 15, 0.94], [8, 256, -7, 0.88],
    ].forEach(([x, y, rot, sc], i) => {
      const cube = make("g", { class: "m4-cube" });
      cube.style.animationDelay = (i * 0.13) + "s";
      const inner = make("g", {
        transform: "translate(" + x + "," + y + ") rotate(" + rot + ") scale(" + sc + ")",
      });
      inner.appendChild(make("rect", {
        x: -18, y: -18, width: 36, height: 36, rx: 9,
        fill: "rgba(255,255,255,.52)", stroke: "rgba(255,255,255,.88)", "stroke-width": 1.8,
      }));
      inner.appendChild(make("rect", {
        x: -12, y: -12, width: 14, height: 5, rx: 2.5, fill: "rgba(255,255,255,.95)",
      }));
      inner.appendChild(make("rect", {
        x: -12, y: -3, width: 7, height: 5, rx: 2.5, fill: "rgba(255,255,255,.68)",
      }));
      cube.appendChild(inner);
      iceG.appendChild(cube);
    });
    inside.appendChild(iceG);

    // the ring the straw makes going in
    const ripple = make("g", { class: "m4-ripple" });
    [0, 0.22].forEach((d, i) => {
      const r = make("ellipse", { cx: 2, cy: 50, rx: 10, ry: 3.4, fill: "none",
        stroke: "rgba(255,255,255,.85)", "stroke-width": 2, class: "m4-ring" });
      r.style.animationDelay = d + "s";
      ripple.appendChild(r);
    });
    inside.appendChild(ripple);

    g.appendChild(inside);

    /* ---- the glass itself ---- */
    g.appendChild(make("path", {
      d: GLASS_D, fill: "url(#m4Glass)",
      stroke: "rgba(255,255,255,.72)", "stroke-width": 3.4, "stroke-linejoin": "round",
    }));
    g.appendChild(make("ellipse", {
      cx: 0, cy: 0, rx: 66, ry: 11,
      fill: "rgba(255,255,255,.18)", stroke: "rgba(255,255,255,.8)", "stroke-width": 3.4,
    }));
    g.appendChild(make("path", {
      d: "M-47,22 L-40,206", stroke: "rgba(255,255,255,.5)", "stroke-width": 9,
      "stroke-linecap": "round", fill: "none",
    }));

    // droplets that slide down the outside at the end
    const dew = make("g", { class: "m4-dew" });
    [[-38, 60], [34, 84], [-46, 130], [42, 150], [-20, 104], [26, 42]]
      .forEach(([x, y], i) => {
        const d = make("ellipse", { cx: x, cy: y, rx: 3.2, ry: 4.4,
          fill: "rgba(255,255,255,.7)", class: "m4-bead" });
        d.style.animationDelay = (i * 1.3) + "s";
        dew.appendChild(d);
      });
    g.appendChild(dew);

    /* ---- the straw above the drink, in front of the glass ---- */
    const strawUp = make("g", { class: "m4-straw m4-straw-up" });
    strawUp.appendChild(make("path", {
      d: STRAW_D, stroke: "#e07f9f", "stroke-width": 23,
      "stroke-linecap": "round", fill: "none",
    }));
    strawUp.appendChild(make("path", {
      d: STRAW_D, stroke: "url(#m4Stripe)", "stroke-width": 23,
      "stroke-linecap": "round", fill: "none", opacity: 0.9,
    }));
    // the concertina at the bend
    strawUp.appendChild(make("path", {
      d: "M38,-34 L50,-44 M41,-27 L53,-37 M44,-20 L56,-30",
      stroke: "#c25c7e", "stroke-width": 2.6, "stroke-linecap": "round", fill: "none",
      opacity: 0.75,
    }));
    // only what is above the rim shows here
    strawUp.setAttribute("clip-path", "url(#m4AboveRim)");
    g.appendChild(strawUp);

    // The heart rides on the bent tip. Its position lives on an outer group
    // with no class on it: the slide animation sets `transform`, which would
    // otherwise replace the positioning and leave the heart floating off on
    // its own -- which is exactly what it did before.
    const tipAt = make("g", { transform: "translate(62,-62)" });
    const tipAnim = make("g", { class: "m4-straw m4-straw-tip" });
    tipAnim.appendChild(make("path", {
      d: "M0,-6 C-8,-16 -20,-14 -20,-4 C-20,6 -8,11 0,18 C8,11 20,6 20,-4 C20,-14 8,-16 0,-6 Z",
      fill: "#d4486a", class: "m4-straw-heart", transform: "scale(.46)",
    }));
    tipAt.appendChild(tipAnim);
    g.appendChild(tipAt);

    /* ---- the tag, hanging from the rim ---- */
    const tag = make("g", { class: "m4-tag" });
    tag.appendChild(make("path", {
      d: "M48,2 C58,10 60,20 58,28", stroke: "#e892a6", "stroke-width": 2.2, fill: "none",
    }));
    const card = make("g", { transform: "rotate(6 92 46)" });
    card.appendChild(make("path", {
      d: "M58,30 L128,30 L128,62 L58,62 Z", fill: "#fdeef1",
      stroke: "#e892a6", "stroke-width": 2,
    }));
    card.appendChild(make("circle", { cx: 64, cy: 36, r: 2.4, fill: "#e892a6" }));
    const tx = make("text", {
      x: 94, y: 51, "text-anchor": "middle", "font-size": 13, fill: "#8a3250",
    });
    tx.textContent = label || "";
    card.appendChild(tx);
    tag.appendChild(card);
    g.appendChild(tag);

    svg.appendChild(g);
    return svg;
  }

  /* ---------------------------------------------------------------- icons */
  const ICONS = {
    ice: '<rect x="3.5" y="8" width="11" height="11" rx="3" fill="#f3dde3" stroke="#c9718d" stroke-width="1.4"/>' +
         '<rect x="6" y="10.5" width="4" height="1.8" rx=".9" fill="#fff"/>' +
         '<rect x="11" y="3.5" width="9.5" height="9.5" rx="2.6" fill="#fdeef1" stroke="#c9718d" stroke-width="1.4"/>' +
         '<rect x="13.2" y="5.6" width="3.2" height="1.6" rx=".8" fill="#fff"/>',
    espresso: '<path d="M4 9.5h11v4.8a4.8 4.8 0 0 1-4.8 4.8H8.8A4.8 4.8 0 0 1 4 14.3z" fill="#8a3250"/>' +
              '<path d="M5 10.6h9v2.2H5z" fill="#e892a6" opacity=".45"/>' +
              '<path d="M15 11h2a2.4 2.4 0 0 1 0 4.8h-2" fill="none" stroke="#8a3250" stroke-width="1.6"/>' +
              '<path d="M3 20.4h13.5" stroke="#8a3250" stroke-width="1.8" stroke-linecap="round"/>' +
              '<path d="M7.6 6.6c0-1 1-1.4 1-2.4M11 6.6c0-1 1-1.4 1-2.4" stroke="#c9718d" stroke-width="1.4" stroke-linecap="round" fill="none"/>',
    milk: '<path d="M8.6 2.6h3v2.1l2.5 3.1V20a1.6 1.6 0 0 1-1.6 1.6H7.7A1.6 1.6 0 0 1 6.1 20V7.8z" fill="#fdeef1" stroke="#c9718d" stroke-width="1.4"/>' +
          '<path d="M6.2 12.6h7.9V20a1 1 0 0 1-1 1H7.2a1 1 0 0 1-1-1z" fill="#f6dbe2"/>' +
          '<rect x="8.3" y="1.4" width="3.6" height="2" rx=".8" fill="#e892a6"/>',
    straw: '<path d="M6 7.4h12l-1.3 12.4a2 2 0 0 1-2 1.8H9.3a2 2 0 0 1-2-1.8z" fill="#fdeef1" stroke="#c9718d" stroke-width="1.3"/>' +
           '<path d="M6.7 12.4h10.6l-.8 7.4a2 2 0 0 1-2 1.8H9.5a2 2 0 0 1-2-1.8z" fill="#8a3250" opacity=".7"/>' +
           '<path d="M14.6 2.8L11.2 11" stroke="#e07f9f" stroke-width="2.4" stroke-linecap="round"/>' +
           '<path d="M14.6 2.4c-.7-1-2-.8-2 .3 0 1 1.2 1.6 2 2.3.8-.7 2-1.3 2-2.3 0-1.1-1.3-1.3-2-.3z" fill="#d4486a"/>',
  };

  function stepIcon(name) {
    const svg = make("svg", { viewBox: "0 0 24 24", class: "m4-step-icon", "aria-hidden": "true" });
    svg.innerHTML = ICONS[name] || "";
    return svg;
  }

  /* ----------------------------------------------------------------- page */
  function init() {
    const scene = document.getElementById("scene-coffee");
    if (!scene || typeof MONTH4 === "undefined") return;
    if (scene.dataset.ready === "1") return;
    scene.dataset.ready = "1";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $ = (id) => document.getElementById(id);

    const stage = $("m4-stage");
    const stepsEl = $("m4-steps");
    const hintEl = $("m4-hint");
    const crownEl = $("m4-crown");
    const openBtn = $("m4-open");

    const cardEl = $("m4-card");
    const cardCount = $("m4-card-count");
    const cardTitle = $("m4-card-title");
    const cardPhoto = $("m4-card-photo");
    const cardImg = $("m4-card-img");
    const cardMissing = $("m4-card-missing");
    const cardText = $("m4-card-text");
    const cardClose = $("m4-card-close");

    const steps = MONTH4.steps || [];
    const svg = buildGlass(MONTH4.glassLabel);
    stage.insertBefore(svg, stage.firstChild);

    // The level and the ice lift are set here rather than left to the
    // stylesheet: an inline transform always wins, so there is no cascade to
    // lose an argument with, and the CSS transition still does the animating.
    const liquidEl = svg.querySelector(".m4-liquid");
    const iceEl = svg.querySelector(".m4-ice");
    const LEVELS = { start: LVL_EMPTY, espresso: LVL_COFFEE, milk: LVL_MILK };
    const ICE_LIFT = { start: 0, espresso: -54, milk: -96 };

    function setLevel(key) {
      if (liquidEl) liquidEl.style.transform = "translateY(" + LEVELS[key] + "px)";
      if (iceEl) iceEl.style.transform = "translateY(" + ICE_LIFT[key] + "px)";
    }
    setLevel("start");

    let done = 0;
    let busy = false;
    let musicStarted = false;

    hintEl.textContent = MONTH4.startHint || "";

    function wirePhoto(img, missing, src) {
      if (!src) return false;
      img.hidden = false;
      missing.hidden = true;
      img.onerror = () => {
        img.hidden = true;
        missing.hidden = false;
        missing.textContent = "put " + src + "\nin this folder";
      };
      img.src = src;
      return true;
    }

    /* ---- the note after each step ---- */
    function showCard(i) {
      const s = steps[i];
      if (!s) return;
      cardCount.textContent = (i + 1) + "/" + steps.length;
      cardTitle.textContent = s.title || "";
      cardText.textContent = s.letter || "";
      cardPhoto.hidden = !wirePhoto(cardImg, cardMissing, s.photo);
      const r = Math.sin((i + 1) * 12.9898) * 43758.5453;
      cardPhoto.style.setProperty("--tilt", ((r - Math.floor(r)) * 2 - 1) * 3.2 + "deg");
      cardEl.hidden = false;
      requestAnimationFrame(() => cardEl.classList.add("is-open"));
    }

    function hideCard() {
      cardEl.classList.remove("is-open");
      setTimeout(() => {
        cardEl.hidden = true;
        cardImg.removeAttribute("src");
        if (done === steps.length) finish();
      }, reduce ? 0 : 280);
    }

    cardClose.addEventListener("click", hideCard);
    cardEl.addEventListener("click", (e) => { if (e.target === cardEl) hideCard(); });
    document.addEventListener("keydown", (e) => {
      if (!scene.classList.contains("is-active")) return;
      if (e.key !== "Escape") return;
      if (!cardEl.hidden) hideCard();
    });

    function paintSteps() {
      [...stepsEl.children].forEach((btn, i) => {
        btn.dataset.state = i < done ? "done" : i === done ? "next" : "later";
        btn.disabled = i !== done;
      });
      if (done < steps.length) {
        hintEl.textContent = done === 0
          ? (MONTH4.startHint || "")
          : "add the " + (steps[done].name || "next bit");
        hintEl.hidden = false;
      } else {
        hintEl.hidden = true;
      }
    }

    // how long each ingredient takes before its note opens
    const TIMING = { ice: 1500, espresso: 2500, milk: 2300, straw: 1200 };

    function add(i) {
      if (busy || i !== done) return;
      busy = true;

      if (!musicStarted && MONTH4.song && typeof window.startMusic === "function") {
        musicStarted = true;
        window.startMusic(MONTH4.song, 0, MONTH4.volume);
      }

      const name = steps[i].name;
      svg.classList.add("has-" + name);
      if (LEVELS[name] !== undefined) setLevel(name);
      done = i + 1;
      paintSteps();

      setTimeout(() => {
        showCard(i);
        busy = false;
      }, reduce ? 0 : (TIMING[name] || 1200));
    }

    steps.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "m4-step";
      btn.appendChild(stepIcon(s.name));
      const nm = document.createElement("span");
      nm.className = "m4-step-name";
      nm.textContent = s.name || "";
      btn.appendChild(nm);
      btn.setAttribute("aria-label", "Add " + (s.name || "ingredient"));
      btn.addEventListener("click", () => add(i));
      stepsEl.appendChild(btn);
    });

    /* ---- the drink is done ---- */
    function finish() {
      if (scene.dataset.finished === "1") return;
      scene.dataset.finished = "1";
      svg.classList.add("is-finished");
      crownEl.textContent = (MONTH4.finale && MONTH4.finale.sleeve) || "";
      crownEl.hidden = false;
      requestAnimationFrame(() => crownEl.classList.add("is-in"));
      openBtn.textContent = (MONTH4.letter && MONTH4.letter.button) || "open your letter";
      openBtn.hidden = false;
      requestAnimationFrame(() => openBtn.classList.add("is-in"));
      floatHearts();
    }

    function floatHearts() {
      const wrap = $("m4-hearts");
      if (!wrap || wrap.childElementCount) return;
      for (let i = 0; i < 9; i++) {
        const h = document.createElement("span");
        h.className = "m4-heart";
        h.style.left = (6 + Math.random() * 88) + "%";
        h.style.animationDelay = (Math.random() * 7).toFixed(2) + "s";
        h.style.animationDuration = (9 + Math.random() * 7).toFixed(2) + "s";
        h.style.setProperty("--s", (0.55 + Math.random() * 0.8).toFixed(2));
        wrap.appendChild(h);
      }
    }

    /* ---- the letter, behind the envelope ---- */
    const letterEl = $("m4-letter");
    const L = MONTH4.letter || {};

    openBtn.addEventListener("click", () => {
      $("m4-env-text").textContent = L.envelope || "";
      letterEl.hidden = false;
      requestAnimationFrame(() => letterEl.classList.add("is-open"));
      setTimeout(() => letterEl.classList.add("is-unsealed"), reduce ? 0 : 700);
      setTimeout(() => letterEl.classList.add("is-unfolded"), reduce ? 0 : 1500);
    });

    $("m4-letter-close").addEventListener("click", () => {
      letterEl.classList.remove("is-open", "is-unsealed", "is-unfolded");
      setTimeout(() => { letterEl.hidden = true; }, reduce ? 0 : 320);
    });

    $("m4-letter-heading").textContent = L.heading || "";
    const lb = $("m4-letter-body");
    steps.forEach((s) => {
      const p = document.createElement("p");
      p.textContent = s.letter || "";
      lb.appendChild(p);
    });
    (L.body || []).forEach((t) => {
      const p = document.createElement("p");
      p.textContent = t;
      lb.appendChild(p);
    });
    $("m4-letter-sign").textContent = L.signoff || "";
    $("m4-letter-photo").hidden = !wirePhoto($("m4-letter-img"), $("m4-letter-missing"), L.photo);
    $("m4-letter-closing").textContent = L.closing || "";

    /* ---- receipt ---- */
    const R = MONTH4.receipt || {};
    $("m4-receipt-shop").textContent = R.shop || "";
    $("m4-receipt-sub").textContent = R.subtitle || "";
    $("m4-receipt-order").textContent = R.order || "";
    const rows = $("m4-receipt-items");
    (R.items || []).forEach((it) => {
      const li = document.createElement("li");
      const n = document.createElement("span");
      n.textContent = it.name;
      const p = document.createElement("span");
      p.textContent = it.price;
      li.appendChild(n);
      li.appendChild(p);
      rows.appendChild(li);
    });
    $("m4-receipt-total").textContent = R.total || "";
    $("m4-receipt-footer").textContent = R.footer || "";

    /* ---- the recipe card ---- */
    const RC = MONTH4.recipe || {};
    $("m4-recipe-title").textContent = RC.title || "";
    const rl = $("m4-recipe-items");
    (RC.items || []).forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t;
      rl.appendChild(li);
    });
    $("m4-recipe-makes").textContent = RC.makes || "";

    /* ---- January, ticked off and remembered ---- */
    const KEY = "zany-m4-january";
    let ticked = {};
    try {
      ticked = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
    } catch (e) {
      ticked = {}; // private window or storage blocked -- start fresh
    }

    const TD = MONTH4.todo || {};
    $("m4-todo-title").textContent = TD.title || "";
    const tl = $("m4-todo-items");
    (TD.items || []).forEach((t, i) => {
      const li = document.createElement("li");
      const b = document.createElement("button");
      b.type = "button";
      b.className = "m4-tick";
      b.innerHTML = '<span class="m4-tick-box" aria-hidden="true"></span>' +
                    '<span class="m4-tick-text"></span>' +
                    '<span class="m4-tick-pop" aria-hidden="true"></span>';
      b.querySelector(".m4-tick-text").textContent = t;
      b.setAttribute("aria-pressed", ticked[i] ? "true" : "false");
      if (ticked[i]) b.classList.add("is-done");
      b.addEventListener("click", () => {
        const on = !b.classList.contains("is-done");
        b.classList.toggle("is-done", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
        if (on) {
          b.classList.remove("is-popping");
          void b.offsetWidth; // restart the little heart
          b.classList.add("is-popping");
        }
        ticked[i] = on;
        try {
          localStorage.setItem(KEY, JSON.stringify(ticked));
        } catch (e) {
          /* the page still works for this visit */
        }
      });
      li.appendChild(b);
      tl.appendChild(li);
    });

    paintSteps();
  }

  window.initCoffee = init;
})();
