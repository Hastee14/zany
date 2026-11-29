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
  // ingredient does can spill outside the glass.  // ingredient does can spill outside the glass.
  //
  // The liquid sits on the bottom of the glass and the level climbs with each
  // step: espresso to 60%, milk to 85%. Interior runs y=3 (rim) to y=266
  // (floor), so those are y=108 and y=42.
  const IN_TOP = 3;
  const IN_BOT = 266;
  const LVL_COFFEE = 108;
  const LVL_MILK = 42;

  const GLASS_D =
    "M-66,0 L-55,236 C-54,262 -38,272 0,272 C38,272 54,262 55,236 L66,0 Z";
  const INSIDE_D =
    "M-61,3 L-50,235 C-49,257 -35,266 0,266 C35,266 49,257 50,235 L61,3 Z";

  function buildGlass(label) {
    const svg = make("svg", {
      viewBox: "-130 -72 260 390",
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

    defs.appendChild((() => {
      const c = make("clipPath", { id: "m4Inside" });
      c.appendChild(make("path", { d: INSIDE_D }));
      return c;
    })());

    grad("m4Coffee", [["0%", "#7a4528"], ["40%", "#53291a"], ["100%", "#35170c"]], true);
    grad("m4Milk", [
      ["0%", "#f7e2c8"], ["40%", "#ecd0ad"], ["74%", "rgba(224,189,148,.62)"],
      ["100%", "rgba(214,180,142,0)"],
    ], true);
    grad("m4Glass", [
      ["0%", "rgba(255,255,255,.55)"], ["14%", "rgba(255,255,255,.10)"],
      ["55%", "rgba(255,255,255,.05)"], ["86%", "rgba(255,255,255,.10)"],
      ["100%", "rgba(255,255,255,.5)"],
    ], false);
    grad("m4Kraft", [["0%", "#c99264"], ["50%", "#b2764c"], ["100%", "#955c38"]], true);

    // the soft shadow the glass sits in
    const sh = make("radialGradient", { id: "m4Shadow" });
    [["0%", "rgba(120,72,44,.38)"], ["70%", "rgba(120,72,44,.12)"], ["100%", "rgba(120,72,44,0)"]]
      .forEach(([o, c]) => sh.appendChild(make("stop", { offset: o, "stop-color": c })));
    defs.appendChild(sh);

    svg.appendChild(defs);

    const g = make("g", { class: "m4-glass" });

    g.appendChild(make("ellipse", {
      cx: 0, cy: 282, rx: 78, ry: 15, fill: "url(#m4Shadow)",
    }));

    const inside = make("g", { "clip-path": "url(#m4Inside)" });

    // --- espresso: dark, from the floor up to 60% ---
    const coffeeG = make("g", { class: "m4-coffee" });
    coffeeG.appendChild(make("rect", {
      x: -70, y: LVL_COFFEE, width: 140, height: IN_BOT - LVL_COFFEE + 6,
      fill: "url(#m4Coffee)",
    }));
    inside.appendChild(coffeeG);

    // --- milk: tops it up to 85% and marbles down into the coffee ---
    const milkG = make("g", { class: "m4-milk" });
    milkG.appendChild(make("rect", {
      x: -70, y: LVL_MILK, width: 140, height: 132, fill: "url(#m4Milk)",
    }));
    [
      ["M-70,100 C-44,84 -16,120 12,100 C40,80 58,112 70,96 L70,126 L-70,126 Z", 0.42, 0],
      ["M-70,126 C-46,112 -18,146 10,126 C38,106 58,136 70,122 L70,150 L-70,150 Z", 0.24, 0.7],
      ["M-70,150 C-48,138 -20,166 8,150 C36,134 56,158 70,146 L70,170 L-70,170 Z", 0.13, 1.4],
    ].forEach(([d, op, delay]) => {
      const sw = make("path", { d: d, fill: "#f7e6d1", opacity: op, class: "m4-swirl" });
      sw.style.animationDelay = delay + "s";
      milkG.appendChild(sw);
    });
    // the line where milk meets coffee
    milkG.appendChild(make("rect", {
      x: -70, y: LVL_MILK, width: 140, height: 4, fill: "#fff6ea", opacity: 0.55,
    }));
    inside.appendChild(milkG);

    // --- ice: resting on the floor, then floating once there's liquid ---
    const iceG = make("g", { class: "m4-ice" });
    [
      [-26, 154, -13, 1.0], [22, 140, 12, 0.9], [-4, 196, 8, 1.08],
      [30, 206, -10, 0.84], [-30, 232, 15, 0.95], [6, 250, -7, 0.88],
    ].forEach(([x, y, rot, sc], i) => {
      const cube = make("g", { class: "m4-cube" });
      cube.style.animationDelay = (i * 0.1) + "s";
      const inner = make("g", {
        transform: "translate(" + x + "," + y + ") rotate(" + rot + ") scale(" + sc + ")",
      });
      inner.appendChild(make("rect", {
        x: -18, y: -18, width: 36, height: 36, rx: 9,
        fill: "rgba(255,255,255,.55)", stroke: "rgba(255,255,255,.9)", "stroke-width": 1.8,
      }));
      inner.appendChild(make("rect", {
        x: -12, y: -12, width: 14, height: 5, rx: 2.5, fill: "rgba(255,255,255,.95)",
      }));
      inner.appendChild(make("rect", {
        x: -12, y: -3, width: 7, height: 5, rx: 2.5, fill: "rgba(255,255,255,.7)",
      }));
      cube.appendChild(inner);
      iceG.appendChild(cube);
    });
    inside.appendChild(iceG);

    g.appendChild(inside);

    // --- the glass itself ---
    g.appendChild(make("path", {
      d: GLASS_D, fill: "url(#m4Glass)",
      stroke: "rgba(255,255,255,.8)", "stroke-width": 3.4, "stroke-linejoin": "round",
    }));
    g.appendChild(make("ellipse", {
      cx: 0, cy: 0, rx: 66, ry: 11,
      fill: "rgba(255,255,255,.26)", stroke: "rgba(255,255,255,.85)", "stroke-width": 3.4,
    }));

    // shine down the left
    g.appendChild(make("path", {
      d: "M-47,22 L-40,206", stroke: "rgba(255,255,255,.62)", "stroke-width": 9,
      "stroke-linecap": "round", fill: "none",
    }));
    g.appendChild(make("path", {
      d: "M-33,30 L-29,120", stroke: "rgba(255,255,255,.3)", "stroke-width": 4,
      "stroke-linecap": "round", fill: "none",
    }));

    // condensation
    [
      [-40, 76, 3.4], [-24, 128, 2.4], [-44, 172, 2.8], [36, 60, 2.6],
      [46, 118, 3.2], [30, 178, 2.2], [-14, 224, 2.6], [42, 220, 2.4],
      [12, 92, 2.2], [-50, 112, 2.0],
    ].forEach(([cx, cy, r], i) => {
      const drop = make("ellipse", {
        cx: cx, cy: cy, rx: r, ry: r * 1.3,
        fill: "rgba(255,255,255,.55)", class: "m4-drop",
      });
      drop.style.animationDelay = (i * 0.7) + "s";
      g.appendChild(drop);
    });

    // --- straw: angled, under the sticker, clear of every bit of text ---
    const strawG = make("g", { class: "m4-straw" });
    strawG.appendChild(make("path", {
      d: "M-36,-52 L5,202", stroke: "#e07f9f", "stroke-width": 15,
      "stroke-linecap": "round", fill: "none",
    }));
    strawG.appendChild(make("path", {
      d: "M-36,-52 L5,202", stroke: "#fff1f5", "stroke-width": 6,
      "stroke-linecap": "round", fill: "none", "stroke-dasharray": "15 18", opacity: 0.85,
    }));
    strawG.appendChild(make("path", {
      d: "M0,-6 C-8,-16 -20,-14 -20,-4 C-20,6 -8,11 0,18 C8,11 20,6 20,-4 C20,-14 8,-16 0,-6 Z",
      fill: "#d4486a", transform: "translate(-36,-64) scale(.7)", class: "m4-straw-heart",
    }));
    g.appendChild(strawG);

    // --- the sticker, tilted, top right, over nothing else ---
    const tag = make("g", { class: "m4-label", transform: "rotate(7 36 34)" });
    tag.appendChild(make("rect", {
      x: 6, y: 17, width: 60, height: 32, rx: 7,
      fill: "#fdf3e6", stroke: "#c98f63", "stroke-width": 1.8,
    }));
    const tx = make("text", {
      x: 36, y: 38, "text-anchor": "middle", "font-size": 13, fill: "#8a4b2a",
    });
    tx.textContent = label || "";
    tag.appendChild(tx);
    g.appendChild(tag);

    // --- the kraft band, at the finale: thin, low, over as little as it can be ---
    const sleeve = make("g", { class: "m4-band" });
    sleeve.appendChild(make("path", {
      d: "M-55,210 L55,210 L52,252 L-52,252 Z", fill: "url(#m4Kraft)",
    }));
    sleeve.appendChild(make("path", {
      d: "M-55,210 L55,210", stroke: "rgba(255,246,236,.45)", "stroke-width": 2, fill: "none",
    }));
    const st = make("text", {
      x: 0, y: 228, "text-anchor": "middle", "font-size": 12.5, fill: "#fff6ec",
      class: "m4-band-text",
    });
    st.textContent = "Happy 4 Months,";
    sleeve.appendChild(st);
    const st2 = make("text", {
      x: 0, y: 244, "text-anchor": "middle", "font-size": 12.5, fill: "#fff6ec",
      class: "m4-band-text",
    });
    st2.textContent = "baby 🫶";
    sleeve.appendChild(st2);
    g.appendChild(sleeve);

    svg.appendChild(g);
    return svg;
  }

  /* ---------------------------------------------------------------- icons */
  // Drawn rather than typed: emoji look different on every device and don't
  // match anything else on the page.
  const ICONS = {
    ice: '<rect x="4" y="7" width="12" height="12" rx="3" fill="#cfe8f5" stroke="#8fc3de" stroke-width="1.4"/>' +
         '<rect x="6.5" y="9.5" width="4" height="2" rx="1" fill="#fff"/>' +
         '<rect x="11" y="3" width="9" height="9" rx="2.5" fill="#e6f4fb" stroke="#8fc3de" stroke-width="1.4"/>' +
         '<rect x="13" y="5" width="3" height="1.6" rx=".8" fill="#fff"/>',
    espresso: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#8a4b2a"/>' +
              '<path d="M5 10h10v2.5H5z" fill="#c98f63" opacity=".5"/>' +
              '<path d="M16 10.5h2a2.5 2.5 0 0 1 0 5h-2" fill="none" stroke="#8a4b2a" stroke-width="1.6"/>' +
              '<path d="M3 20h14" stroke="#8a4b2a" stroke-width="1.8" stroke-linecap="round"/>' +
              '<path d="M8 6c0-1 1-1.4 1-2.4M11.5 6c0-1 1-1.4 1-2.4" stroke="#c9a68d" stroke-width="1.4" stroke-linecap="round" fill="none"/>',
    milk: '<path d="M8.5 2h3v2.2l2.6 3.2V20a1.6 1.6 0 0 1-1.6 1.6H7.5A1.6 1.6 0 0 1 5.9 20V7.4L8.5 4.2z" fill="#fdfbf6" stroke="#bda98f" stroke-width="1.4"/>' +
          '<path d="M6 12.4h8.1V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z" fill="#eef4f8"/>' +
          '<rect x="8.2" y="1" width="3.6" height="2" rx=".8" fill="#e58aa6"/>',
    straw: '<path d="M6 7h12l-1.3 12.6a2 2 0 0 1-2 1.8H9.3a2 2 0 0 1-2-1.8z" fill="#f6e2d2" stroke="#bda98f" stroke-width="1.3"/>' +
           '<path d="M6.6 12h10.8l-.8 7.6a2 2 0 0 1-2 1.8H9.4a2 2 0 0 1-2-1.8z" fill="#8a4b2a" opacity=".75"/>' +
           '<path d="M14.5 2.5L11 11" stroke="#e07f9f" stroke-width="2.4" stroke-linecap="round"/>' +
           '<path d="M14.5 2.2c-.7-1-2-.8-2 .3 0 1 1.2 1.6 2 2.3.8-.7 2-1.3 2-2.3 0-1.1-1.3-1.3-2-.3z" fill="#d4486a"/>',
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

    const stage = document.getElementById("m4-stage");
    const stepsEl = document.getElementById("m4-steps");
    const hintEl = document.getElementById("m4-hint");
    const finaleEl = document.getElementById("m4-finale");

    const cardEl = document.getElementById("m4-card");
    const cardCount = document.getElementById("m4-card-count");
    const cardTitle = document.getElementById("m4-card-title");
    const cardPhoto = document.getElementById("m4-card-photo");
    const cardImg = document.getElementById("m4-card-img");
    const cardMissing = document.getElementById("m4-card-missing");
    const cardText = document.getElementById("m4-card-text");
    const cardClose = document.getElementById("m4-card-close");

    // soft things drifting behind, so the page has some life in it
    const drift = document.getElementById("m4-drift");
    if (drift && !drift.childElementCount) {
      const BEAN = '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="7.5" ry="10" fill="#9c6239" transform="rotate(-24 12 12)"/><path d="M12 3c-2.5 4-2.5 14 0 18" stroke="#6d3f21" stroke-width="1.6" fill="none" transform="rotate(-24 12 12)"/></svg>';
      const HEART = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.7-9.6-9A5.3 5.3 0 0 1 12 6.6 5.3 5.3 0 0 1 21.6 12c-2.1 4.3-9.6 9-9.6 9z" fill="#e58aa6"/></svg>';
      [
        [6, 14, 17, 0, 1.0], [88, 22, 21, 1.4, 1.1], [14, 70, 13, 2.6, 0.9],
        [91, 66, 15, 3.4, 1.0], [4, 44, 11, 4.6, 0.8], [93, 42, 12, 5.6, 0.85],
        [78, 8, 10, 6.4, 0.75], [20, 90, 12, 7.2, 0.8],
      ].forEach(([left, top, size, delay, dur], i) => {
        const b = document.createElement("span");
        b.className = "m4-float";
        b.innerHTML = i % 3 === 2 ? HEART : BEAN;
        b.style.left = left + "%";
        b.style.top = top + "%";
        b.style.width = size + "px";
        b.style.animationDelay = delay + "s";
        b.style.animationDuration = (9 + dur * 3) + "s";
        drift.appendChild(b);
      });
    }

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
      btn.appendChild(stepIcon(s.name));
      const nm = document.createElement("span");
      nm.className = "m4-step-name";
      nm.textContent = s.name || "";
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
      const bandLines = svg.querySelectorAll(".m4-band-text");
      const words = (f.sleeve || "").split(",");
      if (bandLines.length === 2) {
        bandLines[0].textContent = (words[0] || "").trim() + (words.length > 1 ? "," : "");
        bandLines[1].textContent = words.slice(1).join(",").trim();
      }
      svg.classList.add("has-band");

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
