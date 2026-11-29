/* ============================================================================
   The iced coffee: draws the glass, lets her build the drink in order, and
   hands over a quarter of the letter each time. Content lives in month4.js.
   ============================================================================ */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const make = (tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  /* ---------------------------------------------------------------- glass */
  // One tall tumbler, drawn so each ingredient is its own group that can be
  // revealed on its own. The interior is a clip path, so nothing an
  // ingredient does can spill outside the glass.
  function buildGlass(label) {
    const svg = make("svg", {
      viewBox: "-110 -40 220 320",
      class: "m4-svg",
      role: "img",
      "aria-label": "A tall glass of iced coffee",
    });

    const defs = make("defs");

    // the inside of the glass, for clipping what goes in it
    const clip = make("clipPath", { id: "m4Inside" });
    clip.appendChild(make("path", {
      d: "M-62,-6 L-52,236 C-51,246 -42,252 0,252 C42,252 51,246 52,236 L62,-6 Z",
    }));
    defs.appendChild(clip);

    const coffee = make("linearGradient", { id: "m4Coffee", x1: "0", y1: "0", x2: "0", y2: "1" });
    [["0%", "#6b3b24"], ["45%", "#4a2516"], ["100%", "#36180d"]]
      .forEach(([o, c]) => coffee.appendChild(make("stop", { offset: o, "stop-color": c })));
    defs.appendChild(coffee);

    const milk = make("linearGradient", { id: "m4Milk", x1: "0", y1: "0", x2: "0", y2: "1" });
    [["0%", "#f6e4cf"], ["100%", "#e2c3a1"]]
      .forEach(([o, c]) => milk.appendChild(make("stop", { offset: o, "stop-color": c })));
    defs.appendChild(milk);

    const glassGrad = make("linearGradient", { id: "m4Glass", x1: "0", y1: "0", x2: "1", y2: "0" });
    [["0%", "rgba(255,255,255,.5)"], ["18%", "rgba(255,255,255,.12)"],
     ["82%", "rgba(255,255,255,.12)"], ["100%", "rgba(255,255,255,.45)"]]
      .forEach(([o, c]) => glassGrad.appendChild(make("stop", { offset: o, "stop-color": c })));
    defs.appendChild(glassGrad);

    svg.appendChild(defs);

    const g = make("g", { class: "m4-glass" });

    // everything poured in, clipped to the inside
    const inside = make("g", { "clip-path": "url(#m4Inside)" });

    // --- espresso: a column that rises from the bottom ---
    const coffeeG = make("g", { class: "m4-coffee" });
    coffeeG.appendChild(make("rect", {
      x: -70, y: 56, width: 140, height: 210, fill: "url(#m4Coffee)",
    }));
    inside.appendChild(coffeeG);

    // --- milk: poured over, then marbling through it ---
    const milkG = make("g", { class: "m4-milk" });
    milkG.appendChild(make("rect", {
      x: -70, y: 150, width: 140, height: 120, fill: "url(#m4Milk)", opacity: 0.92,
    }));
    [
      ["M-70,150 C-40,128 -14,170 14,146 C40,124 60,160 70,142 L70,176 L-70,176 Z", 0.85, 0],
      ["M-70,176 C-44,158 -18,194 10,172 C38,150 58,184 70,168 L70,200 L-70,200 Z", 0.6, 0.25],
      ["M-70,116 C-46,100 -20,132 8,112 C36,92 56,122 70,108 L70,140 L-70,140 Z", 0.42, 0.5],
    ].forEach(([d, op, delay]) => {
      const sw = make("path", { d: d, fill: "#f3ddc4", opacity: op, class: "m4-swirl" });
      sw.style.animationDelay = delay + "s";
      milkG.appendChild(sw);
    });
    inside.appendChild(milkG);

    // --- ice: cubes that drop in one at a time ---
    const iceG = make("g", { class: "m4-ice" });
    [
      [-28, 86, -14, 1.0], [20, 70, 11, 0.88], [-6, 124, 7, 1.06],
      [30, 134, -9, 0.82], [-32, 164, 16, 0.94], [8, 186, -6, 0.9],
    ].forEach(([x, y, rot, sc], i) => {
      const cube = make("g", {
        class: "m4-cube",
        transform: "translate(" + x + "," + y + ") rotate(" + rot + ") scale(" + sc + ")",
      });
      cube.style.animationDelay = (i * 0.11) + "s";
      cube.appendChild(make("rect", {
        x: -17, y: -17, width: 34, height: 34, rx: 7,
        fill: "rgba(255,255,255,.62)", stroke: "rgba(255,255,255,.85)", "stroke-width": 1.6,
      }));
      cube.appendChild(make("rect", {
        x: -11, y: -11, width: 13, height: 13, rx: 3, fill: "rgba(255,255,255,.55)",
      }));
      iceG.appendChild(cube);
    });
    inside.appendChild(iceG);

    g.appendChild(inside);

    // --- the glass itself, over the contents ---
    g.appendChild(make("path", {
      d: "M-62,-6 L-52,236 C-51,246 -42,252 0,252 C42,252 51,246 52,236 L62,-6 Z",
      fill: "url(#m4Glass)", stroke: "rgba(255,255,255,.75)", "stroke-width": 3,
      "stroke-linejoin": "round",
    }));
    g.appendChild(make("ellipse", {
      cx: 0, cy: -6, rx: 62, ry: 11,
      fill: "rgba(255,255,255,.22)", stroke: "rgba(255,255,255,.8)", "stroke-width": 3,
    }));
    g.appendChild(make("path", {
      d: "M-46,16 L-38,214", stroke: "rgba(255,255,255,.5)", "stroke-width": 7,
      "stroke-linecap": "round", fill: "none",
    }));

    // --- the little label stuck on the glass ---
    const tag = make("g", { class: "m4-label" });
    tag.appendChild(make("rect", {
      x: -58, y: 14, width: 84, height: 30, rx: 6,
      fill: "#fdf3e6", stroke: "#c98f63", "stroke-width": 1.6,
    }));
    const tx = make("text", {
      x: -16, y: 34, "text-anchor": "middle", "font-size": 14, fill: "#8a4b2a",
    });
    tx.textContent = label || "";
    tag.appendChild(tx);
    g.appendChild(tag);

    // --- straw, dropped in last ---
    const strawG = make("g", { class: "m4-straw" });
    strawG.appendChild(make("path", {
      d: "M30,-30 L6,214", stroke: "#e58aa6", "stroke-width": 13,
      "stroke-linecap": "round", fill: "none",
    }));
    strawG.appendChild(make("path", {
      d: "M30,-30 L6,214", stroke: "#fff0f4", "stroke-width": 5,
      "stroke-linecap": "round", fill: "none", "stroke-dasharray": "14 16", opacity: 0.8,
    }));
    strawG.appendChild(make("path", {
      d: "M0,-6 C-7,-15 -18,-13 -18,-4 C-18,5 -7,10 0,16 C7,10 18,5 18,-4 C18,-13 7,-15 0,-6 Z",
      fill: "#d4486a", transform: "translate(34,-44) scale(.62)",
      class: "m4-straw-heart",
    }));
    g.appendChild(strawG);

    svg.appendChild(g);
    return svg;
  }

  /* ----------------------------------------------------------------- page */
  function init() {
    const scene = document.getElementById("scene-coffee");
    if (!scene || typeof MONTH4 === "undefined") return;
    if (scene.dataset.ready === "1") return;
    scene.dataset.ready = "1";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stage = document.getElementById("m4-stage");
    const stepsEl = document.getElementById("m4-steps");
    const hintEl = document.getElementById("m4-hint");
    const sleeveEl = document.getElementById("m4-sleeve");
    const finaleEl = document.getElementById("m4-finale");

    const cardEl = document.getElementById("m4-card");
    const cardCount = document.getElementById("m4-card-count");
    const cardTitle = document.getElementById("m4-card-title");
    const cardPhoto = document.getElementById("m4-card-photo");
    const cardImg = document.getElementById("m4-card-img");
    const cardMissing = document.getElementById("m4-card-missing");
    const cardText = document.getElementById("m4-card-text");
    const cardClose = document.getElementById("m4-card-close");

    const steps = MONTH4.steps || [];
    const svg = buildGlass(MONTH4.glassLabel);
    stage.appendChild(svg);

    let done = 0;
    let busy = false;
    let musicStarted = false;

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

    function showCard(i) {
      const s = steps[i];
      if (!s) return;
      cardCount.textContent = (i + 1) + "/" + steps.length;
      cardTitle.textContent = s.title || "";
      cardText.textContent = s.letter || "";
      cardPhoto.hidden = !wirePhoto(cardImg, cardMissing, s.photo);
      // a tilt that stays the same for a given part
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
    cardEl.addEventListener("click", (e) => {
      if (e.target === cardEl) hideCard();
    });
    document.addEventListener("keydown", (e) => {
      if (!scene.classList.contains("is-active")) return;
      if (e.key === "Escape" && !cardEl.hidden) hideCard();
    });

    // The drink is built in order, so only the next thing is live.
    function paintSteps() {
      [...stepsEl.children].forEach((btn, i) => {
        const state = i < done ? "done" : i === done ? "next" : "later";
        btn.dataset.state = state;
        btn.disabled = state !== "next";
      });
      hintEl.textContent = done < steps.length
        ? "add the " + (steps[done].name || "next bit")
        : "";
      hintEl.hidden = done >= steps.length;
    }

    function add(i) {
      if (busy || i !== done) return;
      busy = true;

      // Browsers won't start audio before she touches something, so the
      // first ingredient is the moment to begin.
      if (!musicStarted && MONTH4.song && typeof window.startMusic === "function") {
        musicStarted = true;
        window.startMusic(MONTH4.song, 0, MONTH4.volume);
      }

      svg.classList.add("has-" + (steps[i].name || i));
      done = i + 1;
      paintSteps();

      // let the pour play before the letter covers it
      const wait = reduce ? 0 : 950;
      setTimeout(() => {
        showCard(i);
        busy = false;
      }, wait);
    }

    steps.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "m4-step";
      btn.innerHTML = "";
      const ic = document.createElement("span");
      ic.className = "m4-step-icon";
      ic.textContent = s.icon || "";
      const nm = document.createElement("span");
      nm.className = "m4-step-name";
      nm.textContent = s.name || "";
      btn.appendChild(ic);
      btn.appendChild(nm);
      btn.setAttribute("aria-label", "Add " + (s.name || "ingredient"));
      btn.addEventListener("click", () => add(i));
      stepsEl.appendChild(btn);
    });

    /* ---------------------------------------------------------- the end */
    function finish() {
      if (finaleEl.dataset.shown === "1") return;
      finaleEl.dataset.shown = "1";

      svg.classList.add("is-finished");

      const f = MONTH4.finale || {};
      document.getElementById("m4-sleeve-text").textContent = f.sleeve || "";
      sleeveEl.hidden = false;

      document.getElementById("m4-finale-message").textContent = f.message || "";

      const body = document.getElementById("m4-finale-letter");
      body.textContent = "";
      steps.forEach((s) => {
        const p = document.createElement("p");
        p.textContent = s.letter || "";
        body.appendChild(p);
      });

      const fImg = document.getElementById("m4-finale-img");
      const fMiss = document.getElementById("m4-finale-missing");
      document.getElementById("m4-finale-photo").hidden = !wirePhoto(fImg, fMiss, f.photo);
      document.getElementById("m4-finale-closing").textContent = f.closing || "";

      finaleEl.hidden = false;
      requestAnimationFrame(() => finaleEl.classList.add("is-in"));
      setTimeout(() => {
        finaleEl.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }, reduce ? 0 : 420);
    }

    paintSteps();
  }

  window.initCoffee = init;
})();
