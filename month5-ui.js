/* ============================================================================
   The mehndi night: draws the decor, and lets the cone write the letter.
   Content lives in month5.js -- edit that, not this.
   ============================================================================ */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const make = (tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };
  const svgEl = (vb, cls) => make("svg", { viewBox: vb, class: cls, "aria-hidden": "true" });

  const GOLD = "#e8b64c";
  const LEAF = "#4f7a3a";

  /* ----------------------------------------------------------- the flowers */
  // One marigold: rings of petals, densest in the middle. Drawn once at a
  // small size and reused everywhere, so there is one shape to get right.
  function marigold(cx, cy, r, hue) {
    const g = make("g", { transform: "translate(" + cx + "," + cy + ")" });
    const outer = hue || "#f2871b";
    const inner = hue === "#f7a521" ? "#ffc85e" : "#f7a521";
    for (let ring = 0; ring < 3; ring++) {
      const rr = r * (1 - ring * 0.26);
      const n = 10 - ring * 2;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + ring * 0.42;
        g.appendChild(make("ellipse", {
          cx: Math.cos(a) * rr * 0.52,
          cy: Math.sin(a) * rr * 0.52,
          rx: rr * 0.44,
          ry: rr * 0.36,
          fill: ring === 0 ? outer : inner,
          opacity: ring === 0 ? 1 : 0.95,
          transform: "rotate(" + (a * 180) / Math.PI + " " +
                     Math.cos(a) * rr * 0.52 + " " + Math.sin(a) * rr * 0.52 + ")",
        }));
      }
    }
    g.appendChild(make("circle", { r: r * 0.2, fill: "#c8530a", opacity: 0.85 }));
    return g;
  }

  function rose(cx, cy, r) {
    const g = make("g", { transform: "translate(" + cx + "," + cy + ")" });
    [[r, "#d16b8a"], [r * 0.74, "#e692ab"], [r * 0.5, "#f3b9c9"]].forEach(([rr, c]) => {
      g.appendChild(make("circle", { r: rr, fill: c }));
    });
    g.appendChild(make("path", {
      d: "M0,-" + r * 0.4 + " A" + r * 0.4 + "," + r * 0.4 + " 0 1 1 -0.1,-" + r * 0.4,
      fill: "none", stroke: "#b85275", "stroke-width": r * 0.14, opacity: 0.7,
    }));
    return g;
  }

  function leaf(cx, cy, r, rot) {
    return make("path", {
      d: "M0,0 C" + r * 0.7 + "," + -r * 0.5 + " " + r * 1.4 + "," + -r * 0.1 +
         " " + r * 1.7 + "," + r * 0.3 + " C" + r * 1.2 + "," + r * 0.7 + " " +
         r * 0.5 + "," + r * 0.5 + " 0,0 Z",
      fill: LEAF, opacity: 0.85,
      transform: "translate(" + cx + "," + cy + ") rotate(" + rot + ")",
    });
  }

  /* ------------------------------------------------- strings down the sides */
  // A genda phool curtain: a thread with flowers threaded along it, swinging
  // from the top like a real one.
  function strings(side) {
    const wide = 120;
    const svg = svgEl("0 0 " + wide + " 1000", "m5-strings m5-strings--" + side);
    svg.setAttribute("preserveAspectRatio", side === "left" ? "xMinYMin slice" : "xMaxYMin slice");
    [14, 46, 80, 108].forEach((x, k) => {
      const str = make("g", { class: "m5-string" });
      str.style.animationDelay = (k * 0.9) + "s";
      str.style.animationDuration = (7 + k * 1.3) + "s";
      str.appendChild(make("path", {
        d: "M" + x + ",0 L" + x + ",1000", stroke: "#8a5a2a", "stroke-width": 1.4, fill: "none",
        opacity: 0.6,
      }));
      const step = 44 + (k % 2) * 9;
      for (let y = 18; y < 1000; y += step) {
        const r = 12 + ((y + k * 7) % 5);
        str.appendChild(marigold(x, y, r, (y + k) % 3 === 0 ? "#f7a521" : "#f2871b"));
      }
      svg.appendChild(str);
    });
    return svg;
  }

  /* ------------------------------------------- the canopy along the very top */
  function canopy() {
    const svg = svgEl("0 0 400 86", "m5-canopy-svg");
    svg.setAttribute("preserveAspectRatio", "none");
    // the cord it all hangs from
    svg.appendChild(make("path", {
      d: "M0,14 Q100,32 200,14 T400,14", stroke: GOLD, "stroke-width": 2, fill: "none", opacity: 0.7,
    }));
    for (let i = 0; i <= 20; i++) {
      const x = i * 20;
      const y = 14 + Math.sin((i / 20) * Math.PI * 2) * 9 + 8;
      const g = make("g", { class: "m5-hang" });
      g.style.animationDelay = (i * 0.17) + "s";
      if (i % 7 === 3) g.appendChild(rose(x, y + 8, 11));
      else g.appendChild(marigold(x, y + 6, 11, i % 2 ? "#f7a521" : "#f2871b"));
      if (i % 3 === 0) g.appendChild(leaf(x + 9, y + 14, 7, 28));
      svg.appendChild(g);
    }
    // a few strands dangling lower, so the edge isn't a straight line
    [38, 112, 196, 268, 344].forEach((x, k) => {
      const g = make("g", { class: "m5-hang" });
      g.style.animationDelay = (k * 0.6) + "s";
      g.appendChild(make("path", {
        d: "M" + x + ",24 L" + x + "," + (52 + k % 3 * 10), stroke: "#8a5a2a",
        "stroke-width": 1.2, fill: "none", opacity: 0.6,
      }));
      g.appendChild(marigold(x, 56 + (k % 3) * 10, 9, "#f7a521"));
      svg.appendChild(g);
    });
    return svg;
  }

  /* ------------------------------------------------------ diyas and the urli */
  function diya(x, scale, delay) {
    const g = make("g", {
      class: "m5-diya",
      transform: "translate(" + x + ",0) scale(" + scale + ")",
    });
    g.appendChild(make("ellipse", { cx: 0, cy: 36, rx: 26, ry: 7, fill: "#f7a521", opacity: 0.16, class: "m5-pool" }));
    g.appendChild(make("path", {
      d: "M-20,20 C-20,34 -11,40 0,40 C11,40 20,34 20,20 Z", fill: "#a2561f",
    }));
    g.appendChild(make("path", { d: "M-20,20 L20,20", stroke: "#c9712c", "stroke-width": 3 }));
    const fl = make("g", { class: "m5-flame" });
    fl.style.animationDelay = (delay || 0) + "s";
    fl.appendChild(make("path", {
      d: "M0,2 C7,8 7,16 0,20 C-7,16 -7,8 0,2 Z", fill: "#ffd36b", opacity: 0.95,
    }));
    fl.appendChild(make("path", {
      d: "M0,8 C3.6,11 3.6,16 0,19 C-3.6,16 -3.6,11 0,8 Z", fill: "#fff3c4",
    }));
    g.appendChild(fl);
    return g;
  }

  function urli() {
    const svg = svgEl("-70 -36 140 90", "m5-urli-svg");
    // brass bowl
    svg.appendChild(make("path", {
      d: "M-58,0 C-58,30 -34,46 0,46 C34,46 58,30 58,0 Z", fill: "#b88326",
    }));
    svg.appendChild(make("path", {
      d: "M-58,0 C-58,24 -36,38 0,38 C36,38 58,24 58,0 Z", fill: "#d7a43e",
    }));
    svg.appendChild(make("ellipse", { cx: 0, cy: 0, rx: 58, ry: 11, fill: "#8d5f17" }));
    svg.appendChild(make("ellipse", { cx: 0, cy: 0, rx: 52, ry: 8.5, fill: "#2b1420" }));
    // water, flowers and two little candles on it
    svg.appendChild(make("ellipse", { cx: 0, cy: 1, rx: 50, ry: 7.6, fill: "#3a2030", opacity: 0.9 }));
    [[-34, -1, 8], [-12, 2, 9], [14, -2, 8], [34, 2, 7]].forEach(([x, y, r], i) => {
      const f = make("g", { class: "m5-float" });
      f.style.animationDelay = (i * 1.1) + "s";
      f.appendChild(marigold(x, y, r, i % 2 ? "#f7a521" : "#f2871b"));
      svg.appendChild(f);
    });
    [[-22, 0], [24, 1]].forEach(([x, y], i) => {
      const c = make("g", { transform: "translate(" + x + "," + y + ")" });
      c.appendChild(make("ellipse", { cx: 0, cy: 0, rx: 7, ry: 3, fill: "#f6ead2" }));
      const fl = make("g", { class: "m5-flame" });
      fl.style.animationDelay = (0.4 + i * 0.7) + "s";
      fl.appendChild(make("path", { d: "M0,-3 C4,-7 4,-13 0,-16 C-4,-13 -4,-7 0,-3 Z", fill: "#ffd36b" }));
      c.appendChild(fl);
      svg.appendChild(c);
    });
    return svg;
  }

  /* -------------------------------------------------------- thaal and dholki */
  // The tray she takes the cone from. The cone that lifts is a separate
  // element on top of the page, so this one is simply hidden once it goes.
  function thaal() {
    const svg = svgEl("-80 -56 160 112", "m5-thaal-svg");
    svg.appendChild(make("ellipse", { cx: 0, cy: 14, rx: 72, ry: 30, fill: "#8d5f17" }));
    svg.appendChild(make("ellipse", { cx: 0, cy: 10, rx: 72, ry: 30, fill: "#d7a43e" }));
    svg.appendChild(make("ellipse", { cx: 0, cy: 10, rx: 60, ry: 23, fill: "#c08f2e" }));
    svg.appendChild(make("ellipse", { cx: 0, cy: 10, rx: 60, ry: 23, fill: "none", stroke: "#f0cd72", "stroke-width": 1.4 }));

    // gajra coiled on the tray
    const gajra = make("g", {});
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      gajra.appendChild(make("circle", {
        cx: -34 + Math.cos(a) * 15, cy: 10 + Math.sin(a) * 7, r: 4.2, fill: "#fdf6e8",
      }));
      if (i % 4 === 0) {
        gajra.appendChild(make("circle", {
          cx: -34 + Math.cos(a) * 15, cy: 10 + Math.sin(a) * 7, r: 2.2, fill: "#e8690f",
        }));
      }
    }
    svg.appendChild(gajra);

    // bangles
    [[34, 6], [41, 14], [28, 16]].forEach(([x, y], i) => {
      svg.appendChild(make("ellipse", {
        cx: x, cy: y, rx: 12, ry: 5, fill: "none",
        stroke: i === 1 ? "#d9478a" : GOLD, "stroke-width": 3,
      }));
    });

    // two spare cones resting on it
    [[-6, 2, -22], [6, 6, 16]].forEach(([x, y, rot]) => {
      svg.appendChild(cone(x, y, 0.8, rot));
    });
    return svg;
  }

  // One mehndi cone: a rolled paper cone with a dark tip.
  function cone(x, y, scale, rot) {
    const g = make("g", {
      transform: "translate(" + x + "," + y + ") rotate(" + rot + ") scale(" + scale + ")",
    });
    g.appendChild(make("path", {
      d: "M0,-26 L11,16 C8,22 -8,22 -11,16 Z", fill: "#f3e4cb",
    }));
    g.appendChild(make("path", {
      d: "M0,-26 L6,-2 L-3,10 Z", fill: "#e0cbab", opacity: 0.8,
    }));
    g.appendChild(make("path", {
      d: "M0,-26 L4,-14 L-4,-14 Z", fill: "#5a3417",
    }));
    g.appendChild(make("ellipse", { cx: 0, cy: 17, rx: 11, ry: 4, fill: "#d9478a", opacity: 0.9 }));
    return g;
  }

  function dholki() {
    const svg = svgEl("-70 -50 140 100", "m5-dholki-svg");
    // the drum, seen a little from the side
    svg.appendChild(make("path", {
      d: "M-44,-20 C-52,0 -52,14 -44,30 L44,30 C52,14 52,0 44,-20 Z", fill: "#9a5a28",
    }));
    svg.appendChild(make("path", {
      d: "M-44,-20 C-50,-2 -50,12 -44,26 L-18,26 C-24,12 -24,-2 -18,-20 Z",
      fill: "#b06d33", opacity: 0.8,
    }));
    svg.appendChild(make("ellipse", { cx: -44, cy: 5, rx: 9, ry: 25, fill: "#f0e0c4" }));
    svg.appendChild(make("ellipse", { cx: 44, cy: 5, rx: 9, ry: 25, fill: "#e4d2b2" }));
    // the lacing
    for (let i = -3; i <= 3; i++) {
      svg.appendChild(make("path", {
        d: "M-40," + (5 + i * 7) + " L40," + (5 + i * 7),
        stroke: "#d9b36a", "stroke-width": 1.4, opacity: 0.6, fill: "none",
      }));
    }
    // a dupatta thrown over it
    const dup = make("g", { class: "m5-dupatta" });
    dup.appendChild(make("path", {
      d: "M-56,-16 C-30,-30 24,-30 52,-14 C58,6 44,20 34,26 C40,8 28,-8 4,-10 C-20,-12 -40,0 -44,18 C-54,8 -60,-4 -56,-16 Z",
      fill: "#d9478a", opacity: 0.86,
    }));
    dup.appendChild(make("path", {
      d: "M-56,-16 C-30,-30 24,-30 52,-14", fill: "none", stroke: GOLD, "stroke-width": 2.4, opacity: 0.9,
    }));
    [-40, -20, 2, 24, 44].forEach((x) => {
      dup.appendChild(make("circle", { cx: x, cy: -22 + Math.abs(x) * 0.06, r: 2, fill: GOLD, opacity: 0.85 }));
    });
    svg.appendChild(dup);
    return svg;
  }

  function fairyLights() {
    const svg = svgEl("0 0 400 240", "m5-lights-svg");
    svg.setAttribute("preserveAspectRatio", "none");
    [[18, 0.0], [74, 0.6], [128, 1.2]].forEach(([y, d], row) => {
      svg.appendChild(make("path", {
        d: "M0," + y + " Q100," + (y + 34) + " 200," + y + " T400," + y,
        stroke: "rgba(255,226,170,.18)", "stroke-width": 1, fill: "none",
      }));
      for (let i = 0; i <= 16; i++) {
        const x = i * 25;
        const t = i / 16;
        const yy = y + Math.sin(t * Math.PI * 2) * 17 + 6;
        const b = make("circle", { cx: x, cy: yy, r: 2.6, fill: "#ffe3a8", class: "m5-bulb" });
        b.style.animationDelay = ((i * 0.31 + d) % 4).toFixed(2) + "s";
        svg.appendChild(b);
      }
    });
    return svg;
  }

  /* ----------------------------------------------------------------- the page */
  function init() {
    const scene = document.getElementById("scene-mehndi");
    if (!scene || typeof MONTH5 === "undefined") return;
    if (scene.dataset.ready === "1") return;
    scene.dataset.ready = "1";

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $ = (id) => document.getElementById(id);

    // decor
    $("m5-lights").appendChild(fairyLights());
    $("m5-canopy").appendChild(canopy());
    $("m5-left").appendChild(strings("left"));
    $("m5-right").appendChild(strings("right"));
    $("m5-thaal").appendChild(thaal());
    $("m5-dholki").appendChild(dholki());
    $("m5-urli").appendChild(urli());

    const diyas = svgEl("0 0 400 48", "m5-diyas-svg");
    diyas.setAttribute("preserveAspectRatio", "none");
    [24, 78, 140, 200, 262, 324, 378].forEach((x, i) => {
      diyas.appendChild(diya(x, 0.62, i * 0.4));
    });
    $("m5-diyas").appendChild(diyas);

    // the cone she taps, sitting on the thaal
    const pick = svgEl("-24 -34 48 56", "m5-pick-svg");
    pick.appendChild(cone(0, 0, 1, -8));
    const pickBtn = $("m5-pick");
    pickBtn.appendChild(pick);
    $("m5-hint").textContent = MONTH5.hint || "";
    $("m5-card-title").textContent = MONTH5.cardTitle || "";
    $("m5-skip").textContent = MONTH5.skip || "show it all";

    /* ---- the writing ---- */
    const text = (MONTH5.letter || []).join("\n\n") +
                 (MONTH5.signoff ? "\n\n" + MONTH5.signoff : "");
    const written = $("m5-written");
    const caret = $("m5-caret");
    const body = $("m5-body");
    const flying = $("m5-cone");

    let i = 0;
    let timer = null;
    let running = false;

    // The cone sits wherever the next letter will go. The caret is an empty
    // inline span at the end of what's written, so its box IS that spot.
    function followCaret() {
      const c = caret.getBoundingClientRect();
      const s = scene.getBoundingClientRect();
      flying.style.transform =
        "translate(" + (c.left - s.left - 6) + "px," + (c.top - s.top - 34) + "px)";
    }

    function finish() {
      running = false;
      clearTimeout(timer);
      written.textContent = text;
      caret.hidden = true;
      $("m5-skip").hidden = true;
      flying.classList.add("is-done");
      body.classList.add("is-finished");
      petals();
    }

    function step() {
      if (!running) return;
      // whole words at a time reads as piping without crawling
      const chunk = text.charAt(i) === "\n" ? 1 : 1;
      i += chunk;
      written.textContent = text.slice(0, i);

      // keep the newest line in view in the card
      caret.scrollIntoView({ block: "nearest", inline: "nearest" });
      followCaret();

      if (i >= text.length) return finish();

      const ch = text.charAt(i - 1);
      let wait = 16;
      if (ch === "\n") wait = 190;
      else if (".!?".indexOf(ch) >= 0) wait = 150;
      else if (ch === ",") wait = 70;
      timer = setTimeout(step, wait);
    }

    function begin() {
      if (running || i > 0) return;
      pickBtn.disabled = true;
      pickBtn.classList.add("is-taken");
      $("m5-hint").classList.add("is-gone");

      flying.hidden = false;
      // from the thaal to the top of the card, then it starts writing
      const from = pickBtn.getBoundingClientRect();
      const s = scene.getBoundingClientRect();
      flying.style.transform =
        "translate(" + (from.left - s.left) + "px," + (from.top - s.top) + "px)";

      // Show the letter straight away rather than inside a frame callback:
      // if that callback is ever late or skipped, the cone writes into a
      // hidden box and she sees nothing at all.
      body.hidden = false;
      caret.hidden = false;
      $("m5-skip").hidden = false;

      // the glide to the card is the only part that waits for a frame
      const settle = () => {
        flying.classList.add("is-gliding");
        followCaret();
      };
      requestAnimationFrame(settle);
      setTimeout(settle, 140);

      running = true;
      timer = setTimeout(() => {
        // Once it is writing the tip has to sit exactly where the next letter
        // goes. A transition would always trail a frame or two behind the
        // text, so from here the cone snaps to each position instead.
        flying.classList.remove("is-gliding");
        flying.classList.add("is-writing");
        step();
      }, reduce ? 0 : 900);
      if (reduce) finish();
    }

    pickBtn.addEventListener("click", begin);
    $("m5-skip").addEventListener("click", finish);

    // the letter reflows when the phone turns; the cone should keep up
    window.addEventListener("resize", () => {
      if (!caret.hidden) followCaret();
    });

    /* ---- rose petals, once it's written ---- */
    function petals() {
      const wrap = $("m5-petals");
      if (!wrap || wrap.childElementCount || reduce) return;
      for (let k = 0; k < 14; k++) {
        const p = document.createElement("span");
        p.className = "m5-petal";
        p.style.left = (4 + Math.random() * 92).toFixed(1) + "%";
        p.style.animationDelay = (Math.random() * 6).toFixed(2) + "s";
        p.style.animationDuration = (7 + Math.random() * 6).toFixed(2) + "s";
        p.style.setProperty("--s", (0.6 + Math.random() * 0.7).toFixed(2));
        p.style.setProperty("--x", (Math.random() * 80 - 40).toFixed(0) + "px");
        wrap.appendChild(p);
      }
    }
  }

  window.initMehndi = init;
})();
