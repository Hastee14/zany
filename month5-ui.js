/* ============================================================================
   MONTH FIVE — a Pakistani mehndi night.

   The stage is a wall of satin curtain panels with marigold strands between
   them, a flower garland with hanging jhallar and lanterns across the top,
   a warm curtain of fairy lights down the middle, and a mustard satin floor
   with the props standing on it. It is fixed, so scrolling never tears a
   hole in it.

   She taps the cone on the thaal; it flies to the card and writes the letter,
   the tip sitting where each letter inks in. The card GROWS with the letter
   and the page scrolls -- nothing scrolls inside the card.

   Everything she reads lives in month5.js.
   ============================================================================ */
(function () {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  function make(tag, attrs, kids) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (kids) kids.forEach((c) => c && n.appendChild(c));
    return n;
  }
  function svgEl(viewBox, cls, kids) {
    return make("svg", { viewBox: viewBox, class: cls || "", focusable: "false" }, kids);
  }
  function grad(id, stops, vertical) {
    return make("linearGradient",
      { id: id, x1: "0", y1: "0", x2: vertical ? "0" : "1", y2: vertical ? "1" : "0" },
      stops.map(([o, c, op]) => make("stop", op === undefined
        ? { offset: o, "stop-color": c } : { offset: o, "stop-color": c, "stop-opacity": op })));
  }
  function rgrad(id, stops) {
    return make("radialGradient", { id: id },
      stops.map(([o, c, op]) => make("stop",
        { offset: o, "stop-color": c, "stop-opacity": op === undefined ? 1 : op })));
  }
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* --- the mehndi palette, kept in step with the stylesheet ------------ */
  const MUSTARD = "#e3a81c", MAGENTA = "#c2185b", PURPLE = "#6a2a8c";
  const RED = "#a81b31", ORANGE = "#e2701a", GREEN = "#2f7d4f", TEAL = "#15808a";
  const MARI = "#f29f16", MARI2 = "#ef7611", ROSE = "#e34a74", ROSE2 = "#f2869f";
  const LEAF = "#2e9c6e", CREAM = "#fdfaf0";
  const HENNA = "#5c2e0c", GOLD = "#e3b23c", GOLD2 = "#f7dd9a";
  const CURTAIN = [MUSTARD, MAGENTA, PURPLE, RED, ORANGE, GREEN];

  /* ====================================================================
     A small round bloom -- marigold, rose, motia
     ==================================================================== */
  function bloom(r, petal, heart, petals) {
    const n = petals || 8;
    const g = make("g");
    for (let i = 0; i < n; i++) {
      const a = (i * Math.PI * 2) / n;
      const cx = (Math.cos(a) * r * 0.46).toFixed(2), cy = (Math.sin(a) * r * 0.46).toFixed(2);
      g.appendChild(make("ellipse", {
        cx: cx, cy: cy, rx: (r * 0.56).toFixed(2), ry: (r * 0.4).toFixed(2),
        transform: "rotate(" + ((a * 180) / Math.PI).toFixed(1) + " " + cx + " " + cy + ")",
        fill: petal, opacity: 0.94,
      }));
    }
    g.appendChild(make("circle", { r: (r * 0.42).toFixed(2), fill: heart }));
    return g;
  }
  function leafShape(x, y, flip) {
    return make("path", {
      d: "M" + x + "," + y + " q" + (flip ? -11 : 11) + ",5 " + (flip ? -14 : 14) + ",16 q" +
         (flip ? 12 : -12) + ",-2 " + (flip ? 14 : -14) + ",-16 z",
      fill: LEAF, opacity: 0.8,
    });
  }

  /* ====================================================================
     The curtain wall — plain divs, so the folds cost nothing to paint
     ==================================================================== */
  function dressCurtains(host, w) {
    const panelW = w < 760 ? 58 : 96;
    const n = Math.max(4, Math.round(w / panelW));
    host.replaceChildren();
    for (let i = 0; i < n; i++) {
      const d = document.createElement("div");
      d.className = "m5-panel";
      d.style.setProperty("--c", CURTAIN[i % CURTAIN.length]);
      host.appendChild(d);
    }
    return n;
  }

  /* ====================================================================
     A long straight marigold strand, hung between the panels
     ==================================================================== */
  function marigoldStrand(len, seed) {
    const W = 30;
    const svg = svgEl("-15 0 " + W + " " + len, "");
    svg.setAttribute("width", W);
    svg.setAttribute("height", len);
    svg.appendChild(make("path", { d: "M0,0 L0," + len, stroke: "rgba(70,40,0,.4)", "stroke-width": 1.4 }));
    const mix = [[MARI, "#c2650c"], [MARI2, "#b14f06"], [MAGENTA, "#7d0d3b"], [MARI, "#c2650c"], ["#f6c21f", "#c08a05"]];
    const gap = 22;
    for (let y = 12, i = 0; y < len - 4; y += gap, i++) {
      const c = mix[(i + seed) % mix.length];
      const g = bloom(9.5 + ((i + seed) % 2), c[0], c[1]);
      g.setAttribute("transform", "translate(0," + y + ")");
      svg.appendChild(g);
    }
    return svg;
  }

  /* How long the cone rests between letters, in milliseconds. This is the
     one knob for reading pace: lower is faster. At 13 the letter takes
     about a minute and a quarter, which is slower than it can be read, so
     she is never chasing it. */
  const PACE = 13;

  /* ====================================================================
     A warm fairy-light grid across the top, with a denser curtain of
     longer strands down the middle where the sign used to be
     ==================================================================== */
  function bulb(x, y, r, delay, dur) {
    const g = make("g", { class: "m5-bulb", transform: "translate(" + x.toFixed(1) + "," + y.toFixed(1) + ")" });
    g.style.animationDelay = delay.toFixed(2) + "s";
    g.style.animationDuration = dur.toFixed(2) + "s";
    g.appendChild(make("circle", { r: r * 4.3, fill: "url(#m5Bulb)" }));
    g.appendChild(make("circle", { r: r, fill: "#fff6d8" }));
    return g;
  }

  function lightGrid(w, h) {
    const svg = svgEl("0 0 " + w + " " + h, "");
    svg.setAttribute("width", w);
    svg.setAttribute("height", h);
    svg.appendChild(make("defs", {}, [rgrad("m5Bulb", [[0, "#fff3c4", 0.95], [0.45, "#ffd36a", 0.4], [1, "#ffbe2e", 0]])]));

    const colStep = w < 760 ? 46 : 64;
    const cols = Math.max(4, Math.round(w / colStep));
    const cw = w / cols;

    /* the even grid across the whole width */
    let k = 0;
    for (let c = 0; c <= cols; c++) {
      const x = c * cw;
      const drop = h * (0.42 + 0.5 * ((c * 7919) % 11) / 11);
      svg.appendChild(make("path", {
        d: "M" + x.toFixed(1) + ",0 L" + x.toFixed(1) + "," + drop.toFixed(1),
        stroke: "rgba(255,255,255,.14)", "stroke-width": 1,
      }));
      for (let y = 26; y < drop; y += 34) {
        svg.appendChild(bulb(x, y, 2.1, (k % 11) * 0.33, 3.1 + (k % 5) * 0.62));
        k++;
      }
    }

    /* The light curtain: longer strands over the middle, hung at uneven
       lengths so it reads as a curtain of lights rather than a second grid. */
    const inner = w < 760 ? 0.86 : 0.56;   /* how much of the width it covers */
    const x0 = w * (1 - inner) / 2;
    const span = w * inner;
    const n = Math.max(7, Math.round(span / (w < 760 ? 30 : 38)));
    const deep = h * (w < 760 ? 0.96 : 1.02);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (span * i) / n;
      /* a soft arc of lengths: longest down the centre */
      const t = Math.abs(i / n - 0.5) * 2;
      const wobble = ((i * 7919) % 13) / 13;
      const drop = deep * (0.46 + 0.54 * (1 - t * t) * (0.72 + 0.28 * wobble));
      svg.appendChild(make("path", {
        d: "M" + x.toFixed(1) + ",0 L" + x.toFixed(1) + "," + drop.toFixed(1),
        stroke: "rgba(255,255,255,.10)", "stroke-width": 1,
      }));
      const gap = 29 + (i % 3) * 5;
      for (let y = 20, j = 0; y < drop; y += gap, j++) {
        const r = 1.7 + ((i + j) % 4) * 0.28;
        /* every strand twinkles at its own pace, none of them in step */
        svg.appendChild(bulb(x, y, r, ((i * 5 + j * 3) % 17) * 0.29, 2.6 + ((i + j * 2) % 9) * 0.47));
      }
      /* a bead of light at the very end of the strand */
      svg.appendChild(bulb(x, drop, 2.6, (i % 7) * 0.4, 3.4 + (i % 4) * 0.8));
    }
    return svg;
  }

  /* ====================================================================
     A small glowing lantern, to hang in among the parasols
     ==================================================================== */
  function lantern(drop, id) {
    const W = 44, H = drop + 62;
    const svg = svgEl("-22 0 " + W + " " + H, "");
    svg.setAttribute("width", W);
    svg.setAttribute("height", H);
    svg.appendChild(make("defs", {}, [
      rgrad("m5Lan" + id, [[0, "#fff6d4", 1], [0.5, "#ffcf6b", 0.95], [1, "#f0960f", 0.9]]),
      rgrad("m5LanG" + id, [[0, "#ffe6a4", 0.55], [1, "#ffbe2e", 0]]),
    ]));
    svg.appendChild(make("path", { d: "M0,0 L0," + drop, stroke: "rgba(255,255,255,.3)", "stroke-width": 1.2 }));

    const g = make("g", { transform: "translate(0," + drop + ")" });
    /* the halo it throws */
    g.appendChild(make("circle", { cy: 18, r: 32, fill: "url(#m5LanG" + id + ")" }));
    /* cap and base in gold */
    g.appendChild(make("path", { d: "M-9,2 L9,2 L7,7 L-7,7 Z", fill: GOLD }));
    /* the glowing body */
    g.appendChild(make("path", {
      d: "M-7,7 C-15,13 -15,27 -7,33 L7,33 C15,27 15,13 7,7 Z",
      fill: "url(#m5Lan" + id + ")",
    }));
    /* two faint ribs so it reads as paper, not a blob */
    g.appendChild(make("path", { d: "M-3.4,8 C-6.6,15 -6.6,26 -3.4,32", stroke: "rgba(176,92,4,.4)", "stroke-width": 0.9, fill: "none" }));
    g.appendChild(make("path", { d: "M3.4,8 C6.6,15 6.6,26 3.4,32", stroke: "rgba(176,92,4,.4)", "stroke-width": 0.9, fill: "none" }));
    g.appendChild(make("path", { d: "M-7,33 L7,33 L5.4,38 L-5.4,38 Z", fill: GOLD }));
    /* the little tassel */
    g.appendChild(make("path", { d: "M0,38 L0,47", stroke: GOLD, "stroke-width": 1.6, "stroke-linecap": "round" }));
    g.appendChild(make("circle", { cy: 50, r: 2.6, fill: GOLD2 }));
    g.appendChild(make("circle", { cy: -1, r: 3, fill: GOLD }));
    svg.appendChild(g);
    return svg;
  }

  /* ====================================================================
     Hanging jhallar: little fabric parasols with gold gota lace
     ==================================================================== */
  function parasol(colour, dark, drop, id) {
    const W = 56, H = drop + 64;
    const svg = svgEl("-28 0 " + W + " " + H, "");
    svg.setAttribute("width", W);
    svg.setAttribute("height", H);
    svg.appendChild(make("defs", {}, [grad("m5Par" + id, [[0, "#ffffff", 0.45], [0.35, colour], [1, dark]])]));
    svg.appendChild(make("path", { d: "M0,0 L0," + drop, stroke: "rgba(255,255,255,.3)", "stroke-width": 1.2 }));

    const g = make("g", { transform: "translate(0," + drop + ")" });
    /* the dome */
    g.appendChild(make("path", { d: "M-23,30 C-23,6 -12,-6 0,-6 C12,-6 23,6 23,30 Z", fill: "url(#m5Par" + id + ")" }));
    /* scalloped hem */
    let hem = "M-23,30 ";
    for (let x = -23; x < 23; x += 7.6) hem += "q3.8,7 7.6,0 ";
    g.appendChild(make("path", { d: hem, fill: dark, opacity: 0.9 }));
    /* gold gota lace band */
    g.appendChild(make("path", { d: "M-23,28 L23,28", stroke: GOLD, "stroke-width": 3.4 }));
    g.appendChild(make("path", { d: "M-23,24.6 L23,24.6", stroke: GOLD2, "stroke-width": 1.2, opacity: 0.85 }));
    /* fringe */
    for (let x = -19; x <= 19; x += 6.4) {
      g.appendChild(make("path", {
        d: "M" + x.toFixed(1) + ",33 L" + x.toFixed(1) + ",44",
        stroke: GOLD, "stroke-width": 1.6, "stroke-linecap": "round", opacity: 0.9,
      }));
    }
    /* the knob on top */
    g.appendChild(make("circle", { cy: -8, r: 3.6, fill: GOLD }));
    svg.appendChild(g);
    return svg;
  }

  /* ====================================================================
     The flower garland across the very top
     ==================================================================== */
  function garlandStrip(w, k) {
    const H = 88, vw = w / k;
    const svg = svgEl("0 0 " + vw + " " + H, "");
    svg.setAttribute("width", w);
    svg.setAttribute("height", (H * k).toFixed(1));
    w = vw;
    /* the rope it is strung on */
    svg.appendChild(make("rect", { x: 0, y: 0, width: w, height: 16, fill: "#2d6b45" }));

    const mix = [
      [ROSE, "#9c1f40"], [MARI, "#c2650c"], [CREAM, GOLD], [RED, "#6d0f1f"],
      [MARI2, "#b14f06"], [ROSE2, "#c23f63"], [MARI, "#c2650c"], [CREAM, GOLD],
    ];
    /* leaves first, so the flowers sit over them */
    for (let x = -6, i = 0; x < w + 20; x += 23, i++) {
      svg.appendChild(leafShape(x, 14 + (i % 3) * 7, i % 2 === 0));
    }
    /* two staggered rows of blooms */
    for (let row = 0; row < 2; row++) {
      const step = 26, off = row * 13;
      for (let x = off - 10, i = row; x < w + 24; x += step, i++) {
        const c = mix[i % mix.length];
        const r = 12 + ((i * 5) % 4);
        const g = bloom(r, c[0], c[1], i % 3 === 0 ? 6 : 8);
        g.setAttribute("transform", "translate(" + x.toFixed(1) + "," + (24 + row * 19 + ((i % 3) - 1) * 4).toFixed(1) + ")");
        svg.appendChild(g);
      }
    }
    return svg;
  }

  /* ====================================================================
     The mehndi cone. Its tip is the group's own (0,0), so it can be
     placed by the tip alone.
     ==================================================================== */
  function coneArt(rot, id) {
    const BODY = "M-25,-126 L-5,-6 Q0,1 5,-6 L25,-126 Z";
    const defs = make("defs", {}, [
      grad("m5Wrap" + id, [[0, "#fff1f7"], [0.3, "#f26a9d"], [0.62, "#d92a71"], [1, "#8d0f45"]]),
      grad("m5Mouth" + id, [[0, "#4a2208"], [1, "#2a1204"]], true),
      make("clipPath", { id: "m5Body" + id }, [make("path", { d: BODY })]),
    ]);
    const g = make("g", { transform: "rotate(" + rot + ")" });
    g.appendChild(make("ellipse", { cx: 0, cy: -126, rx: 25, ry: 8.5, fill: "url(#m5Mouth" + id + ")" }));
    g.appendChild(make("path", { d: BODY, fill: "url(#m5Wrap" + id + ")" }));

    const band = make("g", { "clip-path": "url(#m5Body" + id + ")" });
    for (let y = -118; y < -4; y += 19) {
      const t = (y + 126) / 126, hw = 25 * (1 - t) + 4 * t;
      band.appendChild(make("path", {
        d: "M" + (-hw - 4) + "," + y + " Q0," + (y + 7.5) + " " + (hw + 4) + "," + (y - 2.5),
        stroke: GOLD, "stroke-width": 2.1, fill: "none", opacity: 0.85,
      }));
      band.appendChild(make("path", {
        d: "M" + (-hw - 4) + "," + (y + 6) + " Q0," + (y + 13) + " " + (hw + 4) + "," + (y + 3.5),
        stroke: GOLD2, "stroke-width": 0.9, fill: "none", opacity: 0.6,
      }));
    }
    g.appendChild(band);
    g.appendChild(make("path", {
      d: "M-9,-120 Q-3,-62 -1,-7", stroke: "rgba(255,255,255,.5)", "stroke-width": 2.4, fill: "none",
      "clip-path": "url(#m5Body" + id + ")",
    }));
    g.appendChild(make("path", {
      d: "M14,-122 Q8,-62 3,-8", stroke: "rgba(90,6,42,.35)", "stroke-width": 3, fill: "none",
      "clip-path": "url(#m5Body" + id + ")",
    }));
    g.appendChild(make("ellipse", { cx: 0, cy: -126, rx: 25, ry: 8.5, fill: "none", stroke: GOLD, "stroke-width": 2 }));
    g.appendChild(make("path", { d: "M-4.6,-16 L-1.6,-1 Q0,1.6 1.6,-1 L4.6,-16 Z", fill: "#3b1c06" }));
    g.appendChild(make("circle", { cx: 0, cy: 1.5, r: 2.4, fill: "#4a2409" }));
    g.appendChild(make("circle", { cx: -0.8, cy: 0.6, r: 0.9, fill: "rgba(255,255,255,.45)" }));
    return [defs, g];
  }
  const coneSvg = (rot, id, viewBox) => svgEl(viewBox, "", coneArt(rot, id));

  /* ====================================================================
     The props on the floor
     ==================================================================== */
  function buildThaal() {
    const defs = make("defs", {}, [
      grad("m5Brass", [[0, GOLD2], [0.42, GOLD], [1, "#8c6416"]]),
      grad("m5BrassIn", [[0, "#c79a2e"], [0.5, "#f0cd6b"], [1, "#a97f1f"]], true),
    ]);
    const svg = svgEl("0 0 260 160", "", [defs]);
    svg.appendChild(make("ellipse", { cx: 130, cy: 136, rx: 112, ry: 18, fill: "rgba(90,45,0,.3)" }));
    svg.appendChild(make("ellipse", { cx: 130, cy: 112, rx: 120, ry: 44, fill: "url(#m5Brass)" }));
    svg.appendChild(make("ellipse", { cx: 130, cy: 108, rx: 108, ry: 37, fill: "url(#m5BrassIn)" }));
    svg.appendChild(make("ellipse", { cx: 130, cy: 108, rx: 94, ry: 30, fill: "none", stroke: "rgba(120,86,12,.5)", "stroke-width": 2 }));
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2;
      svg.appendChild(make("circle", {
        cx: (130 + Math.cos(a) * 101).toFixed(1), cy: (108 + Math.sin(a) * 33.5).toFixed(1),
        r: 1.9, fill: "rgba(255,248,214,.65)",
      }));
    }
    [[62, 104, "#1f8560", 1], [70, 110, "#d92a71", 2], [58, 114, GOLD, 3]].forEach(([cx, cy, c, k]) => {
      svg.appendChild(make("ellipse", { cx: cx, cy: cy, rx: 22 - k, ry: 8, fill: "none", stroke: c, "stroke-width": 4.5 }));
      svg.appendChild(make("ellipse", { cx: cx, cy: cy - 1.4, rx: 22 - k, ry: 8, fill: "none", stroke: "rgba(255,255,255,.4)", "stroke-width": 1.2 }));
    });
    const gj = make("g");
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const f = bloom(5.2, CREAM, GOLD2);
      f.setAttribute("transform",
        "translate(" + (196 + Math.cos(a) * 26).toFixed(1) + "," + (112 + Math.sin(a) * 10).toFixed(1) + ")");
      gj.appendChild(f);
    }
    svg.appendChild(gj);
    [[108, 96, -104], [150, 92, -74]].forEach(([x, y, r], i) => {
      const g = make("g", { transform: "translate(" + x + "," + y + ") scale(.42)" });
      coneArt(r, "t" + i).forEach((n) => g.appendChild(n));
      svg.appendChild(g);
    });
    svg.appendChild(make("circle", { cx: 228, cy: 96, r: 3, fill: "#fffdf0", class: "m5-glint" }));
    return svg;
  }

  function buildDholki() {
    const defs = make("defs", {}, [
      grad("m5Drum", [[0, "#3a9d6c"], [0.45, GREEN], [1, "#12492e"]], true),
      grad("m5Head", [[0, "#fff8ea"], [1, "#d9c49a"]], true),
      grad("m5Dup", [[0, "#f26a9d"], [0.5, MAGENTA], [1, "#7d0d3d"]], true),
    ]);
    const svg = svgEl("0 0 200 168", "", [defs]);
    svg.appendChild(make("ellipse", { cx: 100, cy: 152, rx: 78, ry: 11, fill: "rgba(90,45,0,.32)" }));
    svg.appendChild(make("path", {
      d: "M38,62 C26,92 26,116 38,146 L162,146 C174,116 174,92 162,62 Z", fill: "url(#m5Drum)",
    }));
    svg.appendChild(make("ellipse", { cx: 38, cy: 104, rx: 15, ry: 42, fill: "url(#m5Head)" }));
    svg.appendChild(make("ellipse", { cx: 38, cy: 104, rx: 15, ry: 42, fill: "none", stroke: "#b89a6a", "stroke-width": 2 }));
    svg.appendChild(make("ellipse", { cx: 162, cy: 104, rx: 15, ry: 42, fill: "#e9d6ae", opacity: 0.6 }));
    for (let i = 0; i < 7; i++) {
      const x = 50 + i * 17;
      svg.appendChild(make("path", {
        d: "M" + x + ",66 L" + (x + 9) + ",104 L" + x + ",142",
        stroke: GOLD, "stroke-width": 1.9, fill: "none", opacity: 0.8,
      }));
    }
    svg.appendChild(make("path", { d: "M44,66 Q100,56 156,66", stroke: MAGENTA, "stroke-width": 4, fill: "none" }));
    svg.appendChild(make("path", { d: "M44,142 Q100,152 156,142", stroke: MAGENTA, "stroke-width": 4, fill: "none" }));
    const dup = make("g", { class: "m5-dupatta" });
    dup.appendChild(make("path", {
      d: "M26,56 Q76,30 126,46 Q164,58 180,92 Q166,82 152,90 Q132,66 96,58 Q58,50 38,72 Q30,66 26,56 Z",
      fill: "url(#m5Dup)", opacity: 0.95,
    }));
    dup.appendChild(make("path", { d: "M34,58 Q80,38 124,52", stroke: GOLD2, "stroke-width": 1.8, fill: "none", opacity: 0.8 }));
    [[172, 88], [158, 86], [180, 94]].forEach(([x, y]) => dup.appendChild(make("circle", { cx: x, cy: y, r: 2.2, fill: GOLD })));
    svg.appendChild(dup);
    return svg;
  }

  /* two brass matkas tipped over, marigold pouring out of them */
  function buildMatkas() {
    const defs = make("defs", {}, [
      rgrad("m5Pot", [[0, "#fdeaa4"], [0.32, "#e2b63a"], [0.68, "#b2840f"], [1, "#6a4705"]]),
      rgrad("m5Pot2", [[0, "#f8e095"], [0.34, "#d4a526"], [0.72, "#9b7209"], [1, "#5c3c04"]]),
    ]);
    const svg = svgEl("0 0 232 172", "", [defs]);
    svg.appendChild(make("ellipse", { cx: 118, cy: 160, rx: 106, ry: 11, fill: "rgba(90,45,0,.32)" }));

    function pot(fill) {
      const g = make("g");
      g.appendChild(make("path", {
        d: "M0,-30 C-26,-30 -44,-12 -44,12 C-44,38 -24,56 0,56 C24,56 44,38 44,12 C44,-12 26,-30 0,-30 Z",
        fill: fill,
      }));
      /* neck and rim */
      g.appendChild(make("path", { d: "M-20,-28 L-23,-44 L23,-44 L20,-28 Z", fill: fill }));
      g.appendChild(make("ellipse", { cy: -44, rx: 23, ry: 8, fill: "#6a4705" }));
      g.appendChild(make("ellipse", { cy: -44, rx: 23, ry: 8, fill: "none", stroke: GOLD2, "stroke-width": 2.4 }));
      /* beaten bands and a highlight */
      g.appendChild(make("path", { d: "M-43,4 Q0,16 43,4", stroke: "rgba(120,80,4,.45)", "stroke-width": 2.6, fill: "none" }));
      g.appendChild(make("path", { d: "M-41,22 Q0,34 41,22", stroke: "rgba(120,80,4,.35)", "stroke-width": 2.2, fill: "none" }));
      g.appendChild(make("path", {
        d: "M-30,-12 Q-36,16 -20,40", stroke: "rgba(255,250,214,.5)", "stroke-width": 6,
        fill: "none", "stroke-linecap": "round",
      }));
      return g;
    }

    const a = pot("url(#m5Pot)");
    a.setAttribute("transform", "translate(160,92)");
    svg.appendChild(a);

    const b = pot("url(#m5Pot2)");
    b.setAttribute("transform", "translate(60,116) rotate(-102) scale(.86)");
    svg.appendChild(b);

    /* marigolds pouring out of the tipped one */
    const spill = [[98, 96], [114, 106], [130, 114], [108, 124], [90, 116], [126, 132],
                   [144, 126], [78, 130], [102, 140], [58, 142], [140, 144], [118, 150],
                   [84, 148], [66, 152], [156, 140]];
    spill.forEach(([x, y], i) => {
      const f = bloom(11 + (i % 3) * 1.5,
        i % 4 === 3 ? MAGENTA : (i % 2 ? MARI2 : MARI),
        i % 4 === 3 ? "#7d0d3b" : "#b14f06");
      f.setAttribute("transform", "translate(" + x + "," + y + ")");
      svg.appendChild(f);
    });
    return svg;
  }

  /* a phulkari mirror-work umbrella */
  function buildUmbrella() {
    const svg = svgEl("0 0 160 214", "");
    const segs = [RED, "#f2c01d", GREEN, "#d8322c", "#f2c01d", GREEN];
    const CX = 80, CY = 112, RX = 66, RY = 90;
    const P = (t) => [(CX + RX * Math.cos(t)).toFixed(2), (CY - RY * Math.sin(t)).toFixed(2)];

    svg.appendChild(make("ellipse", { cx: CX, cy: 204, rx: 30, ry: 7, fill: "rgba(90,45,0,.3)" }));
    svg.appendChild(make("path", { d: "M80,30 L80,202", stroke: "#8a5a22", "stroke-width": 5, "stroke-linecap": "round" }));

    /* the canopy, cut into coloured panels from the hub outwards */
    const n = segs.length;
    for (let i = 0; i < n; i++) {
      const t1 = Math.PI - (i * Math.PI) / n, t2 = Math.PI - ((i + 1) * Math.PI) / n;
      const a1 = P(t1), a2 = P(t2);
      svg.appendChild(make("path", {
        d: "M" + CX + "," + CY + " L" + a1[0] + "," + a1[1] +
           " A" + RX + "," + RY + " 0 0 1 " + a2[0] + "," + a2[1] + " Z",
        fill: segs[i],
      }));
      svg.appendChild(make("path", {
        d: "M" + CX + "," + CY + " L" + a1[0] + "," + a1[1],
        stroke: "rgba(0,0,0,.28)", "stroke-width": 1.3,
      }));
    }
    /* a soft sheen over the whole canopy */
    svg.appendChild(make("path", {
      d: "M14,112 A66,90 0 0 1 146,112 Z",
      fill: "url(#m5UmbSheen)", "pointer-events": "none",
    }));
    svg.insertBefore(make("defs", {}, [
      grad("m5UmbSheen", [[0, "#ffffff", 0.34], [0.45, "#ffffff", 0.05], [1, "#000000", 0.18]], true),
    ]), svg.firstChild);

    /* the scalloped hem */
    let hem = "M14,112 ";
    for (let x = 14; x < 146; x += 11) hem += "q5.5,11 11,0 ";
    svg.appendChild(make("path", { d: hem + "Z", fill: "#b3121f" }));
    svg.appendChild(make("path", { d: "M14,112 L146,112", stroke: GOLD, "stroke-width": 4.6 }));
    svg.appendChild(make("path", { d: "M14,107.4 L146,107.4", stroke: GOLD2, "stroke-width": 1.4, opacity: 0.85 }));

    /* mirror work and fringe */
    [[42, 82], [80, 66], [118, 82], [60, 98], [100, 98], [80, 96]].forEach(([x, y], i) => {
      svg.appendChild(make("circle", { cx: x, cy: y, r: 4.8, fill: "none", stroke: GOLD, "stroke-width": 1.8 }));
      const m = make("circle", { cx: x, cy: y, r: 2.7, fill: "#fffdf0", class: "m5-glint" });
      m.style.animationDelay = (i * 0.8).toFixed(1) + "s";
      svg.appendChild(m);
    });
    for (let x = 20; x <= 142; x += 10.2) {
      svg.appendChild(make("path", {
        d: "M" + x.toFixed(1) + ",122 L" + x.toFixed(1) + "," + (138 + ((x | 0) % 3) * 3),
        stroke: MAGENTA, "stroke-width": 2.4, "stroke-linecap": "round",
      }));
    }
    svg.appendChild(make("circle", { cx: CX, cy: 24, r: 5.5, fill: GOLD }));
    svg.appendChild(make("circle", { cx: CX, cy: CY, r: 5, fill: "#8a5a22" }));
    return svg;
  }

  /* ====================================================================
     The card: corner henna, and a mehndi hand where the letter starts
     ==================================================================== */
  function cornerSvg() {
    const s = svgEl("0 0 100 100", "m5-corner");
    const ink = { stroke: "currentColor", fill: "none", "stroke-linecap": "round" };
    const add = (d, w, op) => s.appendChild(make("path",
      Object.assign({}, ink, { d: d, "stroke-width": w, opacity: op === undefined ? 0.75 : op })));
    add("M4,58 C4,26 26,4 58,4", 1.6, 0.8);
    add("M10,58 C10,30 30,10 58,10", 0.9, 0.5);
    add("M26,46 C18,34 24,22 36,22 C48,22 54,32 48,42 C44,49 34,50 30,44 C28,40 31,36 35,37", 1.5, 0.85);
    add("M33,41 C32,37 35,34 38,35", 1, 0.55);
    add("M58,7 q9,2 11,10 q-9,0 -11,-10 z", 1.2, 0.7);
    add("M7,70 q2,9 10,11 q0,-9 -10,-11 z", 1.2, 0.7);
    add("M48,16 C54,14 60,17 62,22", 1, 0.5);
    const lily = make("g", { transform: "translate(21,78)" });
    for (let i = 0; i < 6; i++) {
      lily.appendChild(make("path", Object.assign({}, ink, {
        d: "M0,0 C-4,-7 -3,-15 0,-19 C3,-15 4,-7 0,0 Z",
        "stroke-width": 1.2, opacity: 0.72, transform: "rotate(" + i * 60 + ")",
      })));
    }
    lily.appendChild(make("circle", { r: 2, fill: "currentColor", opacity: 0.6 }));
    s.appendChild(lily);
    [[62, 32], [70, 44], [44, 60], [56, 52]].forEach(([x, y]) =>
      s.appendChild(make("circle", { cx: x, cy: y, r: 1.7, fill: "currentColor", opacity: 0.55 })));
    return s;
  }

  /* a slim paisley-and-vine rule, in place of anything figurative */
  function paisleyRule() {
    const s = svgEl("0 0 300 64", "");
    const ink = { stroke: "currentColor", fill: "none", "stroke-linecap": "round" };
    const line = (a) => s.appendChild(make("path", Object.assign({}, ink, a)));
    const dot = (x, y, r, op) => s.appendChild(make("circle",
      { cx: x, cy: y, r: r, fill: "currentColor", opacity: op }));

    /* one half, then the same again mirrored about the middle */
    const half = make("g");
    const put = (a) => half.appendChild(make("path", Object.assign({}, ink, a)));
    /* the vine */
    put({ d: "M150,32 C128,32 112,30 96,26", "stroke-width": 1.5, opacity: 0.75 });
    put({ d: "M96,26 C78,21 66,24 58,32", "stroke-width": 1.5, opacity: 0.75 });
    /* the paisley at the end of it */
    put({ d: "M58,32 C46,20 50,6 64,6 C78,6 86,18 78,30 C72,39 60,40 56,33 C53,28 57,23 62,24",
          "stroke-width": 1.6, opacity: 0.85 });
    put({ d: "M61,29 C60,25 63,22 66,23", "stroke-width": 1, opacity: 0.55 });
    /* small buds along the vine */
    put({ d: "M118,29 q7,-9 15,-6 q-5,9 -15,6 z", "stroke-width": 1.2, opacity: 0.7 });
    put({ d: "M92,24 q2,-10 10,-12 q1,10 -10,12 z", "stroke-width": 1.2, opacity: 0.7 });
    put({ d: "M74,36 q9,2 11,10 q-9,0 -11,-10 z", "stroke-width": 1.2, opacity: 0.6 });
    half.appendChild(make("circle", { cx: 110, cy: 38, r: 1.8, fill: "currentColor", opacity: 0.55 }));
    half.appendChild(make("circle", { cx: 131, cy: 37, r: 1.5, fill: "currentColor", opacity: 0.45 }));
    s.appendChild(half);

    const mirror = half.cloneNode(true);
    mirror.setAttribute("transform", "translate(300,0) scale(-1,1)");
    s.appendChild(mirror);

    /* a small lily at the centre, the way the other months mark a break */
    const c = make("g", { transform: "translate(150,32)" });
    for (let i = 0; i < 6; i++) {
      c.appendChild(make("path", Object.assign({}, ink, {
        d: "M0,-4 C-4,-10 -3,-17 0,-21 C3,-17 4,-10 0,-4 Z",
        "stroke-width": 1.3, opacity: 0.8, transform: "rotate(" + i * 60 + ")",
      })));
    }
    c.appendChild(make("circle", { r: 2.6, fill: "currentColor", opacity: 0.8 }));
    s.appendChild(c);
    dot(150, 54, 1.6, 0.45);
    return s;
  }

  /* ====================================================================
     Petals at the end
     ==================================================================== */
  function petalSvg(kind) {
    if (kind === 0) {
      return svgEl("0 0 30 26", "", [
        make("path", { d: "M15,1 C26,4 30,14 24,22 C18,28 6,26 2,18 C-1,11 5,2 15,1 Z", fill: ROSE2 }),
        make("path", { d: "M14,4 C20,9 22,16 20,22", stroke: "rgba(255,255,255,.5)", "stroke-width": 1.2, fill: "none" }),
      ]);
    }
    if (kind === 1) {
      const g = svgEl("-14 -14 28 28", "");
      g.appendChild(bloom(9, CREAM, GOLD2));
      return g;
    }
    return svgEl("0 0 28 24", "", [
      make("path", { d: "M14,1 C24,5 27,14 20,21 C13,26 3,22 1,14 C0,7 6,2 14,1 Z", fill: MARI, opacity: 0.92 }),
    ]);
  }

  /* ====================================================================
     Build + run
     ==================================================================== */
  let built = false;
  let writing = null;
  let wired = false;

  function init() {
    const data = (typeof MONTH5 !== "undefined" && MONTH5) || {};
    const scene = document.getElementById("scene-mehndi");
    if (!scene) return;

    const curtains = document.getElementById("m5-curtains");
    const strands = document.getElementById("m5-strands");
    const lights = document.getElementById("m5-lights");
    const jhallar = document.getElementById("m5-jhallar");
    const garland = document.getElementById("m5-garland");
    const matkas = document.getElementById("m5-matkas");
    const umbrella = document.getElementById("m5-umbrella");
    const thaal = document.getElementById("m5-thaal");
    const dholki = document.getElementById("m5-dholki");
    const pick = document.getElementById("m5-pick");
    const frame = document.getElementById("m5-frame");
    const title = document.getElementById("m5-card-title");
    const motif = document.getElementById("m5-motif");
    const hint = document.getElementById("m5-hint");
    const invite = document.getElementById("m5-invite");
    const skip = document.getElementById("m5-skip");
    const followBtn = document.getElementById("m5-follow");
    const body = document.getElementById("m5-body");
    const sheet = document.getElementById("m5-written");
    const cone = document.getElementById("m5-cone");
    const fly = document.getElementById("m5-fly");
    const petals = document.getElementById("m5-petals");
    const photos = document.getElementById("m5-photos");
    const sides = document.getElementById("m5-sides");
    const endRow = document.getElementById("m5-end");
    const closeBtn = document.getElementById("m5-close");
    const more = document.getElementById("m5-more");
    const veil = document.getElementById("m5-veil");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let canScroll = false;

    /* ---------- the things that are made once ---------- */
    if (!built) {
      title.textContent = data.cardTitle || "for my zany";
      hint.textContent = data.hint || "tap the mehndi cone";
      skip.textContent = data.skip || "show it all";

      ["tl", "tr", "bl", "br"].forEach((c) => {
        const s = cornerSvg();
        s.classList.add("m5-corner--" + c);
        frame.appendChild(s);
      });
      motif.appendChild(paisleyRule());

      /* the letter -- one span per character so each can ink in */
      const paras = (data.letter || []).slice();
      if (data.signoff) paras.push({ sign: true, text: data.signoff });
      paras.forEach((entry) => {
        const isSign = typeof entry === "object";
        const text = isSign ? entry.text : entry;
        const p = document.createElement("p");
        if (isSign) p.className = "m5-sign";
        for (const ch of text) {
          if (ch === "\n") { p.appendChild(document.createElement("br")); continue; }
          const s = document.createElement("span");
          s.className = "m5-ch";
          s.textContent = ch;
          p.appendChild(s);
        }
        sheet.appendChild(p);
      });

      /* A taped print: the photo, a strip of washi and a caption under it. */
      function print(shot, cls) {
        const fig = document.createElement("figure");
        fig.className = "m5-photo " + cls;
        const img = document.createElement("img");
        img.src = shot.src;
        img.alt = shot.alt || "";
        img.decoding = "async";
        fig.appendChild(img);
        if (shot.caption) {
          const cap = document.createElement("figcaption");
          cap.textContent = shot.caption;
          fig.appendChild(cap);
        }
        return fig;
      }

      /* The pair goes up in the margins, one each side of the letter. A
         phone has no margins, so the same two are also built into the foot
         of the letter and CSS shows whichever fits. */
      const pair = (data.sidePhotos || []).filter((x) => x && x.src);
      sides.replaceChildren();
      pair.forEach((shot, i) => sides.appendChild(print(shot, "m5-photo--" + (i === 0 ? "l" : "r"))));

      photos.replaceChildren();
      pair.forEach((shot, i) => {
        const f = print(shot, "m5-photo--" + (i === 0 ? "l" : "r"));
        f.classList.add("m5-photo--spare");
        photos.appendChild(f);
      });
      if (data.photo && data.photo.src) photos.appendChild(print(data.photo, "m5-photo--mid"));

      closeBtn.textContent = data.close || "\u2190 back to the months";

      const hand = document.createElement("div");
      hand.className = "m5-hand";
      hand.appendChild(coneSvg(29, "w", "-26 -128 150 150"));
      cone.appendChild(hand);

      const fhand = document.createElement("div");
      fhand.className = "m5-hand";
      fhand.appendChild(coneSvg(29, "f", "-26 -128 150 150"));
      fly.appendChild(fhand);

      pick.appendChild(coneSvg(13, "p", "-42 -140 116 158"));
      thaal.appendChild(buildThaal());
      dholki.appendChild(buildDholki());
      matkas.appendChild(buildMatkas());
      umbrella.appendChild(buildUmbrella());

      built = true;
    }

    /* ---------- the decor that depends on the width ---------- */
    let lastW = 0, tries = 0;
    function dress() {
      /* the scene is still display:none the first time through, so give it
         a frame to be laid out before anything is measured */
      const w = Math.round(scene.clientWidth || 0);
      if (!w) {
        if (tries++ < 90) requestAnimationFrame(dress);
        return;
      }
      tries = 0;
      if (w === lastW) return;
      lastW = w;

      const tall = window.innerHeight || 800;
      /* the top band shrinks on a phone so the letter starts higher up */
      const band = w < 760 ? 0.7 : 1;
      const panels = dressCurtains(curtains, w);
      const pw = w / panels;

      /* a marigold strand on every other seam */
      strands.replaceChildren();
      for (let i = 1; i < panels; i += 2) {
        const len = Math.round(tall * (0.46 + 0.22 * ((i * 7) % 3) / 2));
        const d = document.createElement("div");
        d.className = "m5-strand";
        d.style.left = (i * pw - 15).toFixed(1) + "px";
        d.style.animationDelay = ((i % 5) * 0.7).toFixed(1) + "s";
        d.style.animationDuration = (6.4 + (i % 4) * 0.7).toFixed(1) + "s";
        d.appendChild(marigoldStrand(len, i));
        strands.appendChild(d);
      }

      lights.replaceChildren(lightGrid(w, Math.round(tall * (w < 760 ? 0.34 : 0.4))));
      garland.replaceChildren(garlandStrip(w, band));

      /* the jhallar hang just under the garland */
      jhallar.replaceChildren();
      const JC = [["#f0588f", "#a8114b"], [ORANGE, "#a84608"], [TEAL, "#0a5058"], [RED, "#6d0f1f"]];
      const step = w < 760 ? 72 : 108;
      const jn = Math.max(3, Math.round(w / step));
      for (let i = 0; i < jn; i++) {
        const c = JC[i % JC.length];
        const drop = 20 + ((i * 5) % 4) * 12;
        const d = document.createElement("div");
        d.className = "m5-hang";
        d.style.left = ((i + 0.5) * (w / jn) - 28 * band).toFixed(1) + "px";
        d.style.top = (62 * band).toFixed(0) + "px";
        d.style.width = (56 * band).toFixed(1) + "px";
        d.style.animationDelay = ((i % 6) * 0.55).toFixed(2) + "s";
        d.style.animationDuration = (4.2 + (i % 3) * 0.8).toFixed(1) + "s";
        /* a lantern now and then, so the row isn't all parasols */
        const isLamp = i % 4 === 2;
        const ps = isLamp ? lantern(drop + 10, i) : parasol(c[0], c[1], drop, i);
        const pw2 = (isLamp ? 44 : 56) * band;
        ps.setAttribute("width", pw2.toFixed(1));
        ps.setAttribute("height", ((drop + (isLamp ? 72 : 64)) * band).toFixed(1));
        d.style.width = pw2.toFixed(1) + "px";
        d.appendChild(ps);
        jhallar.appendChild(d);
      }
    }
    dress();

    let rz;
    window.addEventListener("resize", () => {
      clearTimeout(rz);
      rz = setTimeout(() => { dress(); if (writing) writing.remeasure(); }, 220);
    });

    /* ---------- back to the start ---------- */
    if (writing) writing.stop();
    writing = null;
    sheet.classList.remove("is-done");
    sheet.querySelectorAll(".m5-ch").forEach((s) => s.classList.remove("is-in"));
    photos.hidden = true;
    sides.hidden = true;
    endRow.hidden = true;
    followBtn.hidden = true;
    body.hidden = true;
    invite.hidden = false;
    invite.classList.remove("is-gone");
    cone.hidden = true;
    fly.hidden = true;
    skip.hidden = true;
    more.hidden = true;
    veil.hidden = true;
    pick.disabled = false;
    petals.replaceChildren();
    canScroll = false;
    window.scrollTo(0, 0);

    /* ---------- "there's more" ---------- */
    function updateMore() {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const show = canScroll && room > 60 && window.scrollY < 40;
      more.hidden = !show;
      veil.hidden = !show;
    }
    if (!wired) {
      window.addEventListener("scroll", function () {
        if (document.body.classList.contains("reading-m5")) updateMore();
      }, { passive: true });
      wired = true;
    }

    /* ---------- the writing ---------- */
    const chars = Array.prototype.slice.call(sheet.querySelectorAll(".m5-ch"));

    /* which paragraph each character belongs to, so the cone can rest for a
       beat at the end of one before starting the next */
    const paraOf = chars.map(function (el) {
      let n = 0, p = el.parentNode;
      while ((p = p.previousElementSibling)) n++;
      return n;
    });

    function measure() {
      const pts = new Array(chars.length);
      for (let i = 0; i < chars.length; i++) {
        const el = chars[i];
        pts[i] = { x: el.offsetLeft + el.offsetWidth * 0.86, y: el.offsetTop, h: el.offsetHeight };
      }
      let line = 0;
      for (let i = 0; i < pts.length; i++) {
        if (i && pts[i].y > pts[i - 1].y + 2) line++;
        pts[i].line = line;
        pts[i].para = paraOf[i];
      }
      return pts;
    }

    function run() {
      let pts = measure();
      /* where the letter sits in the document, so the page can follow along */
      let docTop = body.getBoundingClientRect().top + window.scrollY;
      let i = 0, nextAt = 0, stopped = false, raf = 0;
      let cx = pts.length ? pts[0].x : 0;
      let cy = pts.length ? pts[0].y + pts[0].h * 0.78 : 0;

      function place() {
        cone.style.transform = "translate(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px)";
      }
      place();

      /* ---------------- following the writing ----------------
         The page used to creep down on every line, which is miserable to
         read. Now it holds still until the line being written drops into
         the bottom quarter of the window, then eases it back up to the
         middle in one slow move and holds again. And the moment she
         scrolls herself, it lets go completely until she asks for it back. */
      let following = true;
      let glide = 0;            /* the rAF of a scroll in progress */
      let lastTarget = -1;

      function stopGlide() {
        if (glide) { cancelAnimationFrame(glide); glide = 0; }
      }

      /* Our own easing. Every scroll here says "instant" on purpose: the
         page sets `scroll-behavior: smooth` in CSS, and "auto" would hand
         the job back to that, which restarts from scratch on every frame
         and barely moves. Instant per frame + this curve is the smooth one. */
      function glideTo(y, ms) {
        stopGlide();
        const from = window.scrollY;
        const dist = y - from;
        if (Math.abs(dist) < 2) return;
        if (reduce) { window.scrollTo({ top: y, behavior: "instant" }); return; }
        const t0 = performance.now();
        const dur = ms || 900;
        (function step(now) {
          const k = Math.min(1, (now - t0) / dur);
          /* ease in and out, so it starts and lands softly */
          const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          window.scrollTo({ top: from + dist * e, behavior: "instant" });
          if (k < 1) glide = requestAnimationFrame(step);
          else glide = 0;
        })(t0);
      }

      /* where the page would have to sit for the given point to be at the
         comfortable reading height, a little above the middle */
      function restFor(p) {
        const docY = docTop + p.y + p.h;
        return Math.max(0, Math.min(
          document.documentElement.scrollHeight - window.innerHeight,
          docY - window.innerHeight * 0.52
        ));
      }

      function follow(p) {
        if (!following) { updateFollowBtn(); return; }
        const inView = docTop + p.y + p.h - window.scrollY;
        /* only when it has sunk into the bottom quarter, or scrolled off
           the top entirely -- otherwise leave the page exactly where it is */
        if (inView < window.innerHeight * 0.78 && inView > 80) return;
        const target = Math.round(restFor(p));
        if (Math.abs(target - lastTarget) < 4) return;
        lastTarget = target;
        glideTo(target, 950);
      }

      /* ---- she takes over ----
         Only her own gestures count. A programmatic scroll fires `scroll`
         too, so that event is no use as the signal here. */
      function release() {
        if (!following || stopped) return;
        following = false;
        stopGlide();
        updateFollowBtn();
      }
      function resume() {
        if (stopped) return;
        following = true;
        lastTarget = -1;
        if (i < pts.length) glideTo(Math.round(restFor(pts[i])), 800);
        updateFollowBtn();
      }

      function atTheWriting() {
        if (i >= pts.length) return true;
        return Math.abs(window.scrollY - restFor(pts[i])) < window.innerHeight * 0.3;
      }

      function updateFollowBtn() {
        followBtn.hidden = stopped || following || atTheWriting();
      }

      const onGesture = release;
      const onKey = function (e) {
        if (/^(Arrow|Page|Home|End| )/.test(e.key) || e.key === " ") release();
      };
      window.addEventListener("wheel", onGesture, { passive: true });
      window.addEventListener("touchmove", onGesture, { passive: true });
      window.addEventListener("keydown", onKey);
      /* while she is reading on her own, keep an eye on whether she has
         caught back up, so the button can get out of the way */
      window.addEventListener("scroll", updateFollowBtn, { passive: true });
      followBtn.onclick = resume;

      function letGo() {
        window.removeEventListener("wheel", onGesture);
        window.removeEventListener("touchmove", onGesture);
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("scroll", updateFollowBtn);
        followBtn.onclick = null;
        followBtn.hidden = true;
        stopGlide();
      }

      function finish() {
        stopped = true;
        cancelAnimationFrame(raf);
        letGo();            /* done: no more moving the page under her */
        sheet.classList.add("is-done");
        skip.hidden = true;
        showEnding();
        canScroll = true;
        updateMore();
        rain();
        putBack();
      }

      function frame(ts) {
        if (stopped) return;
        if (!nextAt) nextAt = ts;

        let guard = 0;
        while (i < chars.length && ts >= nextAt && guard++ < 40) {
          const here = pts[i];
          chars[i].classList.add("is-in");
          const t = chars[i].textContent;
          /* paced to be read along with, not raced through */
          let d = PACE;
          if (t === "." || t === "!" || t === "?") d += 150;
          else if (t === "," || t === ";" || t === ":") d += 60;
          i++;
          if (i < chars.length) {
            if (pts[i].para !== here.para) d += 700;   /* a breath between paragraphs */
            if (pts[i].line !== here.line) { d += 150; follow(pts[i]); }
          }
          nextAt += d;
        }
        if (i >= chars.length) { finish(); return; }

        const p = pts[i];
        const tx = p.x, ty = p.y + p.h * 0.78;
        cx += (tx - cx) * 0.5;
        cy += (ty - cy) * 0.5;
        place();
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);

      return {
        stop: function () { stopped = true; cancelAnimationFrame(raf); letGo(); },
        remeasure: function () {
          pts = measure();
          docTop = body.getBoundingClientRect().top + window.scrollY;
          if (pts.length && i < pts.length) {
            cx = pts[i].x; cy = pts[i].y + pts[i].h * 0.78; place();
          }
        },
        all: function () {
          stopped = true;
          cancelAnimationFrame(raf);
          letGo();
          for (let k = i; k < chars.length; k++) chars[k].classList.add("is-in");
          sheet.classList.add("is-done");
          skip.hidden = true;
          showEnding();
          window.scrollTo({ top: 0, behavior: "auto" });
          canScroll = true;
          updateMore();
          rain();
          putBack();
        },
      };
    }

    /* The photo and the way out appear together once the letter is whole,
       so the last thing under the words is her face and a door. */
    function showEnding() {
      if (photos.childElementCount) photos.hidden = false;
      endRow.hidden = false;
    }

    /* The prints in the margins go up as soon as she starts reading, so they
       keep her company down the whole letter rather than waiting at the end. */
    function showSides() {
      if (sides.childElementCount) sides.hidden = false;
    }

    /* ---------- the cone leaves the thaal, and comes back ---------- */
    function at(el, fx, fy) {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width * fx, y: r.top + r.height * fy };
    }

    function begin() {
      if (writing) return;
      pick.disabled = true;
      skip.hidden = false;
      showSides();
      /* the card grows to hold the whole letter; the page scrolls from here */
      invite.hidden = true;
      body.hidden = false;
      cone.hidden = false;

      const from = at(pick, 0.5, 0.12);
      writing = { stop: function () {}, remeasure: function () {}, all: function () {} };

      if (reduce) { writing = run(); return; }

      fly.hidden = false;
      fly.style.transition = "none";
      fly.style.transform = "translate(" + from.x + "px," + from.y + "px) scale(1.1)";
      requestAnimationFrame(function () {
        const r = cone.getBoundingClientRect();
        fly.style.transition = "";
        fly.style.transform = "translate(" + r.left + "px," + r.top + "px) scale(1)";
      });
      setTimeout(function () {
        fly.hidden = true;
        writing = run();
      }, 1000);
    }

    function putBack() {
      if (reduce) return;
      const r = cone.getBoundingClientRect();
      const to = at(pick, 0.5, 0.12);
      fly.hidden = false;
      fly.style.transition = "none";
      fly.style.transform = "translate(" + r.left + "px," + r.top + "px) scale(1)";
      cone.hidden = true;
      requestAnimationFrame(function () {
        fly.style.transition = "";
        fly.style.transform = "translate(" + to.x + "px," + to.y + "px) scale(1.1)";
      });
      setTimeout(function () { fly.hidden = true; pick.disabled = false; }, 1100);
    }

    /* ---------- rose, motia and marigold, drifting down ---------- */
    function rain() {
      if (reduce) return;
      for (let i = 0; i < 20; i++) {
        const d = document.createElement("div");
        d.className = "m5-petal";
        d.style.width = rnd(16, 32).toFixed(0) + "px";
        d.style.left = rnd(2, 96).toFixed(1) + "%";
        d.style.setProperty("--dx", rnd(-80, 80).toFixed(0) + "px");
        d.style.setProperty("--dr", rnd(220, 760).toFixed(0) + "deg");
        d.style.animationDuration = rnd(5.5, 9).toFixed(1) + "s";
        d.style.animationDelay = rnd(0, 2.6).toFixed(1) + "s";
        d.appendChild(petalSvg(i % 3));
        petals.appendChild(d);
      }
      setTimeout(function () { petals.replaceChildren(); }, 13000);
    }

    /* Each open closes over its own state, so the handlers are re-pointed
       rather than added -- onclick replaces, addEventListener would stack. */
    /* Three ways in: the cone, the tray it stands on, and the line of text
       in the card. All of them are easy to hit on a phone. */
    pick.onclick = begin;
    document.querySelector(".m5-thaal-wrap").onclick = begin;
    hint.onclick = begin;
    skip.onclick = function () { if (writing) writing.all(); };
    /* the same door as the link up top, put where she finishes reading */
    closeBtn.onclick = function () {
      const back = document.getElementById("back-to-shelf");
      if (back) back.click();
    };
    more.onclick = function () {
      window.scrollTo({ top: window.innerHeight * 0.78, behavior: "smooth" });
    };
  }

  window.initMehndi = init;
})();
