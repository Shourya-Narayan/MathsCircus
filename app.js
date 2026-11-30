/* MA101 Studio — Spatial Theorem Constellation & Exam Prep Engine */
(function () {
  "use strict";

  var DATA = window.MA101_CONSTELLATION;
  var PROBLEMS = window.MA101_PROBLEMS;
  var EXAM = window.MA101_EXAM;
  var VIZ = window.MA101_VIZ;

  // Quick lookup maps
  var UNIT_MAP = {};
  DATA.units.forEach(function (u) { UNIT_MAP[u.id] = u; });

  var NODE_MAP = {};
  var PREREQS = {};
  var DEPENDENTS = {};
  var NODE_PROBLEMS = {};

  DATA.nodes.forEach(function (n) {
    NODE_MAP[n.id] = n;
    PREREQS[n.id] = [];
    DEPENDENTS[n.id] = [];
    NODE_PROBLEMS[n.id] = [];
  });
  DATA.edges.forEach(function (e) {
    if (PREREQS[e.to]) PREREQS[e.to].push(e.from);
    if (DEPENDENTS[e.from]) DEPENDENTS[e.from].push(e.to);
  });
  var PROB_MAP = {};
  PROBLEMS.forEach(function (p) {
    PROB_MAP[p.id] = p;
    (p.nodes || []).forEach(function (nid) {
      if (NODE_PROBLEMS[nid]) NODE_PROBLEMS[nid].push(p);
    });
  });

  // =========================================================================
  // PERSISTENT STATE
  // =========================================================================
  var STORAGE_KEY = "ma101_studio_v1";
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (e) { saved = {}; }

  var state = {
    view: "constellation",          // constellation | problems | visualizers | exam
    theme: saved.theme || "dark",
    mastered: saved.mastered || {}, // { probId: true }

    // Constellation
    selectedNodeId: null,
    spotlightProbId: null,
    includeAncestors: false,
    unitFilter: "ALL",
    vp: { x: 108, y: 128, scale: 0.86 }, // clears top spotlight bar & bottom unit dock cleanly

    // Problems
    psSet: "ALL",
    psUnit: "ALL",
    psQuery: "",
    activeProbId: PROBLEMS[0].id,
    revealedSteps: 0,
    showHint: false,

    // Visualizers
    vizTab: "matrix",
    vizPreset: null,

    // Exam Arena
    examMode: "tf", // tf | series | flashcards | mock
    tfUnit: "ALL",
    tfIdx: 0,
    tfAnswered: {}, // { id: { pick: bool, ok: bool } }
    scIdx: 0,
    scPickTest: null,
    scPickVerdict: null,
    scChecked: {}, // { id: { test, verdict, ok } }
    fcUnit: "ALL",
    fcIdx: 0,
    fcFlipped: false,
    fcKnown: {},
    mock: null
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        theme: state.theme,
        mastered: state.mastered
      }));
    } catch (e) {}
  }

  // =========================================================================
  // MATH & RICH TEXT FORMATTER (KaTeX CDN + Seamless Offline Fallback)
  // =========================================================================
  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRich(str) {
    // Escapes HTML while preserving **bold** markdown and LaTeX $...$
    var s = escHtml(str);
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return s;
  }

  function offlineLatexToHtml(tex) {
    var s = tex.trim();
    // Convert \begin{pmatrix}...\end{pmatrix}
    s = s.replace(/\\begin\{pmatrix\}([\s\S]*?)\\end\{pmatrix\}/g, function (_, body) {
      var rows = body.trim().split(/\\\\/).map(function (r) {
        var cells = r.split("&").map(function (c) { return "<td>" + c.trim() + "</td>"; }).join("");
        return "<tr>" + cells + "</tr>";
      }).join("");
      return '<table class="math-fb-mat">' + rows + "</table>";
    });
    // Fractions \frac{a}{b} / \tfrac{a}{b} / \dfrac{a}{b}
    for (var k = 0; k < 3; k++) {
      s = s.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g, "($1)/($2)");
      s = s.replace(/\\sqrt\{([^{}]+)\}/g, "√($1)");
      s = s.replace(/\\text\{([^{}]+)\}/g, '<span style="font-style:normal">$1</span>');
      s = s.replace(/\\mathbb\{([A-Z])\}/g, function (_, c) {
        return { R: "ℝ", C: "ℂ", Q: "ℚ", N: "ℕ", Z: "ℤ", K: "𝕂" }[c] || c;
      });
      s = s.replace(/\\overline\{([^{}]+)\}/g, "$1&#773;");
      s = s.replace(/\\bar\{([^{}]+)\}/g, "$1&#773;");
    }
    var map = {
      "\\implies": "⇒", "\\Rightarrow": "⇒", "\\iff": "⇔", "\\Leftarrow": "⇐",
      "\\leftrightarrow": "↔", "\\leftarrow": "←", "\\longrightarrow": "→", "\\to": "→",
      "\\le": "≤", "\\ge": "≥", "\\neq": "≠", "\\approx": "≈", "\\infty": "∞",
      "\\in": "∈", "\\notin": "∉", "\\subseteq": "⊆", "\\not\\subseteq": "⊈",
      "\\cap": "∩", "\\cup": "∪", "\\bigcap": "⋂", "\\bigcup": "⋃", "\\emptyset": "∅",
      "\\forall": "∀", "\\exists": "∃", "\\sum": "∑", "\\prod": "∏", "\\lim": "lim",
      "\\sup": "sup", "\\inf": "inf", "\\det": "det", "\\dim": "dim", "\\min": "min", "\\max": "max",
      "\\sin": "sin", "\\cos": "cos", "\\ln": "ln",
      "\\varepsilon": "ε", "\\delta": "δ", "\\alpha": "α", "\\beta": "β", "\\gamma": "γ",
      "\\lambda": "λ", "\\rho": "ρ", "\\pi": "π", "\\sigma": "σ",
      "\\cdot": "·", "\\cdots": "⋯", "\\dots": "…", "\\times": "×", "\\pm": "±",
      "\\langle": "⟨", "\\rangle": "⟩", "\\lfloor": "⌊", "\\rfloor": "⌋",
      "\\|": "‖", "\\mid": " | ", "\\setminus": "∖", "\\not\\to": "↛",
      "\\{": "{", "\\}": "}", "\\quad": " &nbsp; ", "\\;": " ", "\\,": " ", "\\!": "",
      "\\left": "", "\\right": ""
    };
    Object.keys(map).sort(function (a, b) { return b.length - a.length; }).forEach(function (tok) {
      s = s.split(tok).join(map[tok]);
    });
    s = s.replace(/\^\{([^{}]+)\}/g, "<sup>$1</sup>").replace(/\^([a-zA-Z0-9\-])/g, "<sup>$1</sup>");
    s = s.replace(/_\{([^{}]+)\}/g, "<sub>$1</sub>").replace(/_([a-zA-Z0-9])/g, "<sub>$1</sub>");
    return '<span class="math-fb">' + s + "</span>";
  }

  function fallbackRenderMath(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var cur;
    while ((cur = walker.nextNode())) {
      if (cur.nodeValue && cur.nodeValue.indexOf("$") !== -1) {
        var parentTag = cur.parentNode && cur.parentNode.tagName;
        if (parentTag !== "SCRIPT" && parentTag !== "STYLE" && parentTag !== "CODE" && parentTag !== "TEXTAREA") {
          nodes.push(cur);
        }
      }
    }
    nodes.forEach(function (tn) {
      var text = tn.nodeValue;
      var html = escHtml(text)
        .replace(/\$\$([\s\S]+?)\$\$/g, function (_, inner) {
          return '<div style="text-align:center;margin:6px 0">' + offlineLatexToHtml(inner) + "</div>";
        })
        .replace(/\$([^$\n]+?)\$/g, function (_, inner) {
          return offlineLatexToHtml(inner);
        });
      if (html !== escHtml(text)) {
        var span = document.createElement("span");
        span.innerHTML = html;
        tn.parentNode.replaceChild(span, tn);
      }
    });
  }

  window.MA101_RENDER_MATH = function (el) {
    if (!el) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false,
          strict: false
        });
        return;
      } catch (e) {}
    }
    fallbackRenderMath(el);
  };

  // =========================================================================
  // THEME & TOP BAR SYNC
  // =========================================================================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    var sun = document.getElementById("theme-icon-sun");
    var moon = document.getElementById("theme-icon-moon");
    if (sun && moon) {
      sun.style.display = state.theme === "dark" ? "block" : "none";
      moon.style.display = state.theme === "light" ? "block" : "none";
    }
    if (state.view === "visualizers") {
      mountCurrentVisualizer();
    }
  }

  function updateMasteryPill() {
    var count = Object.keys(state.mastered).filter(function (k) { return state.mastered[k]; }).length;
    var el = document.getElementById("mastery-count");
    if (el) el.textContent = count + " / " + PROBLEMS.length;
  }

  function switchView(viewName) {
    if (state.view === "visualizers" && viewName !== "visualizers") {
      VIZ.cleanup();
    }
    state.view = viewName;
    document.querySelectorAll(".view").forEach(function (v) {
      v.classList.toggle("active", v.id === "view-" + viewName);
    });
    document.querySelectorAll(".mode-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-view") === viewName);
    });
    if (viewName === "problems") {
      renderProblemSidebar();
      renderProblemReader();
    } else if (viewName === "visualizers") {
      renderVizTabs();
      mountCurrentVisualizer();
    } else if (viewName === "exam") {
      renderExamView();
    } else if (viewName === "constellation") {
      updateConstellationVisuals();
    }
  }

  // =========================================================================
  // VIEW 1: SPATIAL THEOREM CONSTELLATION ENGINE
  // =========================================================================
  var SVG_NS = "http://www.w3.org/2000/svg";
  var NODE_W = 152;
  var NODE_H = 52;

  function svgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    }
    return el;
  }

  function applyViewportTransform() {
    var g = document.getElementById("constellation-viewport");
    if (g) {
      g.setAttribute("transform", "translate(" + state.vp.x + "," + state.vp.y + ") scale(" + state.vp.scale + ")");
    }
  }

  function getAncestorSet(startIds) {
    var visited = {};
    var queue = startIds.slice();
    while (queue.length) {
      var cur = queue.shift();
      (PREREQS[cur] || []).forEach(function (p) {
        if (!visited[p]) {
          visited[p] = true;
          queue.push(p);
        }
      });
    }
    startIds.forEach(function (id) { delete visited[id]; });
    return visited;
  }

  function buildConstellationSVG() {
    var svg = document.getElementById("constellation-svg");
    var defs = svg.querySelector("defs");
    var layerRegions = document.getElementById("layer-regions");
    var layerEdges = document.getElementById("layer-edges");
    var layerNodes = document.getElementById("layer-nodes");
    layerRegions.innerHTML = "";
    layerEdges.innerHTML = "";
    layerNodes.innerHTML = "";

    // Inject per-unit radial nebula gradients & unit-colored arrowheads into <defs>
    DATA.units.forEach(function (u) {
      if (!defs.querySelector("#nebula-" + u.id)) {
        var rg = svgEl("radialGradient", { id: "nebula-" + u.id, cx: "50%", cy: "50%", r: "50%" });
        rg.appendChild(svgEl("stop", { offset: "0%", "stop-color": u.color, "stop-opacity": "0.18" }));
        rg.appendChild(svgEl("stop", { offset: "60%", "stop-color": u.color, "stop-opacity": "0.06" }));
        rg.appendChild(svgEl("stop", { offset: "100%", "stop-color": u.color, "stop-opacity": "0" }));
        defs.appendChild(rg);
      }
      if (!defs.querySelector("#arrow-" + u.id)) {
        var mk = svgEl("marker", {
          id: "arrow-" + u.id, viewBox: "0 0 10 10", refX: "8.5", refY: "5",
          markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse"
        });
        mk.appendChild(svgEl("path", { d: "M 1 2 L 9 5 L 1 8 z", fill: u.color, "fill-opacity": "0.8" }));
        defs.appendChild(mk);
      }
    });

    // Soft astronomical unit nebula glows behind each of the 6 unit constellations
    var nebulae = [
      { id: "U1", cx: 315, cy: 148, rx: 285, ry: 125 },
      { id: "U2", cx: 310, cy: 485, rx: 285, ry: 155 },
      { id: "U6", cx: 295, cy: 745, rx: 230, ry: 88 },
      { id: "U3", cx: 905, cy: 245, rx: 295, ry: 220 },
      { id: "U4", cx: 1235, cy: 385, rx: 225, ry: 225 },
      { id: "U5", cx: 945, cy: 675, rx: 270, ry: 125 }
    ];
    nebulae.forEach(function (nb) {
      layerRegions.appendChild(svgEl("ellipse", {
        cx: nb.cx, cy: nb.cy, rx: nb.rx, ry: nb.ry,
        fill: "url(#nebula-" + nb.id + ")",
        class: "unit-nebula",
        "data-unit": nb.id
      }));
    });

    // Subtle architectural wing divider & Unit cluster headers
    var divider = svgEl("line", {
      x1: 622, y1: 12, x2: 622, y2: 810,
      stroke: "var(--border)", "stroke-dasharray": "8 8", "stroke-width": 1.2
    });
    layerRegions.appendChild(divider);

    var wingL = svgEl("text", { x: 40, y: 24, class: "region-title", fill: "var(--text-muted)" });
    wingL.textContent = "LINEAR ALGEBRA & INNER PRODUCTS  ·  UNITS I, II, VI";
    layerRegions.appendChild(wingL);

    var wingR = svgEl("text", { x: 655, y: 24, class: "region-title", fill: "var(--text-muted)" });
    wingR.textContent = "REAL ANALYSIS  ·  UNITS III, IV, V";
    layerRegions.appendChild(wingR);

    // Subtle per-unit coordinate tags
    var unitAnchors = [
      { id: "U1", x: 40,  y: 52 },
      { id: "U2", x: 40,  y: 344 },
      { id: "U6", x: 40,  y: 694 },
      { id: "U3", x: 655, y: 52 },
      { id: "U4", x: 1245, y: 162 },
      { id: "U5", x: 655, y: 565 }
    ];
    unitAnchors.forEach(function (ua) {
      var u = UNIT_MAP[ua.id];
      var grp = svgEl("g", { class: "unit-region-tag", "data-unit": ua.id });
      var t = svgEl("text", { x: ua.x, y: ua.y, class: "region-title", fill: u.color });
      t.textContent = u.name.toUpperCase() + " (" + u.pages + ")";
      grp.appendChild(t);
      layerRegions.appendChild(grp);
    });

    // Render all 44 directed edges with smooth quadratic Bézier curves tinted by unit color
    DATA.edges.forEach(function (edge, idx) {
      var a = NODE_MAP[edge.from];
      var b = NODE_MAP[edge.to];
      if (!a || !b) return;
      var uFrom = UNIT_MAP[a.unit];
      var dx = b.x - a.x;
      var dy = b.y - a.y;
      var dist = Math.hypot(dx, dy) || 1;
      // Shorten start/end so arrows land cleanly on node borders
      var padStart = 42;
      var padEnd = 46;
      var sx = a.x + (dx / dist) * padStart;
      var sy = a.y + (dy / dist) * padStart;
      var ex = b.x - (dx / dist) * padEnd;
      var ey = b.y - (dy / dist) * padEnd;

      // Gentle perpendicular curve offset
      var bend = Math.min(28, dist * 0.11);
      var mx = (sx + ex) / 2 - (dy / dist) * bend * 0.5;
      var my = (sy + ey) / 2 + (dx / dist) * bend * 0.5;

      var path = svgEl("path", {
        d: "M " + sx.toFixed(1) + " " + sy.toFixed(1) + " Q " + mx.toFixed(1) + " " + my.toFixed(1) + " " + ex.toFixed(1) + " " + ey.toFixed(1),
        class: "edge-path",
        style: "--edge-col:" + uFrom.color,
        "data-from": edge.from,
        "data-to": edge.to,
        "data-from-unit": a.unit,
        "data-idx": idx,
        "marker-end": "url(#arrow-" + a.unit + ")"
      });
      layerEdges.appendChild(path);
    });

    // Render all 28 theorem nodes with rich unit color accents
    DATA.nodes.forEach(function (node) {
      var u = UNIT_MAP[node.unit];
      var pCount = (NODE_PROBLEMS[node.id] || []).length;
      var g = svgEl("g", {
        class: "const-node",
        style: "--node-col:" + u.color,
        "data-id": node.id,
        "data-unit": node.unit,
        transform: "translate(" + node.x + "," + node.y + ")"
      });

      var halo = svgEl("rect", {
        x: -NODE_W / 2 - 4, y: -NODE_H / 2 - 4,
        width: NODE_W + 8, height: NODE_H + 8,
        class: "node-halo"
      });
      var card = svgEl("rect", {
        x: -NODE_W / 2, y: -NODE_H / 2,
        width: NODE_W, height: NODE_H,
        class: "node-card"
      });
      var tint = svgEl("rect", {
        x: -NODE_W / 2, y: -NODE_H / 2,
        width: NODE_W, height: NODE_H,
        class: "node-tint"
      });
      var accentBar = svgEl("rect", {
        x: -NODE_W / 2 + 2.5, y: -NODE_H / 2 + 8,
        width: 3.5, height: NODE_H - 16,
        class: "node-accent-bar"
      });
      var dot = svgEl("circle", {
        cx: -NODE_W / 2 + 15, cy: -8, r: 4.2,
        fill: u.color, class: "node-dot"
      });
      var lbl = svgEl("text", {
        x: -NODE_W / 2 + 24, y: -4,
        class: "node-label"
      });
      lbl.textContent = node.short;

      var sub = svgEl("text", {
        x: -NODE_W / 2 + 14, y: 15,
        class: "node-sub"
      });
      sub.textContent = node.unit + " · " + node.pages;

      g.appendChild(halo);
      g.appendChild(card);
      g.appendChild(tint);
      g.appendChild(accentBar);
      g.appendChild(dot);
      g.appendChild(lbl);
      g.appendChild(sub);

      if (pCount > 0) {
        var bRect = svgEl("rect", {
          x: NODE_W / 2 - 39, y: 4, width: 31, height: 16,
          class: "node-prob-badge"
        });
        var bTxt = svgEl("text", {
          x: NODE_W / 2 - 23.5, y: 15,
          "text-anchor": "middle",
          class: "node-prob-txt"
        });
        bTxt.textContent = pCount + "Q";
        g.appendChild(bRect);
        g.appendChild(bTxt);
      }

      g.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (didDragCanvas) return;
        openNodeInspector(node.id);
      });

      layerNodes.appendChild(g);
    });

    applyViewportTransform();
    populateSpotlightDropdown();
    renderUnitDock();
    updateConstellationVisuals();
  }

  function populateSpotlightDropdown() {
    var sel = document.getElementById("spotlight-select");
    if (!sel) return;
    sel.innerHTML = '<option value="">All 28 Theorems · Select any PS1 / PS2 / HW problem to illuminate its proof path…</option>';
    var groups = [
      { key: "PS1", label: "Problem Set 1 · Linear Algebra (15)" },
      { key: "PS2", label: "Problem Set 2 · Real Analysis (23)" },
      { key: "HW",  label: "Lecture Notes Unsolved Exercises (3)" }
    ];
    groups.forEach(function (grp) {
      var og = document.createElement("optgroup");
      og.label = grp.label;
      PROBLEMS.filter(function (p) { return p.set === grp.key; }).forEach(function (p) {
        var opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.num + " — " + p.title;
        og.appendChild(opt);
      });
      sel.appendChild(og);
    });
  }

  function renderUnitDock() {
    var dock = document.getElementById("unit-dock");
    if (!dock) return;
    var html = '<button class="unit-pill' + (state.unitFilter === "ALL" ? " active" : "") + '" data-ufilter="ALL">All Units</button>';
    DATA.units.forEach(function (u) {
      var activeStyle = state.unitFilter === u.id ? ' style="border-color:' + u.color + ';color:' + u.color + ';background:var(--surface-hover)"' : "";
      html += '<button class="unit-pill' + (state.unitFilter === u.id ? " active" : "") + '"' + activeStyle + ' data-ufilter="' + u.id + '"><span class="unit-swatch" style="background:' + u.color + ';box-shadow:0 0 6px ' + u.color + '"></span>' + u.id + "</button>";
    });
    dock.innerHTML = html;
    dock.querySelectorAll("[data-ufilter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.unitFilter = btn.getAttribute("data-ufilter");
        if (state.unitFilter !== "ALL") {
          state.spotlightProbId = null;
        }
        renderUnitDock();
        updateConstellationVisuals();
      });
    });
  }

  // CORE SIGNATURE MECHANIC: Problem-to-Constellation Spotlight & Dimming
  function updateConstellationVisuals() {
    var prob = state.spotlightProbId ? PROB_MAP[state.spotlightProbId] : null;
    var directSet = {};
    var ancestorSet = {};

    if (prob) {
      (prob.nodes || []).forEach(function (nid) { directSet[nid] = true; });
      if (state.includeAncestors) {
        ancestorSet = getAncestorSet(prob.nodes || []);
      }
    }

    var sel = document.getElementById("spotlight-select");
    if (sel) sel.value = state.spotlightProbId || "";

    var clearBtn = document.getElementById("spotlight-clear-btn");
    var ancBtn = document.getElementById("spotlight-ancestors-btn");
    if (clearBtn) clearBtn.style.display = prob ? "inline-flex" : "none";
    if (ancBtn) {
      ancBtn.style.display = prob ? "inline-flex" : "none";
      ancBtn.classList.toggle("active", state.includeAncestors);
    }

    document.querySelectorAll(".quick-chip").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-spot") === state.spotlightProbId);
    });

    // Update Nodes
    document.querySelectorAll(".const-node").forEach(function (el) {
      var id = el.getAttribute("data-id");
      var unit = el.getAttribute("data-unit");
      el.classList.remove("dimmed", "spot-direct", "spot-ancestor", "selected");

      if (id === state.selectedNodeId) el.classList.add("selected");

      if (prob) {
        if (directSet[id]) el.classList.add("spot-direct");
        else if (ancestorSet[id]) el.classList.add("spot-ancestor");
        else el.classList.add("dimmed");
      } else if (state.unitFilter !== "ALL") {
        if (unit !== state.unitFilter) el.classList.add("dimmed");
      }
    });

    // Update Unit Region Labels & Radial Nebulae
    document.querySelectorAll(".unit-region-tag, .unit-nebula").forEach(function (el) {
      var unit = el.getAttribute("data-unit");
      if (prob) {
        var hasLit = DATA.nodes.some(function (n) {
          return n.unit === unit && (directSet[n.id] || ancestorSet[n.id]);
        });
        el.style.opacity = hasLit ? "1" : "0.14";
      } else if (state.unitFilter !== "ALL") {
        el.style.opacity = unit === state.unitFilter ? "1" : "0.14";
      } else {
        el.style.opacity = "1";
      }
    });

    // Update Edges
    document.querySelectorAll(".edge-path").forEach(function (path) {
      var from = path.getAttribute("data-from");
      var to = path.getAttribute("data-to");
      var fromUnit = path.getAttribute("data-from-unit");
      path.classList.remove("dimmed", "lit-gold", "lit-cyan");
      path.style.strokeOpacity = "";
      path.style.strokeWidth = "";
      path.setAttribute("marker-end", "url(#arrow-" + (fromUnit || "normal") + ")");

      if (prob) {
        var fromDirect = !!directSet[from];
        var toDirect = !!directSet[to];
        var fromLit = fromDirect || !!ancestorSet[from];
        var toLit = toDirect || !!ancestorSet[to];
        if (fromDirect && toDirect) {
          path.classList.add("lit-gold");
          path.setAttribute("marker-end", "url(#arrow-gold)");
        } else if (fromLit && toLit) {
          path.classList.add("lit-cyan");
          path.setAttribute("marker-end", "url(#arrow-cyan)");
        } else {
          path.classList.add("dimmed");
        }
      } else if (state.unitFilter !== "ALL") {
        var uF = NODE_MAP[from] && NODE_MAP[from].unit;
        var uT = NODE_MAP[to] && NODE_MAP[to].unit;
        if (uF === state.unitFilter && uT === state.unitFilter) {
          path.style.strokeOpacity = "0.92";
          path.style.strokeWidth = "2.3";
        } else {
          path.style.strokeOpacity = "";
          path.style.strokeWidth = "";
          path.classList.add("dimmed");
        }
      } else {
        path.style.strokeOpacity = "";
        path.style.strokeWidth = "";
      }
    });

    // Render Floating Spotlight Summary Card
    var card = document.getElementById("spotlight-card");
    if (!card) return;
    if (!prob) {
      card.style.display = "none";
      return;
    }
    var ancCount = Object.keys(ancestorSet).length;
    var chipsHtml = (prob.nodes || []).map(function (nid) {
      var nd = NODE_MAP[nid];
      return '<button class="spot-node-chip" data-open-node="' + nid + '">' + escHtml(nd ? nd.short : nid) + "</button>";
    }).join("");

    var html = '<div class="spot-card-head">';
    html += '<span class="spot-badge">' + escHtml(prob.num) + " · " + prob.nodes.length + " Core Theorem" + (prob.nodes.length > 1 ? "s" : "") + (ancCount ? " + " + ancCount + " Prereq" : "") + "</span>";
    html += '<button class="btn-ghost btn-sm" id="spot-card-close">✕</button>';
    html += "</div>";
    html += '<div class="spot-card-title">' + escHtml(prob.title) + "</div>";
    html += '<div class="spot-chips">' + chipsHtml + "</div>";
    html += '<div class="spot-card-actions">';
    html += '<button class="btn-gold btn-sm" id="spot-open-proof">Open Guided Proof →</button>';
    if (prob.viz) {
      html += '<button class="btn-accent btn-sm" id="spot-open-viz">Open Visualizer</button>';
    }
    html += "</div>";

    card.innerHTML = html;
    card.style.display = "block";

    card.querySelector("#spot-card-close").addEventListener("click", function () {
      setSpotlight(null);
    });
    card.querySelector("#spot-open-proof").addEventListener("click", function () {
      openProblem(prob.id);
    });
    var vizBtn = card.querySelector("#spot-open-viz");
    if (vizBtn) {
      vizBtn.addEventListener("click", function () {
        openVisualizer(prob.viz.tab, prob.viz.preset);
      });
    }
    card.querySelectorAll("[data-open-node]").forEach(function (b) {
      b.addEventListener("click", function () {
        openNodeInspector(b.getAttribute("data-open-node"));
      });
    });
  }

  function setSpotlight(probId) {
    state.spotlightProbId = probId || null;
    if (probId) {
      state.unitFilter = "ALL";
      renderUnitDock();
    }
    updateConstellationVisuals();
  }

  function openNodeInspector(nodeId) {
    var node = NODE_MAP[nodeId];
    if (!node) return;
    state.selectedNodeId = nodeId;
    updateConstellationVisuals();

    var u = UNIT_MAP[node.unit];
    var meta = document.getElementById("inspector-meta");
    var body = document.getElementById("inspector-body");
    var drawer = document.getElementById("inspector-drawer");

    meta.innerHTML =
      '<span class="tag-pill" style="border-color:' + u.color + ';color:' + u.color + '">' + escHtml(u.name) + "</span>" +
      '<span class="tag-pill">' + escHtml(node.kind) + "</span>" +
      '<span class="tag-pill">Notes ' + escHtml(node.pages) + "</span>";

    var prereqIds = PREREQS[nodeId] || [];
    var depIds = DEPENDENTS[nodeId] || [];
    var linkedProbs = NODE_PROBLEMS[nodeId] || [];

    var html = '<h2 class="ins-title">' + escHtml(node.title) + "</h2>";
    html += '<p class="ins-statement">' + formatRich(node.statement) + "</p>";
    if (node.formula) {
      html += '<div class="formula-box">$$' + node.formula + "$$</div>";
    }
    if (node.viz) {
      html += '<div style="margin-bottom:14px"><button class="btn-accent" id="ins-launch-viz">Launch Interactive Visualizer →</button></div>';
    }

    html += '<div class="ins-section-label">Proof & Lecture Notes Walkthrough</div>';
    html += '<ul class="proof-list">';
    (node.proof || []).forEach(function (step) {
      html += "<li>" + formatRich(step) + "</li>";
    });
    html += "</ul>";

    if (node.examNote) {
      html += '<div class="exam-note-box"><strong>Exam Insight:</strong> ' + formatRich(node.examNote) + "</div>";
    }

    if (prereqIds.length) {
      html += '<div class="ins-section-label">Prerequisites (← Builds Upon)</div><div class="dep-chips">';
      prereqIds.forEach(function (pid) {
        var pn = NODE_MAP[pid];
        html += '<button class="dep-chip" data-jump-node="' + pid + '">← ' + escHtml(pn.short) + "</button>";
      });
      html += "</div>";
    }

    if (depIds.length) {
      html += '<div class="ins-section-label">Unlocks (→ Feeds Into)</div><div class="dep-chips">';
      depIds.forEach(function (did) {
        var dn = NODE_MAP[did];
        html += '<button class="dep-chip" data-jump-node="' + did + '">' + escHtml(dn.short) + " →</button>";
      });
      html += "</div>";
    }

    html += '<div class="ins-section-label">Problems Using This Theorem (' + linkedProbs.length + ")</div>";
    if (linkedProbs.length) {
      html += '<div class="linked-prob-list">';
      linkedProbs.forEach(function (pr) {
        html += '<div class="linked-prob-row">';
        html += '<div class="linked-prob-info"><div class="linked-prob-num">' + escHtml(pr.num) + '</div><div class="linked-prob-title">' + escHtml(pr.title) + "</div></div>";
        html += '<div class="linked-prob-btns">';
        html += '<button class="btn-gold btn-sm" data-ins-spot="' + pr.id + '" title="Spotlight this problem on the constellation">Spotlight ✦</button>';
        html += '<button class="btn-ghost btn-sm" data-ins-prob="' + pr.id + '">Proof →</button>';
        html += "</div></div>";
      });
      html += "</div>";
    } else {
      html += '<p style="color:var(--text-muted);font-size:12.5px">Core conceptual foundation supporting downstream theorems.</p>';
    }

    body.innerHTML = html;
    window.MA101_RENDER_MATH(body);
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");

    var lv = body.querySelector("#ins-launch-viz");
    if (lv) {
      lv.addEventListener("click", function () { openVisualizer(node.viz, null); });
    }
    body.querySelectorAll("[data-jump-node]").forEach(function (b) {
      b.addEventListener("click", function () { openNodeInspector(b.getAttribute("data-jump-node")); });
    });
    body.querySelectorAll("[data-ins-spot]").forEach(function (b) {
      b.addEventListener("click", function () {
        setSpotlight(b.getAttribute("data-ins-spot"));
      });
    });
    body.querySelectorAll("[data-ins-prob]").forEach(function (b) {
      b.addEventListener("click", function () { openProblem(b.getAttribute("data-ins-prob")); });
    });
  }

  function closeNodeInspector() {
    state.selectedNodeId = null;
    var drawer = document.getElementById("inspector-drawer");
    if (drawer) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }
    updateConstellationVisuals();
  }

  // Pan & Zoom Controls on SVG Canvas
  var didDragCanvas = false;
  function bindConstellationInteractions() {
    var svg = document.getElementById("constellation-svg");
    var panning = false;
    var startX = 0, startY = 0, origX = 0, origY = 0;

    svg.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".const-node")) return;
      panning = true;
      didDragCanvas = false;
      startX = e.clientX;
      startY = e.clientY;
      origX = state.vp.x;
      origY = state.vp.y;
      svg.setPointerCapture(e.pointerId);
    });

    svg.addEventListener("pointermove", function (e) {
      if (!panning) return;
      var rect = svg.getBoundingClientRect();
      var ratioX = 1560 / Math.max(1, rect.width);
      var ratioY = 920 / Math.max(1, rect.height);
      var dx = e.clientX - startX;
      var dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 5) didDragCanvas = true;
      state.vp.x = origX + dx * ratioX;
      state.vp.y = origY + dy * ratioY;
      applyViewportTransform();
    });

    svg.addEventListener("pointerup", function () { panning = false; });
    svg.addEventListener("pointercancel", function () { panning = false; });

    svg.addEventListener("click", function (e) {
      if (!didDragCanvas && !e.target.closest(".const-node")) {
        closeNodeInspector();
      }
      didDragCanvas = false;
    });

    svg.addEventListener("wheel", function (e) {
      e.preventDefault();
      var factor = e.deltaY < 0 ? 1.1 : 0.91;
      var nextScale = Math.max(0.55, Math.min(2.2, state.vp.scale * factor));
      // Zoom smoothly around canvas center
      var cx = 780, cy = 460;
      state.vp.x = cx - ((cx - state.vp.x) / state.vp.scale) * nextScale;
      state.vp.y = cy - ((cy - state.vp.y) / state.vp.scale) * nextScale;
      state.vp.scale = nextScale;
      applyViewportTransform();
    }, { passive: false });

    document.getElementById("zoom-in").addEventListener("click", function () {
      state.vp.scale = Math.min(2.2, state.vp.scale * 1.16);
      applyViewportTransform();
    });
    document.getElementById("zoom-out").addEventListener("click", function () {
      state.vp.scale = Math.max(0.55, state.vp.scale * 0.86);
      applyViewportTransform();
    });
    document.getElementById("zoom-fit").addEventListener("click", function () {
      state.vp = { x: 108, y: 128, scale: 0.86 };
      applyViewportTransform();
    });
    document.getElementById("inspector-close").addEventListener("click", closeNodeInspector);

    document.getElementById("spotlight-select").addEventListener("change", function (e) {
      setSpotlight(e.target.value || null);
    });
    document.getElementById("spotlight-clear-btn").addEventListener("click", function () {
      setSpotlight(null);
    });
    document.getElementById("spotlight-ancestors-btn").addEventListener("click", function () {
      state.includeAncestors = !state.includeAncestors;
      updateConstellationVisuals();
    });
    document.querySelectorAll(".quick-chip").forEach(function (c) {
      c.addEventListener("click", function () {
        var pid = c.getAttribute("data-spot");
        setSpotlight(state.spotlightProbId === pid ? null : pid);
      });
    });
  }

  // =========================================================================
  // VIEW 2: PROBLEM SETS READER (41 VERIFIED STEP-BY-STEP SOLUTIONS)
  // =========================================================================
  function getFilteredProblems() {
    var q = state.psQuery.trim().toLowerCase();
    return PROBLEMS.filter(function (p) {
      if (state.psSet !== "ALL" && p.set !== state.psSet) return false;
      if (state.psUnit !== "ALL" && p.unit !== state.psUnit) return false;
      if (q) {
        var hay = (p.num + " " + p.title + " " + p.statement + " " + p.nodes.map(function (nid) { return NODE_MAP[nid] ? NODE_MAP[nid].short : ""; }).join(" ")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function renderProblemSidebar() {
    var list = document.getElementById("ps-list");
    if (!list) return;
    var items = getFilteredProblems();

    document.querySelectorAll(".ps-tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-set") === state.psSet);
    });

    if (!items.length) {
      list.innerHTML = '<div style="padding:18px;text-align:center;color:var(--text-muted)">No matching problems.</div>';
      return;
    }

    var html = "";
    items.forEach(function (p) {
      var u = UNIT_MAP[p.unit];
      var done = !!state.mastered[p.id];
      html += '<button class="ps-item' + (p.id === state.activeProbId ? " active" : "") + '" data-pid="' + p.id + '">';
      html += '<div class="ps-item-top">';
      html += '<span class="ps-item-num"><span class="unit-swatch" style="background:' + u.color + '"></span>' + escHtml(p.num) + "</span>";
      html += done ? '<span class="ps-check" title="Mastered">✓</span>' : '<span class="tag-pill" style="font-size:10px">' + escHtml(p.difficulty) + "</span>";
      html += "</div>";
      html += '<div class="ps-item-title">' + escHtml(p.title) + "</div>";
      html += "</button>";
    });
    list.innerHTML = html;

    list.querySelectorAll("[data-pid]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.activeProbId = b.getAttribute("data-pid");
        state.revealedSteps = 0;
        state.showHint = false;
        renderProblemSidebar();
        renderProblemReader();
      });
    });
  }

  function renderProblemReader() {
    var pane = document.getElementById("problem-reader");
    if (!pane) return;
    var p = PROB_MAP[state.activeProbId] || PROBLEMS[0];
    var u = UNIT_MAP[p.unit];
    var done = !!state.mastered[p.id];
    var totalSteps = p.steps.length;
    var allShown = state.revealedSteps >= totalSteps;

    var allIdx = PROBLEMS.findIndex(function (x) { return x.id === p.id; });
    var prevP = allIdx > 0 ? PROBLEMS[allIdx - 1] : null;
    var nextP = allIdx < PROBLEMS.length - 1 ? PROBLEMS[allIdx + 1] : null;

    var html = '<div class="problem-inner">';
    html += '<div class="prob-header-row">';
    html += '<div class="prob-badges">';
    html += '<span class="spot-badge">' + escHtml(p.num) + "</span>";
    html += '<span class="tag-pill" style="border-color:' + u.color + ';color:' + u.color + '">' + escHtml(u.name) + "</span>";
    html += '<span class="tag-pill">' + escHtml(p.difficulty) + "</span>";
    html += "</div>";
    html += '<div class="prob-actions-top">';
    if (p.viz) {
      html += '<button class="btn-accent btn-sm" id="pr-open-viz">Interactive Visualizer →</button>';
    }
    html += '<button class="' + (done ? "btn-success" : "btn-ghost") + ' btn-sm" id="pr-toggle-master">' + (done ? "✓ Mastered" : "Mark Mastered") + "</button>";
    html += "</div></div>";

    html += '<h1 class="prob-title">' + escHtml(p.title) + "</h1>";
    html += '<div class="prob-statement-card" style="--unit-accent:' + u.color + '">' + formatRich(p.statement) + "</div>";

    // Constellation Dependency Spotlight Strip
    html += '<div class="prob-constellation-bar">';
    html += '<div class="prob-const-left"><span class="prob-const-lbl">Theorems Used:</span>';
    p.nodes.forEach(function (nid) {
      var nd = NODE_MAP[nid];
      html += '<button class="spot-node-chip" data-pr-node="' + nid + '">' + escHtml(nd ? nd.short : nid) + "</button>";
    });
    html += "</div>";
    html += '<button class="btn-gold btn-sm" id="pr-spotlight-btn">Illuminate on Constellation ✦</button>';
    html += "</div>";

    // Hint Toggle
    html += '<div class="prob-hint-wrap">';
    html += '<button class="btn-ghost btn-sm" id="pr-hint-btn">' + (state.showHint ? "Hide Hint" : "Show Strategy Hint") + "</button>";
    if (state.showHint) {
      html += '<div class="prob-hint-box"><strong>Hint:</strong> ' + formatRich(p.hint) + "</div>";
    }
    html += "</div>";

    // Guided Proof Stepper
    html += '<div class="stepper-head">';
    html += '<span class="stepper-title">Guided Proof Stepper (' + Math.min(state.revealedSteps, totalSteps) + " / " + totalSteps + " steps revealed)</span>";
    html += '<div class="stepper-btns">';
    if (!allShown) {
      html += '<button class="btn-accent btn-sm" id="pr-next-step">Reveal Step ' + (state.revealedSteps + 1) + " →</button>";
      html += '<button class="btn-ghost btn-sm" id="pr-show-all">Show Full Proof</button>';
    } else {
      html += '<button class="btn-ghost btn-sm" id="pr-reset-steps">Reset Steps</button>';
    }
    html += "</div></div>";

    html += '<div class="steps-stack">';
    for (var i = 0; i < Math.min(state.revealedSteps, totalSteps); i++) {
      html += '<div class="proof-step-card"><div class="step-num-badge">' + (i + 1) + "</div><div>" + formatRich(p.steps[i]) + "</div></div>";
    }
    if (!allShown) {
      html += '<div class="step-hidden-placeholder" id="pr-click-reveal">Click to reveal Step ' + (state.revealedSteps + 1) + " of " + totalSteps + " (or press Show Full Proof)</div>";
    }
    html += "</div>";

    // Final Answer Box (shown once all steps revealed or always available via button)
    if (allShown) {
      html += '<div class="answer-box"><div class="answer-label">Final Verified Result</div><div>' + formatRich(p.answer) + "</div></div>";
    }

    // Prev / Next Footer
    html += '<div class="prob-footer-nav">';
    html += prevP ? '<button class="btn-ghost" id="pr-prev">← ' + escHtml(prevP.num) + "</button>" : "<span></span>";
    html += nextP ? '<button class="btn-ghost" id="pr-next">' + escHtml(nextP.num) + " →</button>" : "<span></span>";
    html += "</div></div>";

    pane.innerHTML = html;
    window.MA101_RENDER_MATH(pane);

    pane.querySelector("#pr-toggle-master").addEventListener("click", function () {
      state.mastered[p.id] = !state.mastered[p.id];
      persist();
      updateMasteryPill();
      renderProblemSidebar();
      renderProblemReader();
    });
    pane.querySelector("#pr-spotlight-btn").addEventListener("click", function () {
      state.spotlightProbId = p.id;
      state.unitFilter = "ALL";
      switchView("constellation");
      renderUnitDock();
      updateConstellationVisuals();
    });
    pane.querySelectorAll("[data-pr-node]").forEach(function (b) {
      b.addEventListener("click", function () {
        var nid = b.getAttribute("data-pr-node");
        state.spotlightProbId = p.id;
        switchView("constellation");
        openNodeInspector(nid);
      });
    });
    var vizBtn = pane.querySelector("#pr-open-viz");
    if (vizBtn) {
      vizBtn.addEventListener("click", function () { openVisualizer(p.viz.tab, p.viz.preset); });
    }
    pane.querySelector("#pr-hint-btn").addEventListener("click", function () {
      state.showHint = !state.showHint;
      renderProblemReader();
    });
    var nextStep = pane.querySelector("#pr-next-step");
    if (nextStep) nextStep.addEventListener("click", function () { state.revealedSteps++; renderProblemReader(); });
    var clickRev = pane.querySelector("#pr-click-reveal");
    if (clickRev) clickRev.addEventListener("click", function () { state.revealedSteps++; renderProblemReader(); });
    var showAll = pane.querySelector("#pr-show-all");
    if (showAll) showAll.addEventListener("click", function () { state.revealedSteps = totalSteps; renderProblemReader(); });
    var resetSt = pane.querySelector("#pr-reset-steps");
    if (resetSt) resetSt.addEventListener("click", function () { state.revealedSteps = 0; renderProblemReader(); });
    var prevBtn = pane.querySelector("#pr-prev");
    if (prevBtn) prevBtn.addEventListener("click", function () { openProblem(prevP.id); });
    var nextBtn = pane.querySelector("#pr-next");
    if (nextBtn) nextBtn.addEventListener("click", function () { openProblem(nextP.id); });
  }

  function openProblem(probId) {
    state.activeProbId = probId;
    state.revealedSteps = 0;
    state.showHint = false;
    switchView("problems");
  }

  // =========================================================================
  // VIEW 3: 5 INTERACTIVE MATHEMATICAL VISUALIZERS
  // =========================================================================
  function renderVizTabs() {
    var wrap = document.getElementById("viz-tabs");
    if (!wrap) return;
    wrap.innerHTML = VIZ.TABS.map(function (t) {
      return '<button class="viz-tab-btn' + (t.id === state.vizTab ? " active" : "") + '" data-vtab="' + t.id + '">' +
        escHtml(t.label) + ' <span class="viz-tab-unit">' + escHtml(t.unit) + "</span></button>";
    }).join("");
    wrap.querySelectorAll("[data-vtab]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.vizTab = b.getAttribute("data-vtab");
        state.vizPreset = null;
        renderVizTabs();
        mountCurrentVisualizer();
      });
    });
  }

  function mountCurrentVisualizer() {
    var stage = document.getElementById("viz-stage");
    if (!stage) return;
    VIZ.mount(state.vizTab, stage, state.vizPreset);
  }

  function openVisualizer(tabId, preset) {
    state.vizTab = tabId || "matrix";
    state.vizPreset = preset || null;
    switchView("visualizers");
  }

  // =========================================================================
  // VIEW 4: EXAM ARENA (True/False, Series Classifier, Flashcards, 15m Mock)
  // =========================================================================
  var mockInterval = null;
  function stopMockTimer() {
    if (mockInterval) { clearInterval(mockInterval); mockInterval = null; }
  }

  function renderExamView() {
    document.querySelectorAll(".exam-tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-emode") === state.examMode);
    });
    var stage = document.getElementById("exam-stage");
    if (!stage) return;
    if (state.examMode !== "mock") stopMockTimer();

    if (state.examMode === "tf") renderTrueFalse(stage);
    else if (state.examMode === "series") renderSeriesTrainer(stage);
    else if (state.examMode === "flashcards") renderFlashcards(stage);
    else if (state.examMode === "mock") renderMockExam(stage);
  }

  function renderTrueFalse(stage) {
    var list = EXAM.trueFalse.filter(function (q) { return state.tfUnit === "ALL" || q.unit === state.tfUnit; });
    if (state.tfIdx >= list.length) state.tfIdx = 0;
    var q = list[state.tfIdx];
    var ans = state.tfAnswered[q.id];
    var score = Object.keys(state.tfAnswered).filter(function (k) { return state.tfAnswered[k].ok; }).length;
    var attempted = Object.keys(state.tfAnswered).length;

    var html = '<div class="exam-card">';
    html += '<div class="exam-top-meta">';
    html += '<div class="viz-presets">';
    ["ALL", "U1", "U2", "U3", "U4", "U5", "U6"].forEach(function (u) {
      html += '<button class="viz-mini-btn' + (state.tfUnit === u ? " active" : "") + '" data-tfu="' + u + '">' + (u === "ALL" ? "All Units" : u) + "</button>";
    });
    html += "</div>";
    html += '<span class="tag-pill">Question ' + (state.tfIdx + 1) + " / " + list.length + " · Score: " + score + "/" + attempted + "</span>";
    html += "</div>";

    html += '<div class="exam-statement">' + formatRich(q.statement) + "</div>";

    var tCls = ans ? (q.answer === true ? " correct" : (ans.pick === true ? " wrong" : "")) : "";
    var fCls = ans ? (q.answer === false ? " correct" : (ans.pick === false ? " wrong" : "")) : "";
    html += '<div class="tf-btn-row">';
    html += '<button class="tf-choice' + tCls + '" data-tfpick="true">TRUE</button>';
    html += '<button class="tf-choice' + fCls + '" data-tfpick="false">FALSE (Counterexample)</button>';
    html += "</div>";

    if (ans) {
      html += '<div class="exam-feedback">';
      html += '<div>' + (ans.ok ? '<span class="badge-ok">✓ Correct!</span>' : '<span class="badge-danger">✗ Incorrect</span>') + " &nbsp; Official Verdict: <strong>" + (q.answer ? "TRUE" : "FALSE") + "</strong></div>";
      if (q.counterexample) {
        html += '<div class="counterex-box"><strong>Counterexample:</strong> ' + formatRich(q.counterexample) + "</div>";
      }
      html += "<div>" + formatRich(q.explanation) + "</div>";
      html += "</div>";
    }

    html += '<div class="prob-footer-nav">';
    html += '<button class="btn-ghost" id="tf-prev">← Previous</button>';
    html += '<button class="btn-accent" id="tf-next">Next Question →</button>';
    html += "</div></div>";

    stage.innerHTML = html;
    window.MA101_RENDER_MATH(stage);

    stage.querySelectorAll("[data-tfu]").forEach(function (b) {
      b.addEventListener("click", function () { state.tfUnit = b.getAttribute("data-tfu"); state.tfIdx = 0; renderTrueFalse(stage); });
    });
    stage.querySelectorAll("[data-tfpick]").forEach(function (b) {
      b.addEventListener("click", function () {
        var pick = b.getAttribute("data-tfpick") === "true";
        state.tfAnswered[q.id] = { pick: pick, ok: pick === q.answer };
        renderTrueFalse(stage);
      });
    });
    stage.querySelector("#tf-prev").addEventListener("click", function () {
      state.tfIdx = (state.tfIdx - 1 + list.length) % list.length;
      renderTrueFalse(stage);
    });
    stage.querySelector("#tf-next").addEventListener("click", function () {
      state.tfIdx = (state.tfIdx + 1) % list.length;
      renderTrueFalse(stage);
    });
  }

  function renderSeriesTrainer(stage) {
    var list = EXAM.seriesClassifier;
    var q = list[state.scIdx];
    var checked = state.scChecked[q.id];
    var TESTS = ["nth-Term", "Comparison", "Limit Comparison", "p-Series / Geometric", "Ratio", "Root", "Alternating (Leibniz)"];
    var VERDICTS = ["Absolutely Convergent", "Conditionally Convergent", "Divergent"];

    var html = '<div class="exam-card">';
    html += '<div class="exam-top-meta"><span class="spot-badge">Series Classifier · Unit IV</span>';
    html += '<span class="tag-pill">Drill ' + (state.scIdx + 1) + " / " + list.length + "</span></div>";

    html += '<div class="series-display">$$' + q.series + "$$</div>";

    html += '<div class="ins-section-label">1. Select the Fastest Convergence Test</div><div class="option-grid">';
    TESTS.forEach(function (t) {
      var cls = "";
      if (checked) {
        if (t === q.bestTest) cls = " correct";
        else if (t === checked.test) cls = " wrong";
      } else if (state.scPickTest === t) {
        cls = " selected";
      }
      html += '<button class="opt-chip' + cls + '" data-sctest="' + escHtml(t) + '">' + escHtml(t) + "</button>";
    });
    html += "</div>";

    html += '<div class="ins-section-label">2. Select the Final Convergence Verdict</div><div class="option-grid">';
    VERDICTS.forEach(function (v) {
      var cls = "";
      if (checked) {
        if (v === q.verdict) cls = " correct";
        else if (v === checked.verdict) cls = " wrong";
      } else if (state.scPickVerdict === v) {
        cls = " selected";
      }
      html += '<button class="opt-chip' + cls + '" data-scverd="' + escHtml(v) + '">' + escHtml(v) + "</button>";
    });
    html += "</div>";

    if (!checked) {
      html += '<button class="btn-gold" id="sc-check">Check Classification</button>';
    } else {
      html += '<div class="exam-feedback">';
      html += '<div>' + (checked.ok ? '<span class="badge-ok">✓ Exact Match!</span>' : '<span class="badge-warn">Review Answer</span>') +
        " &nbsp; Best Test: <strong>" + escHtml(q.bestTest) + "</strong> · Verdict: <strong>" + escHtml(q.verdict) + "</strong></div>";
      html += "<div>" + formatRich(q.reason) + "</div></div>";
    }

    html += '<div class="prob-footer-nav">';
    html += '<button class="btn-ghost" id="sc-prev">← Previous</button>';
    html += '<button class="btn-accent" id="sc-next">Next Series →</button>';
    html += "</div></div>";

    stage.innerHTML = html;
    window.MA101_RENDER_MATH(stage);

    stage.querySelectorAll("[data-sctest]").forEach(function (b) {
      b.addEventListener("click", function () { if (checked) return; state.scPickTest = b.getAttribute("data-sctest"); renderSeriesTrainer(stage); });
    });
    stage.querySelectorAll("[data-scverd]").forEach(function (b) {
      b.addEventListener("click", function () { if (checked) return; state.scPickVerdict = b.getAttribute("data-scverd"); renderSeriesTrainer(stage); });
    });
    var chk = stage.querySelector("#sc-check");
    if (chk) {
      chk.addEventListener("click", function () {
        if (!state.scPickTest || !state.scPickVerdict) return;
        state.scChecked[q.id] = {
          test: state.scPickTest,
          verdict: state.scPickVerdict,
          ok: state.scPickTest === q.bestTest && state.scPickVerdict === q.verdict
        };
        renderSeriesTrainer(stage);
      });
    }
    stage.querySelector("#sc-prev").addEventListener("click", function () {
      state.scIdx = (state.scIdx - 1 + list.length) % list.length;
      state.scPickTest = null; state.scPickVerdict = null;
      renderSeriesTrainer(stage);
    });
    stage.querySelector("#sc-next").addEventListener("click", function () {
      state.scIdx = (state.scIdx + 1) % list.length;
      state.scPickTest = null; state.scPickVerdict = null;
      renderSeriesTrainer(stage);
    });
  }

  function renderFlashcards(stage) {
    var list = EXAM.flashcards.filter(function (c) { return state.fcUnit === "ALL" || c.unit === state.fcUnit; });
    if (state.fcIdx >= list.length) state.fcIdx = 0;
    var card = list[state.fcIdx];
    var knownCount = Object.keys(state.fcKnown).filter(function (k) { return state.fcKnown[k]; }).length;

    var html = '<div class="flashcard-wrap">';
    html += '<div class="exam-top-meta"><div class="viz-presets">';
    ["ALL", "U1", "U2", "U3", "U4", "U5", "U6"].forEach(function (u) {
      html += '<button class="viz-mini-btn' + (state.fcUnit === u ? " active" : "") + '" data-fcu="' + u + '">' + (u === "ALL" ? "All (30)" : u) + "</button>";
    });
    html += '</div><span class="tag-pill">Card ' + (state.fcIdx + 1) + " / " + list.length + " · Mastered: " + knownCount + "/30</span></div>";

    html += '<div class="flashcard-box' + (state.fcFlipped ? " flipped" : "") + '" id="fc-box">';
    html += '<div class="exam-top-meta"><span class="fc-side-tag">' + (state.fcFlipped ? "PROOF SKETCH / ANSWER" : "PROMPT · " + escHtml(card.unit)) + '</span><span class="tag-pill">' + escHtml(card.tag) + "</span></div>";
    html += '<div class="fc-content">' + formatRich(state.fcFlipped ? card.back : card.front) + "</div>";
    html += '<div class="fc-hint">Click card or press Space to flip · ← / → to navigate</div>';
    html += "</div>";

    html += '<div class="prob-footer-nav" style="margin-top:4px;border-top:none;padding-top:0">';
    html += '<button class="btn-ghost" id="fc-prev">← Previous</button>';
    html += '<button class="' + (state.fcKnown[card.id] ? "btn-success" : "btn-gold") + '" id="fc-know">' + (state.fcKnown[card.id] ? "✓ Known" : "Mark Known") + "</button>";
    html += '<button class="btn-accent" id="fc-next">Next Card →</button>';
    html += "</div></div>";

    stage.innerHTML = html;
    window.MA101_RENDER_MATH(stage);

    stage.querySelectorAll("[data-fcu]").forEach(function (b) {
      b.addEventListener("click", function () { state.fcUnit = b.getAttribute("data-fcu"); state.fcIdx = 0; state.fcFlipped = false; renderFlashcards(stage); });
    });
    stage.querySelector("#fc-box").addEventListener("click", function () { state.fcFlipped = !state.fcFlipped; renderFlashcards(stage); });
    stage.querySelector("#fc-know").addEventListener("click", function () { state.fcKnown[card.id] = !state.fcKnown[card.id]; renderFlashcards(stage); });
    stage.querySelector("#fc-prev").addEventListener("click", function () { state.fcIdx = (state.fcIdx - 1 + list.length) % list.length; state.fcFlipped = false; renderFlashcards(stage); });
    stage.querySelector("#fc-next").addEventListener("click", function () { state.fcIdx = (state.fcIdx + 1) % list.length; state.fcFlipped = false; renderFlashcards(stage); });
  }

  function startNewMock() {
    stopMockTimer();
    function shuffle(arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
    var tfPick = shuffle(EXAM.trueFalse).slice(0, 8).map(function (q) {
      return { kind: "tf", unit: q.unit, data: q };
    });
    var scPick = shuffle(EXAM.seriesClassifier).slice(0, 4).map(function (q) {
      return { kind: "series", unit: "U4", data: q };
    });
    state.mock = {
      items: shuffle(tfPick.concat(scPick)),
      idx: 0,
      answers: {},
      remainingSec: 15 * 60,
      submitted: false
    };
    mockInterval = setInterval(function () {
      if (!state.mock || state.mock.submitted) { stopMockTimer(); return; }
      state.mock.remainingSec--;
      if (state.mock.remainingSec <= 0) {
        state.mock.remainingSec = 0;
        state.mock.submitted = true;
        stopMockTimer();
        renderExamView();
        return;
      }
      var el = document.getElementById("mock-timer-val");
      if (el) el.textContent = formatTime(state.mock.remainingSec);
    }, 1000);
  }

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function renderMockExam(stage) {
    if (!state.mock) {
      stage.innerHTML =
        '<div class="exam-card" style="text-align:center;padding:38px 28px">' +
        '<span class="spot-badge">MA101 · 15-Minute Timed Mock</span>' +
        '<h2 class="ins-title" style="margin-top:12px">Mixed Exam Simulation (Units I–VI)</h2>' +
        '<p style="color:var(--text-soft);max-width:520px;margin:0 auto 22px">12 randomized questions (8 rigorous True/False + 4 Series Convergence Verdicts) spanning Linear Algebra, Real Analysis, Continuity, and Inner Product Spaces.</p>' +
        '<button class="btn-gold" id="mock-start">Begin 15-Minute Mock Exam →</button></div>';
      stage.querySelector("#mock-start").addEventListener("click", function () { startNewMock(); renderMockExam(stage); });
      return;
    }

    var m = state.mock;
    if (m.submitted) {
      var correct = 0;
      var byUnit = {};
      m.items.forEach(function (it, i) {
        var ans = m.answers[i];
        var ok = it.kind === "tf" ? (ans === it.data.answer) : (ans === it.data.verdict);
        if (ok) correct++;
        if (!byUnit[it.unit]) byUnit[it.unit] = { ok: 0, tot: 0 };
        byUnit[it.unit].tot++;
        if (ok) byUnit[it.unit].ok++;
      });

      var html = '<div class="exam-card">';
      html += '<div class="exam-top-meta"><span class="badge-ok">Mock Exam Complete</span><button class="btn-gold btn-sm" id="mock-retry">New Mock Exam</button></div>';
      html += '<h2 class="ins-title">Score: ' + correct + " / " + m.items.length + " (" + Math.round((correct / m.items.length) * 100) + "%)</h2>";
      html += '<div class="dep-chips" style="margin-bottom:18px">';
      Object.keys(byUnit).sort().forEach(function (u) {
        html += '<span class="tag-pill">' + u + ": " + byUnit[u].ok + "/" + byUnit[u].tot + "</span>";
      });
      html += "</div>";
      html += '<div class="steps-stack">';
      m.items.forEach(function (it, i) {
        var ans = m.answers[i];
        var ok = it.kind === "tf" ? (ans === it.data.answer) : (ans === it.data.verdict);
        var qTxt = it.kind === "tf" ? it.data.statement : "Classify $" + it.data.series + "$";
        var exp = it.kind === "tf" ? (it.data.counterexample ? it.data.counterexample + " " : "") + it.data.explanation : it.data.verdict + " — " + it.data.reason;
        html += '<div class="proof-step-card"><div class="step-num-badge" style="color:' + (ok ? "var(--green)" : "var(--red)") + '">' + (ok ? "✓" : "✗") + "</div><div><strong>Q" + (i + 1) + " (" + it.unit + "):</strong> " + formatRich(qTxt) + '<div style="margin-top:5px;color:var(--text-muted);font-size:12.8px">' + formatRich(exp) + "</div></div></div>";
      });
      html += "</div></div>";
      stage.innerHTML = html;
      window.MA101_RENDER_MATH(stage);
      stage.querySelector("#mock-retry").addEventListener("click", function () { startNewMock(); renderMockExam(stage); });
      return;
    }

    var item = m.items[m.idx];
    var curAns = m.answers[m.idx];
    var html2 = '<div class="exam-card">';
    html2 += '<div class="exam-top-meta"><span class="tag-pill">Question ' + (m.idx + 1) + " / " + m.items.length + " · " + item.unit + '</span><span class="mock-timer" id="mock-timer-val">' + formatTime(m.remainingSec) + "</span></div>";
    html2 += '<div class="mock-q-pills">';
    m.items.forEach(function (_, i) {
      var cls = i === m.idx ? " current" : (m.answers[i] !== undefined ? " answered" : "");
      html2 += '<button class="mock-q-pill' + cls + '" data-mq="' + i + '">' + (i + 1) + "</button>";
    });
    html2 += "</div>";

    if (item.kind === "tf") {
      html2 += '<div class="exam-statement">' + formatRich(item.data.statement) + "</div>";
      html2 += '<div class="tf-btn-row">';
      html2 += '<button class="tf-choice' + (curAns === true ? " correct" : "") + '" data-mans="true">TRUE</button>';
      html2 += '<button class="tf-choice' + (curAns === false ? " correct" : "") + '" data-mans="false">FALSE</button>';
      html2 += "</div>";
    } else {
      html2 += '<div class="series-display">$$' + item.data.series + "$$</div>";
      html2 += '<div class="option-grid">';
      ["Absolutely Convergent", "Conditionally Convergent", "Divergent"].forEach(function (v) {
        html2 += '<button class="opt-chip' + (curAns === v ? " selected" : "") + '" data-mverd="' + escHtml(v) + '">' + escHtml(v) + "</button>";
      });
      html2 += "</div>";
    }

    html2 += '<div class="prob-footer-nav">';
    html2 += '<button class="btn-ghost" id="m-prev">← Prev</button>';
    html2 += '<div style="display:flex;gap:8px"><button class="btn-accent" id="m-next">Next →</button><button class="btn-gold" id="m-submit">Submit Exam</button></div>';
    html2 += "</div></div>";

    stage.innerHTML = html2;
    window.MA101_RENDER_MATH(stage);

    stage.querySelectorAll("[data-mq]").forEach(function (b) {
      b.addEventListener("click", function () { m.idx = parseInt(b.getAttribute("data-mq"), 10); renderMockExam(stage); });
    });
    stage.querySelectorAll("[data-mans]").forEach(function (b) {
      b.addEventListener("click", function () { m.answers[m.idx] = b.getAttribute("data-mans") === "true"; renderMockExam(stage); });
    });
    stage.querySelectorAll("[data-mverd]").forEach(function (b) {
      b.addEventListener("click", function () { m.answers[m.idx] = b.getAttribute("data-mverd"); renderMockExam(stage); });
    });
    stage.querySelector("#m-prev").addEventListener("click", function () { m.idx = (m.idx - 1 + m.items.length) % m.items.length; renderMockExam(stage); });
    stage.querySelector("#m-next").addEventListener("click", function () { m.idx = (m.idx + 1) % m.items.length; renderMockExam(stage); });
    stage.querySelector("#m-submit").addEventListener("click", function () { m.submitted = true; stopMockTimer(); renderMockExam(stage); });
  }

  // =========================================================================
  // GLOBAL QUICK JUMP (Ctrl+K / Cmd+K)
  // =========================================================================
  function openSearchModal() {
    var modal = document.getElementById("search-modal");
    var inp = document.getElementById("global-search-input");
    modal.style.display = "flex";
    inp.value = "";
    renderSearchResults("");
    setTimeout(function () { inp.focus(); }, 20);
  }

  function closeSearchModal() {
    document.getElementById("search-modal").style.display = "none";
  }

  function renderSearchResults(q) {
    var box = document.getElementById("global-search-results");
    var term = q.trim().toLowerCase();
    var rows = [];

    DATA.nodes.forEach(function (n) {
      if (!term || (n.short + " " + n.title + " " + n.unit).toLowerCase().indexOf(term) !== -1) {
        rows.push({ kind: "Theorem", badge: n.unit, title: n.title, id: n.id });
      }
    });
    PROBLEMS.forEach(function (p) {
      if (!term || (p.num + " " + p.title + " " + p.unit).toLowerCase().indexOf(term) !== -1) {
        rows.push({ kind: "Problem", badge: p.num, title: p.title, id: p.id });
      }
    });
    VIZ.TABS.forEach(function (v) {
      if (!term || (v.label + " " + v.unit).toLowerCase().indexOf(term) !== -1) {
        rows.push({ kind: "Visualizer", badge: v.unit, title: v.label, id: v.id });
      }
    });

    rows = rows.slice(0, 18);
    if (!rows.length) {
      box.innerHTML = '<div style="padding:18px;text-align:center;color:var(--text-muted)">No matching theorems, problems, or visualizers.</div>';
      return;
    }

    box.innerHTML = rows.map(function (r, idx) {
      return '<div class="search-row" data-srow="' + idx + '">' +
        '<div class="search-row-left"><span class="tag-pill">' + escHtml(r.badge) + '</span><span class="search-row-title">' + escHtml(r.title) + "</span></div>" +
        '<div style="display:flex;gap:5px;flex-shrink:0">' +
        (r.kind === "Problem" ? '<button class="btn-gold btn-sm" data-sspot="' + r.id + '">Spotlight ✦</button>' : "") +
        '<span class="tag-pill" style="opacity:0.7">' + r.kind + "</span></div></div>";
    }).join("");

    box.querySelectorAll("[data-sspot]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        closeSearchModal();
        state.spotlightProbId = b.getAttribute("data-sspot");
        switchView("constellation");
        updateConstellationVisuals();
      });
    });
    box.querySelectorAll("[data-srow]").forEach(function (el) {
      el.addEventListener("click", function () {
        var r = rows[parseInt(el.getAttribute("data-srow"), 10)];
        closeSearchModal();
        if (r.kind === "Theorem") { switchView("constellation"); openNodeInspector(r.id); }
        else if (r.kind === "Problem") openProblem(r.id);
        else if (r.kind === "Visualizer") openVisualizer(r.id, null);
      });
    });
  }

  // =========================================================================
  // INITIALIZATION & EVENT BINDING
  // =========================================================================
  function init() {
    applyTheme();
    updateMasteryPill();
    buildConstellationSVG();
    bindConstellationInteractions();

    // Top bar nav
    document.getElementById("brand-home").addEventListener("click", function () {
      switchView("constellation");
    });
    document.querySelectorAll(".mode-btn").forEach(function (b) {
      b.addEventListener("click", function () { switchView(b.getAttribute("data-view")); });
    });
    document.getElementById("theme-toggle").addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      persist();
      applyTheme();
    });

    // Problems sidebar filters
    document.querySelectorAll(".ps-tab").forEach(function (b) {
      b.addEventListener("click", function () { state.psSet = b.getAttribute("data-set"); renderProblemSidebar(); });
    });
    document.getElementById("ps-search").addEventListener("input", function (e) {
      state.psQuery = e.target.value;
      renderProblemSidebar();
    });
    document.getElementById("ps-unit-filter").addEventListener("change", function (e) {
      state.psUnit = e.target.value;
      renderProblemSidebar();
    });

    // Exam Arena tabs
    document.querySelectorAll(".exam-tab").forEach(function (b) {
      b.addEventListener("click", function () {
        state.examMode = b.getAttribute("data-emode");
        renderExamView();
      });
    });

    // Quick Jump Modal
    document.getElementById("open-search-btn").addEventListener("click", openSearchModal);
    document.getElementById("search-modal").addEventListener("click", function (e) {
      if (e.target.id === "search-modal") closeSearchModal();
    });
    document.getElementById("global-search-input").addEventListener("input", function (e) {
      renderSearchResults(e.target.value);
    });

    // Keyboard Shortcuts
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchModal();
        return;
      }
      if (e.key === "Escape") {
        var modal = document.getElementById("search-modal");
        if (modal && modal.style.display !== "none") { closeSearchModal(); return; }
        if (state.selectedNodeId) { closeNodeInspector(); return; }
        if (state.spotlightProbId) { setSpotlight(null); return; }
      }
      // Flashcard shortcuts
      if (state.view === "exam" && state.examMode === "flashcards" && !e.target.matches("input, textarea, select")) {
        var list = EXAM.flashcards.filter(function (c) { return state.fcUnit === "ALL" || c.unit === state.fcUnit; });
        if (e.code === "Space") {
          e.preventDefault();
          state.fcFlipped = !state.fcFlipped;
          renderExamView();
        } else if (e.key === "ArrowRight") {
          state.fcIdx = (state.fcIdx + 1) % list.length;
          state.fcFlipped = false;
          renderExamView();
        } else if (e.key === "ArrowLeft") {
          state.fcIdx = (state.fcIdx - 1 + list.length) % list.length;
          state.fcFlipped = false;
          renderExamView();
        }
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
