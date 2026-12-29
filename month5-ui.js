/* ============================================================================
   MONTH FIVE — the mehndi night.

   The site's own ground stays underneath; everything here is decor laid on top
   of it: a draped canopy, a few hanging flower strings, diyas with live
   flames, a thaal and a dholki.

   She taps the cone on the thaal. It lifts off, flies to the card, and then
   writes the letter -- the tip sitting exactly where the next letter inks in,
   wobbling as it goes, pausing at the end of each line and flicking across to
   the next. Content lives in month5.js.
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
  function grad(id, stops, vertical, extra) {
    const a = { id: id, x1: "0", y1: "0", x2: vertical ? "0" : "1", y2: vertical ? "1" : "0" };
    for (const k in extra || {}) a[k] = extra[k];
    return make("linearGradient", a,
      stops.map(([o, c, op]) => make("stop", op === undefined
        ? { offset: o, "stop-color": c }
        : { offset: o, "stop-color": c, "stop-opacity": op })));
  }
  function rgrad(id, stops) {
    return make("radialGradient", { id: id },
      stops.map(([o, c, op]) => make("stop", { offset: o, "stop-color": c, "stop-opacity": op === undefined ? 1 : op })));
  }
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* --- palette, kept in step with the stylesheet ---------------------- */
  const GREEN = "#0e4a34", GREEN2 = "#15664a", GREEN3 = "#1f8560", LEAF = "#2e9c6e";
  const MAG = "#ad1457", MAG2 = "#d92a71", MAG3 = "#f26a9d";
  const HENNA = "#5c2e0c", HENNA2 = "#7d4418";
  const GOLD = "#e3b23c", GOLD2 = "#f7dd9a";
  const MARI = "#f2951f";
  const CREAM = "#fdf4e4";

  /* ====================================================================
     A marigold / rose / jasmine, small, for the hanging strings
     ==================================================================== */
  function bloom(r, petal, heart) {
    const g = make("g");
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI * 2) / 8;
      g.appendChild(make("ellipse", {
        cx: (Math.cos(a) * r * 0.46).toFixed(2),
        cy: (Math.sin(a) * r * 0.46).toFixed(2),
        rx: (r * 0.56).toFixed(2), ry: (r * 0.4).toFixed(2),
        transform: "rotate(" + ((a * 180) / Math.PI).toFixed(1) + " " +
          (Math.cos(a) * r * 0.46).toFixed(2) + " " + (Math.sin(a) * r * 0.46).toFixed(2) + ")",
        fill: petal, opacity: 0.93,
      }));
    }
    g.appendChild(make("circle", { r: (r * 0.42).toFixed(2), fill: heart }));
    return g;
  }

  /* ====================================================================
     The canopy: two rows of dupatta swags, gold valance, tassels, mirrors
     ==================================================================== */
  function buildCanopy(w) {
    const H = 158;
    const defs = make("defs", {}, [
      grad("m5GreenDrape", [[0, "#1b7554"], [0.45, GREEN2], [1, "#0a3a28"]], true),
      grad("m5MagDrape", [[0, "#e3498a"], [0.5, MAG], [1, "#780d3b"]], true),
      grad("m5Val", [[0, GOLD2], [0.4, GOLD], [1, "#9c7420"]], true),
    ]);
    const svg = svgEl("0 0 " + w + " " + H, "m5-canopy-svg", [defs]);
    svg.setAttribute("width", w);
    svg.setAttribute("height", H);

    const n = Math.max(3, Math.round(w / 210));
    const sw = w / n;

    /* back row — magenta, deeper, offset half a swag */
    const back = make("g", { opacity: "0.95" });
    for (let i = -1; i <= n; i++) {
      const x0 = i * sw + sw / 2, x1 = x0 + sw, xm = (x0 + x1) / 2;
      back.appendChild(make("path", {
        d: "M" + x0 + ",0 L" + x1 + ",0 L" + x1 + ",6 Q" + xm + "," + (H * 0.74) + " " + x0 + ",6 Z",
        fill: "url(#m5MagDrape)",
      }));
    }
    svg.appendChild(back);

    /* front row — bottle green, with folds and mirror work */
    const front = make("g");
    for (let i = 0; i < n; i++) {
      const x0 = i * sw, x1 = x0 + sw, xm = (x0 + x1) / 2, sag = H * 0.56;
      front.appendChild(make("path", {
        d: "M" + x0 + ",0 L" + x1 + ",0 L" + x1 + ",5 Q" + xm + "," + sag + " " + x0 + ",5 Z",
        fill: "url(#m5GreenDrape)",
      }));
      /* folds */
      for (let f = 1; f <= 3; f++) {
        const t = f / 4;
        const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * xm + t * t * x1;
        const by = (1 - t) * (1 - t) * 5 + 2 * (1 - t) * t * sag + t * t * 5;
        front.appendChild(make("path", {
          d: "M" + xm.toFixed(1) + ",2 Q" + ((xm + bx) / 2).toFixed(1) + "," + (by * 0.45).toFixed(1) +
             " " + bx.toFixed(1) + "," + by.toFixed(1),
          stroke: "rgba(255,255,255,.16)", "stroke-width": "1.4", fill: "none",
        }));
      }
      /* mirror-work discs along the curve */
      [0.3, 0.5, 0.7].forEach((t, k) => {
        const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * xm + t * t * x1;
        const by = (1 - t) * (1 - t) * 5 + 2 * (1 - t) * t * sag + t * t * 5;
        const m = make("g", { transform: "translate(" + bx.toFixed(1) + "," + (by - 13).toFixed(1) + ")" });
        m.appendChild(make("circle", { r: 5.2, fill: "none", stroke: GOLD, "stroke-width": 1.6 }));
        m.appendChild(make("circle", { r: 3.2, fill: "#fffbe9", opacity: 0.5 }));
        const s = make("circle", { r: 2, fill: "#fff", class: "m5-glint" });
        s.style.animationDelay = (((i * 3 + k) % 7) * 0.7).toFixed(2) + "s";
        m.appendChild(s);
        front.appendChild(m);
      });
      /* gold tassel at the junction */
      const tx = x0;
      const tas = make("g", { transform: "translate(" + tx + ",2)" });
      tas.appendChild(make("path", { d: "M-7,0 L7,0 L5,11 L-5,11 Z", fill: "url(#m5Val)" }));
      [-4, 0, 4].forEach((o) => tas.appendChild(make("path", {
        d: "M" + o + ",11 L" + (o * 1.35) + ",30", stroke: GOLD, "stroke-width": 1.6, "stroke-linecap": "round",
      })));
      tas.appendChild(make("circle", { cy: 32, r: 3, fill: GOLD2 }));
      front.appendChild(tas);
    }
    svg.appendChild(front);

    /* the valance strip the whole thing hangs from */
    svg.appendChild(make("rect", { x: 0, y: 0, width: w, height: 13, fill: "url(#m5Val)" }));
    svg.appendChild(make("rect", { x: 0, y: 12, width: w, height: 2, fill: "rgba(0,0,0,.28)" }));

    return svg;
  }

  /* ====================================================================
     Fairy lights: a sagging wire with small twinkling bulbs
     ==================================================================== */
  function buildLights(w) {
    const H = 64;
    const svg = svgEl("0 0 " + w + " " + H, "m5-lights-svg");
    svg.setAttribute("width", w);
    svg.setAttribute("height", H);

    const n = Math.max(2, Math.round(w / 210));
    const aw = w / n;
    let d = "";
    for (let i = 0; i < n; i++) {
      const x0 = i * aw, x1 = x0 + aw, xm = (x0 + x1) / 2;
      d += (i ? " " : "M" + x0 + ",6 ") + "Q" + xm + ",56 " + x1 + ",6";
    }
    svg.appendChild(make("path", { d: d, stroke: "rgba(255,255,255,.22)", "stroke-width": 1.2, fill: "none" }));

    let k = 0;
    for (let i = 0; i < n; i++) {
      const x0 = i * aw, x1 = x0 + aw, xm = (x0 + x1) / 2;
      for (let s = 1; s <= 5; s++) {
        const t = s / 6;
        const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * xm + t * t * x1;
        const by = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * 56 + t * t * 6;
        const g = make("g", { class: "m5-bulb", transform: "translate(" + bx.toFixed(1) + "," + by.toFixed(1) + ")" });
        g.style.animationDelay = ((k % 9) * 0.42).toFixed(2) + "s";
        g.appendChild(make("circle", { r: 9, fill: GOLD2, opacity: 0.3 }));
        g.appendChild(make("circle", { r: 4.6, fill: "#ffe9a8", opacity: 0.55 }));
        g.appendChild(make("path", { d: "M-1.6,-1 L1.6,-1 L1.6,1 L-1.6,1 Z", fill: "#7a6230" }));
        g.appendChild(make("circle", { cy: 3.4, r: 2.6, fill: "#fff8e0" }));
        svg.appendChild(g);
        k++;
      }
    }
    return svg;
  }

  /* ====================================================================
     A hanging string of small flowers
     ==================================================================== */
  function buildString(len, seed) {
    const W = 34;
    const svg = svgEl("-17 0 " + W + " " + len, "m5-string-svg");
    svg.setAttribute("width", W);
    svg.setAttribute("height", len);
    svg.appendChild(make("path", { d: "M0,0 L0," + len, stroke: "rgba(230,208,170,.4)", "stroke-width": 1.2 }));

    const mix = [
      [MAG3, "#fff0f6"],          // pink rose
      ["#fdfaf0", GOLD2],         // motia / jasmine
      [MAG2, "#ffd9e8"],
      ["#fdfaf0", GOLD2],
      [MARI, "#c2650c"],          // marigold, only an accent
      [MAG3, "#fff0f6"],
      ["#fdfaf0", GOLD2],
    ];
    const gap = 26;
    for (let y = 16, i = 0; y < len - 6; y += gap, i++) {
      const c = mix[(i + seed) % mix.length];
      const r = 8 + ((i + seed) % 3);
      const g = bloom(r, c[0], c[1]);
      g.setAttribute("transform", "translate(" + (((i + seed) % 2 ? 3 : -3)) + "," + y + ")");
      svg.appendChild(g);
      if (i % 2 === 0) {
        svg.appendChild(make("path", {
          d: "M0," + (y + 11) + " q10,5 13,15 q-11,-2 -13,-15 z", fill: LEAF, opacity: 0.75,
        }));
      }
    }
    /* a small gajra bud at the end */
    svg.appendChild(make("path", { d: "M0," + (len - 16) + " q6,10 0,16 q-6,-6 0,-16 z", fill: GOLD2, opacity: 0.8 }));
    return svg;
  }

  /* ====================================================================
     A diya with a live flame
     ==================================================================== */
  function buildDiya(i) {
    const defs = make("defs", {}, [
      grad("m5Clay" + i, [[0, "#c4703a"], [0.5, "#9c4f22"], [1, "#6b3014"]], true),
      rgrad("m5Glow" + i, [[0, GOLD2, 0.95], [0.45, MARI, 0.5], [1, MARI, 0]]),
      grad("m5Fl" + i, [[0, "#fff6cf"], [0.55, "#ffcf4d"], [1, "#ef7a12"]], true),
    ]);
    const svg = svgEl("0 0 96 104", "", [defs]);

    svg.appendChild(make("ellipse", { cx: 48, cy: 56, rx: 44, ry: 40, fill: "url(#m5Glow" + i + ")", class: "m5-pool" }));

    const flame = make("g", { class: "m5-flame" });
    flame.appendChild(make("path", { d: "M48,24 C60,40 57,56 48,60 C39,56 36,40 48,24 Z", fill: "url(#m5Fl" + i + ")" }));
    const inner = make("g", { class: "m5-flame m5-flame--in" });
    inner.appendChild(make("path", { d: "M48,38 C53,46 52,55 48,58 C44,55 43,46 48,38 Z", fill: "#fffbe4", opacity: 0.9 }));
    flame.appendChild(inner);
    svg.appendChild(flame);

    svg.appendChild(make("path", { d: "M48,58 L48,66", stroke: "#4a2a12", "stroke-width": 3, "stroke-linecap": "round" }));
    svg.appendChild(make("path", {
      d: "M14,68 Q48,58 82,68 Q76,94 48,94 Q20,94 14,68 Z", fill: "url(#m5Clay" + i + ")",
    }));
    svg.appendChild(make("path", { d: "M14,68 Q48,58 82,68 Q48,78 14,68 Z", fill: GOLD, opacity: 0.55 }));
    svg.appendChild(make("path", { d: "M24,80 Q34,88 46,89", stroke: "rgba(255,255,255,.22)", "stroke-width": 2.4, fill: "none" }));
    svg.appendChild(make("ellipse", { cx: 48, cy: 96, rx: 30, ry: 5, fill: "rgba(0,0,0,.35)" }));

    const wrap = document.createElement("div");
    wrap.className = "m5-diya";
    wrap.appendChild(svg);
    const d = (i * 0.37) % 1.1;
    svg.querySelectorAll(".m5-flame, .m5-pool").forEach((n) => { n.style.animationDelay = d.toFixed(2) + "s"; });
    return wrap;
  }

  /* ====================================================================
     The mehndi cone. The tip sits at the group's own (0,0) so the thing
     can be placed by its tip alone. `rot` leans it.
     ==================================================================== */
  function coneArt(rot, id) {
    const BODY = "M-25,-126 L-5,-6 Q0,1 5,-6 L25,-126 Z";
    const defs = make("defs", {}, [
      grad("m5Wrap" + id, [[0, "#fff1f7"], [0.3, MAG3], [0.62, MAG2], [1, "#8d0f45"]]),
      grad("m5Mouth" + id, [[0, "#4a2208"], [1, "#2a1204"]], true),
      make("clipPath", { id: "m5Body" + id }, [make("path", { d: BODY })]),
    ]);

    const g = make("g", { transform: "rotate(" + rot + ")" });
    /* the paste showing in the open mouth */
    g.appendChild(make("ellipse", { cx: 0, cy: -126, rx: 25, ry: 8.5, fill: "url(#m5Mouth" + id + ")" }));
    /* the rolled wrapper */
    g.appendChild(make("path", { d: BODY, fill: "url(#m5Wrap" + id + ")" }));

    /* gold banding, wrapped diagonally around the roll */
    const band = make("g", { "clip-path": "url(#m5Body" + id + ")" });
    for (let y = -118; y < -4; y += 19) {
      const t = (y + 126) / 126;               // 0 at the mouth, 1 at the tip
      const hw = 25 * (1 - t) + 4 * t;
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

    /* the seam of the roll, and a shine down one side */
    g.appendChild(make("path", {
      d: "M-9,-120 Q-3,-62 -1,-7", stroke: "rgba(255,255,255,.5)", "stroke-width": 2.4, fill: "none",
      "clip-path": "url(#m5Body" + id + ")",
    }));
    g.appendChild(make("path", {
      d: "M14,-122 Q8,-62 3,-8", stroke: "rgba(90,6,42,.35)", "stroke-width": 3, fill: "none",
      "clip-path": "url(#m5Body" + id + ")",
    }));
    g.appendChild(make("ellipse", { cx: 0, cy: -126, rx: 25, ry: 8.5, fill: "none", stroke: GOLD, "stroke-width": 2 }));

    /* the fine tip, and a bead of wet henna on it */
    g.appendChild(make("path", { d: "M-4.6,-16 L-1.6,-1 Q0,1.6 1.6,-1 L4.6,-16 Z", fill: "#3b1c06" }));
    g.appendChild(make("circle", { cx: 0, cy: 1.5, r: 2.4, fill: "#4a2409" }));
    g.appendChild(make("circle", { cx: -0.8, cy: 0.6, r: 0.9, fill: "rgba(255,255,255,.45)" }));

    return [defs, g];
  }

  function coneSvg(rot, id, viewBox) {
    return svgEl(viewBox, "", coneArt(rot, id));
  }

  /* ====================================================================
     The thaal, and the dholki
     ==================================================================== */
  function buildThaal() {
    const defs = make("defs", {}, [
      grad("m5Brass", [[0, GOLD2], [0.42, GOLD], [1, "#8c6416"]]),
      grad("m5BrassIn", [[0, "#c79a2e"], [0.5, "#f0cd6b"], [1, "#a97f1f"]], true),
    ]);
    const svg = svgEl("0 0 260 160", "", [defs]);

    svg.appendChild(make("ellipse", { cx: 130, cy: 136, rx: 112, ry: 20, fill: "rgba(0,0,0,.4)" }));
    svg.appendChild(make("ellipse", { cx: 130, cy: 112, rx: 120, ry: 44, fill: "url(#m5Brass)" }));
    svg.appendChild(make("ellipse", { cx: 130, cy: 108, rx: 108, ry: 37, fill: "url(#m5BrassIn)" }));
    svg.appendChild(make("ellipse", { cx: 130, cy: 108, rx: 94, ry: 30, fill: "none", stroke: "rgba(120,86,12,.5)", "stroke-width": 2 }));
    /* a ring of beaten dots round the rim */
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2;
      svg.appendChild(make("circle", {
        cx: (130 + Math.cos(a) * 101).toFixed(1), cy: (108 + Math.sin(a) * 33.5).toFixed(1),
        r: 1.9, fill: "rgba(255,248,214,.65)",
      }));
    }

    /* bangles — green and magenta, stacked */
    [[62, 104, GREEN3, 1], [70, 110, MAG2, 2], [58, 114, GOLD, 3]].forEach(([cx, cy, c, k]) => {
      svg.appendChild(make("ellipse", { cx: cx, cy: cy, rx: 22 - k, ry: 8, fill: "none", stroke: c, "stroke-width": 4.5 }));
      svg.appendChild(make("ellipse", { cx: cx, cy: cy - 1.4, rx: 22 - k, ry: 8, fill: "none", stroke: "rgba(255,255,255,.4)", "stroke-width": 1.2 }));
    });

    /* a gajra, coiled on the tray */
    const gj = make("g");
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const f = bloom(5.2, "#fdfaf0", GOLD2);
      f.setAttribute("transform",
        "translate(" + (196 + Math.cos(a) * 26).toFixed(1) + "," + (112 + Math.sin(a) * 10).toFixed(1) + ")");
      gj.appendChild(f);
    }
    svg.appendChild(gj);

    /* two spare cones lying on the tray */
    [[108, 96, -104], [150, 92, -74]].forEach(([x, y, r], i) => {
      const g = make("g", { transform: "translate(" + x + "," + y + ") scale(.42)" });
      coneArt(r, "t" + i).forEach((n) => g.appendChild(n));
      svg.appendChild(g);
    });

    /* a mirror glint on the brass */
    const m = make("circle", { cx: 228, cy: 96, r: 3, fill: "#fffdf0", class: "m5-glint" });
    svg.appendChild(m);
    return svg;
  }

  function buildDholki() {
    const defs = make("defs", {}, [
      grad("m5Drum", [[0, "#1d8360"], [0.45, GREEN2], [1, "#07301f"]], true),
      grad("m5Head", [[0, "#fff8ea"], [1, "#d9c49a"]], true),
      grad("m5Dup", [[0, MAG3], [0.5, MAG2], [1, "#7d0d3d"]], true),
    ]);
    const svg = svgEl("0 0 200 168", "", [defs]);

    svg.appendChild(make("ellipse", { cx: 100, cy: 152, rx: 80, ry: 13, fill: "rgba(0,0,0,.4)" }));

    /* body */
    svg.appendChild(make("path", {
      d: "M38,62 C26,92 26,116 38,146 L162,146 C174,116 174,92 162,62 Z", fill: "url(#m5Drum)",
    }));
    /* heads at both ends */
    svg.appendChild(make("ellipse", { cx: 38, cy: 104, rx: 15, ry: 42, fill: "url(#m5Head)" }));
    svg.appendChild(make("ellipse", { cx: 38, cy: 104, rx: 15, ry: 42, fill: "none", stroke: "#b89a6a", "stroke-width": 2 }));
    svg.appendChild(make("ellipse", { cx: 162, cy: 104, rx: 15, ry: 42, fill: "#e9d6ae", opacity: 0.6 }));
    /* lacing */
    for (let i = 0; i < 7; i++) {
      const x = 50 + i * 17;
      svg.appendChild(make("path", {
        d: "M" + x + ",66 L" + (x + 9) + ",104 L" + x + ",142",
        stroke: GOLD, "stroke-width": 1.9, fill: "none", opacity: 0.8,
      }));
    }
    svg.appendChild(make("path", { d: "M44,66 Q100,56 156,66", stroke: MAG2, "stroke-width": 4, fill: "none" }));
    svg.appendChild(make("path", { d: "M44,142 Q100,152 156,142", stroke: MAG2, "stroke-width": 4, fill: "none" }));

    /* the dupatta thrown over it */
    const dup = make("g", { class: "m5-dupatta" });
    dup.appendChild(make("path", {
      d: "M26,56 Q76,30 126,46 Q164,58 180,92 Q166,82 152,90 Q132,66 96,58 Q58,50 38,72 Q30,66 26,56 Z",
      fill: "url(#m5Dup)", opacity: 0.95,
    }));
    dup.appendChild(make("path", {
      d: "M34,58 Q80,38 124,52", stroke: GOLD2, "stroke-width": 1.8, fill: "none", opacity: 0.8,
    }));
    [[172, 88], [158, 86], [180, 94]].forEach(([x, y]) =>
      dup.appendChild(make("circle", { cx: x, cy: y, r: 2.2, fill: GOLD })));
    svg.appendChild(dup);

    return svg;
  }

  /* ====================================================================
     Corner mehndi for the card: paisley, vine, and a lily
     ==================================================================== */
  function cornerSvg() {
    const s = svgEl("0 0 100 100", "m5-corner");
    const ink = { stroke: "currentColor", fill: "none", "stroke-linecap": "round" };
    const add = (d, w, op) => s.appendChild(make("path",
      Object.assign({}, ink, { d: d, "stroke-width": w, opacity: op === undefined ? 0.75 : op })));

    /* the sweeping vine */
    add("M4,58 C4,26 26,4 58,4", 1.6, 0.8);
    add("M10,58 C10,30 30,10 58,10", 0.9, 0.5);
    /* paisley */
    add("M26,46 C18,34 24,22 36,22 C48,22 54,32 48,42 C44,49 34,50 30,44 C28,40 31,36 35,37", 1.5, 0.85);
    add("M33,41 C32,37 35,34 38,35", 1, 0.55);
    /* small buds off the vine */
    add("M58,7 q9,2 11,10 q-9,0 -11,-10 z", 1.2, 0.7);
    add("M7,70 q2,9 10,11 q0,-9 -10,-11 z", 1.2, 0.7);
    add("M48,16 C54,14 60,17 62,22", 1, 0.5);
    /* her lily, tucked in the corner */
    const lily = make("g", { transform: "translate(21,78)" });
    for (let i = 0; i < 6; i++) {
      lily.appendChild(make("path", Object.assign({}, ink, {
        d: "M0,0 C-4,-7 -3,-15 0,-19 C3,-15 4,-7 0,0 Z",
        "stroke-width": 1.2, opacity: 0.72,
        transform: "rotate(" + i * 60 + ")",
      })));
    }
    lily.appendChild(make("circle", { r: 2, fill: "currentColor", opacity: 0.6 }));
    s.appendChild(lily);
    /* a few dots, the way henna is finished off */
    [[62, 32], [70, 44], [44, 60], [56, 52]].forEach(([x, y]) =>
      s.appendChild(make("circle", { cx: x, cy: y, r: 1.7, fill: "currentColor", opacity: 0.55 })));
    return s;
  }

  /* ====================================================================
     A henna medallion -- what sits on the card before she starts
     ==================================================================== */
  function medallionSvg() {
    const s = svgEl("-100 -100 200 200", "");
    const ink = { stroke: "currentColor", fill: "none", "stroke-linecap": "round" };
    const add = (a) => s.appendChild(make("path", Object.assign({}, ink, a)));

    s.appendChild(make("circle", { r: 94, fill: "none", stroke: "currentColor", "stroke-width": 1, opacity: 0.35 }));
    s.appendChild(make("circle", { r: 88, fill: "none", stroke: "currentColor", "stroke-width": 2, opacity: 0.6 }));
    s.appendChild(make("circle", { r: 44, fill: "none", stroke: "currentColor", "stroke-width": 1.4, opacity: 0.5 }));

    /* outer ring of paisley teardrops */
    for (let i = 0; i < 16; i++) {
      add({
        d: "M0,-88 C-8,-76 -8,-62 0,-56 C8,-62 8,-76 0,-88 Z",
        "stroke-width": 1.5, opacity: 0.75, transform: "rotate(" + i * 22.5 + ")",
      });
    }
    /* a ring of dots between the bands */
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      s.appendChild(make("circle", {
        cx: (Math.cos(a) * 52).toFixed(1), cy: (Math.sin(a) * 52).toFixed(1),
        r: 2, fill: "currentColor", opacity: 0.55,
      }));
    }
    /* inner petals */
    for (let i = 0; i < 8; i++) {
      add({
        d: "M0,-42 C-13,-28 -13,-10 0,-2 C13,-10 13,-28 0,-42 Z",
        "stroke-width": 1.4, opacity: 0.8, transform: "rotate(" + i * 45 + ")",
      });
      add({ d: "M0,-34 C-5,-26 -5,-16 0,-11", "stroke-width": 0.9, opacity: 0.45, transform: "rotate(" + i * 45 + ")" });
    }
    /* vines reaching out to the rim */
    for (let i = 0; i < 8; i++) {
      add({ d: "M0,-56 C-7,-64 -4,-74 0,-78", "stroke-width": 1, opacity: 0.5, transform: "rotate(" + (i * 45 + 22.5) + ")" });
    }
    s.appendChild(make("circle", { r: 7, fill: "currentColor", opacity: 0.7 }));
    s.appendChild(make("circle", { r: 3, fill: "var(--m5-paper)" }));
    return s;
  }

  /* ====================================================================
     Petals at the end
     ==================================================================== */
  function petalSvg(kind) {
    if (kind === 0) {
      return svgEl("0 0 30 26", "", [
        make("path", { d: "M15,1 C26,4 30,14 24,22 C18,28 6,26 2,18 C-1,11 5,2 15,1 Z", fill: MAG3 }),
        make("path", { d: "M14,4 C20,9 22,16 20,22", stroke: "rgba(255,255,255,.5)", "stroke-width": 1.2, fill: "none" }),
      ]);
    }
    if (kind === 1) {
      const g = svgEl("-14 -14 28 28", "");
      g.appendChild(bloom(9, "#fdfaf0", GOLD2));
      return g;
    }
    return svgEl("0 0 28 24", "", [
      make("path", { d: "M14,1 C24,5 27,14 20,21 C13,26 3,22 1,14 C0,7 6,2 14,1 Z", fill: MARI, opacity: 0.9 }),
    ]);
  }

  /* ====================================================================
     Build + run
     ==================================================================== */
  let built = false;
  let writing = null;

  function init() {
    const data = (typeof MONTH5 !== "undefined" && MONTH5) || {};
    const scene = document.getElementById("scene-mehndi");
    if (!scene) return;

    const canopy = document.getElementById("m5-canopy");
    const lights = document.getElementById("m5-lights");
    const hangL = document.getElementById("m5-hang-l");
    const hangR = document.getElementById("m5-hang-r");
    const frame = document.getElementById("m5-frame");
    const thaal = document.getElementById("m5-thaal");
    const dholki = document.getElementById("m5-dholki");
    const diyas = document.getElementById("m5-diyas");
    const pick = document.getElementById("m5-pick");
    const title = document.getElementById("m5-card-title");
    const hint = document.getElementById("m5-hint");
    const invite = document.getElementById("m5-invite");
    const medallion = document.getElementById("m5-medallion");
    const skip = document.getElementById("m5-skip");
    const body = document.getElementById("m5-body");
    const sheet = document.getElementById("m5-written");
    const cone = document.getElementById("m5-cone");
    const fly = document.getElementById("m5-fly");
    const petals = document.getElementById("m5-petals");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- text, once ---------- */
    if (!built) {
      title.textContent = data.cardTitle || "for my zany";
      hint.textContent = data.hint || "tap the mehndi cone";
      skip.textContent = data.skip || "show it all";

      /* the four drawn corners */
      ["tl", "tr", "bl", "br"].forEach((c) => {
        const s = cornerSvg();
        s.classList.add("m5-corner--" + c);
        frame.appendChild(s);
      });

      /* the letter, every character its own span so it can ink in */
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

      /* the cone in her hand, and the one that flies */
      const hand = document.createElement("div");
      hand.className = "m5-hand";
      hand.appendChild(coneSvg(29, "w", "-26 -128 150 150"));
      cone.appendChild(hand);

      const fhand = document.createElement("div");
      fhand.className = "m5-hand";
      fhand.appendChild(coneSvg(29, "f", "-26 -128 150 150"));
      fly.appendChild(fhand);

      /* the one she taps */
      pick.appendChild(coneSvg(13, "p", "-42 -140 116 158"));

      medallion.appendChild(medallionSvg());
      thaal.appendChild(buildThaal());
      dholki.appendChild(buildDholki());
      for (let i = 0; i < 5; i++) diyas.appendChild(buildDiya(i));

      built = true;
    }

    /* ---------- decor that depends on width ---------- */
    let lastW = 0, tries = 0;
    function dress() {
      /* the scene is still display:none when this first runs, so everything
         measures 0 -- wait for the frame it actually gets laid out in */
      const w = Math.round(scene.clientWidth || 0);
      if (!w) {
        if (tries++ < 90) requestAnimationFrame(dress);
        return;
      }
      tries = 0;
      if (w === lastW) return;
      lastW = w;

      canopy.replaceChildren(buildCanopy(w));
      lights.replaceChildren(buildLights(w));

      const tall = scene.clientHeight || window.innerHeight;
      [[hangL, 0], [hangR, 3]].forEach(([host, seed]) => {
        const gut = host.clientWidth || 60;
        host.replaceChildren();
        /* one string per ~80px of gutter, so a wide screen gets a curtain and
           a phone gets a pair */
        const n = Math.max(2, Math.min(6, Math.round(gut / 80)));
        const LEN = [0.3, 0.52, 0.38, 0.66, 0.44, 0.58];
        for (let i = 0; i < n; i++) {
          const len = Math.round(tall * LEN[(i + seed) % LEN.length]);
          const d = document.createElement("div");
          d.className = "m5-string";
          d.style.left = Math.round((gut / (n + 1)) * (i + 1) - 17 + ((i % 2) ? 6 : -6)) + "px";
          d.style.animationDelay = ((i + seed) * 0.8).toFixed(1) + "s";
          d.style.animationDuration = (6 + ((i + seed) % 3) * 0.9).toFixed(1) + "s";
          d.appendChild(buildString(len, i + seed));
          host.appendChild(d);
        }
      });
    }
    dress();

    let rz;
    window.addEventListener("resize", () => {
      clearTimeout(rz);
      rz = setTimeout(() => { dress(); if (writing) writing.remeasure(); }, 220);
    });

    /* ---------- reset to the start ---------- */
    if (writing) writing.stop();
    writing = null;
    sheet.classList.remove("is-done");
    sheet.querySelectorAll(".m5-ch").forEach((s) => s.classList.remove("is-in"));
    body.scrollTop = 0;
    requestAnimationFrame(function () { body.scrollTop = 0; });
    cone.hidden = true;
    fly.hidden = true;
    skip.hidden = true;
    invite.hidden = false;
    invite.classList.remove("is-gone");
    pick.disabled = false;
    petals.replaceChildren();

    /* ---------- the writing ---------- */
    const chars = Array.prototype.slice.call(sheet.querySelectorAll(".m5-ch"));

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
      }
      return pts;
    }

    function run() {
      /* the scene was display:none when init reset this, and a hidden element
         has no scroll box -- so put it back to the top now it is on screen */
      body.scrollTop = 0;
      let pts = measure();
      let i = 0, nextAt = 0, stopped = false;
      /* the cone starts off at the first letter, so it does not slide in */
      let cx = pts.length ? pts[0].x : 0;
      let cy = pts.length ? pts[0].y + pts[0].h * 0.78 : 0;
      let raf = 0;

      function place() {
        cone.style.transform = "translate(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px)";
      }
      place();

      function scrollTo(p) {
        const top = p.y + p.h;
        const view = body.clientHeight;
        if (top > body.scrollTop + view - 24) {
          body.scrollTo({ top: Math.max(0, top - view + 76), behavior: reduce ? "auto" : "smooth" });
        } else if (p.y < body.scrollTop + 8) {
          body.scrollTo({ top: Math.max(0, p.y - 40), behavior: reduce ? "auto" : "smooth" });
        }
      }

      function finish() {
        stopped = true;
        cancelAnimationFrame(raf);
        sheet.classList.add("is-done");
        skip.hidden = true;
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
          let d = 8;
          if (t === "." || t === "!" || t === "?") d += 110;
          else if (t === "," || t === ";" || t === ":") d += 44;
          i++;
          if (i < chars.length && pts[i].line !== here.line) { d += 130; scrollTo(pts[i]); }
          nextAt += d;
        }

        if (i >= chars.length) { finish(); return; }

        /* the tip rides to the next letter -- eased, so it glides */
        const p = pts[i];
        const tx = p.x, ty = p.y + p.h * 0.78;
        cx += (tx - cx) * 0.5;
        cy += (ty - cy) * 0.5;
        place();

        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);

      return {
        stop: function () { stopped = true; cancelAnimationFrame(raf); },
        remeasure: function () {
          pts = measure();
          if (pts.length && i < pts.length) {
            cx = pts[i].x; cy = pts[i].y + pts[i].h * 0.78; place();
          }
        },
        all: function () {
          stopped = true;
          cancelAnimationFrame(raf);
          for (let k = i; k < chars.length; k++) chars[k].classList.add("is-in");
          sheet.classList.add("is-done");
          skip.hidden = true;
          body.scrollTo({ top: 0, behavior: "auto" });
          rain();
          putBack();
        },
      };
    }

    /* ---------- cone lifts off the thaal and comes to the card ---------- */
    function at(el, fx, fy) {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width * fx, y: r.top + r.height * fy };
    }

    function begin() {
      if (writing) return;
      pick.disabled = true;
      skip.hidden = false;
      /* the letter is already laid out underneath, so this only uncovers it */
      invite.classList.add("is-gone");
      setTimeout(function () { invite.hidden = true; }, 500);

      const from = at(pick, 0.5, 0.12);
      /* reveal the writing cone first so its tip has somewhere to land */
      cone.hidden = false;
      writing = { stop: function () {}, remeasure: function () {}, all: function () {} };

      if (reduce) { writing = run(); return; }

      fly.hidden = false;
      fly.style.transition = "none";
      fly.style.transform = "translate(" + from.x + "px," + from.y + "px) scale(1.1)";
      /* next frame, send it to the card */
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

    /* ---------- rose and jasmine, drifting down ---------- */
    function rain() {
      if (reduce) return;
      const n = 20;
      for (let i = 0; i < n; i++) {
        const d = document.createElement("div");
        d.className = "m5-petal";
        const size = rnd(16, 32);
        d.style.width = size.toFixed(0) + "px";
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
    pick.onclick = begin;
    skip.onclick = function () { if (writing) writing.all(); };
  }

  window.initMehndi = init;
})();
