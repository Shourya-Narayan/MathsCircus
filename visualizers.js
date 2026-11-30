/* MA101 Studio — 5 Interactive Mathematical Visualizers
 * 1. matrix   : Exact-Fraction Gauss–Jordan / RREF / Inverse [A|I] / LU Stepper
 * 2. seq      : ε-M Sequence Convergence & Infinite Series Partial-Sum Plotter
 * 3. cont     : ε-δ Continuity & Pathological Function Explorer
 * 4. gram     : Interactive 3D Gram–Schmidt & ℝ³ Subspace Orbit Viewer
 * 5. topology : Open/Closed Infinite Interval Animator & ε-Neighbourhood Probe (PS2-Q1)
 */

window.MA101_VIZ = (function () {
  "use strict";

  // =========================================================================
  // EXACT RATIONAL ARITHMETIC (Zero floating-point ugliness in Matrix/GS Labs)
  // =========================================================================
  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) { var t = a % b; a = b; b = t; }
    return a || 1;
  }

  function F(n, d) {
    if (d === undefined) d = 1;
    if (typeof n === "string") {
      var parts = n.trim().split("/");
      if (parts.length === 2) {
        n = parseInt(parts[0], 10);
        d = parseInt(parts[1], 10);
      } else {
        var fl = parseFloat(n);
        if (isNaN(fl)) return { n: 0, d: 1 };
        if (Math.abs(fl - Math.round(fl)) < 1e-9) { n = Math.round(fl); d = 1; }
        else { n = Math.round(fl * 1000); d = 1000; }
      }
    }
    if (isNaN(n) || isNaN(d) || d === 0) return { n: 0, d: 1 };
    if (d < 0) { n = -n; d = -d; }
    if (n === 0) return { n: 0, d: 1 };
    var g = gcd(n, d);
    return { n: n / g, d: d / g };
  }
  function fAdd(a, b) { return F(a.n * b.d + b.n * a.d, a.d * b.d); }
  function fSub(a, b) { return F(a.n * b.d - b.n * a.d, a.d * b.d); }
  function fMul(a, b) { return F(a.n * b.n, a.d * b.d); }
  function fDiv(a, b) { return F(a.n * b.d, a.d * b.n); }
  function fNeg(a)    { return { n: -a.n, d: a.d }; }
  function fZero(a)   { return a.n === 0; }
  function fOne(a)    { return a.n === 1 && a.d === 1; }
  function fVal(a)    { return a.n / a.d; }
  function fStr(a)    { return a.d === 1 ? String(a.n) : a.n + "/" + a.d; }
  function fTex(a)    {
    if (a.d === 1) return String(a.n);
    return (a.n < 0 ? "-" : "") + "\\tfrac{" + Math.abs(a.n) + "}{" + a.d + "}";
  }

  function cloneMat(M) {
    return M.map(function (row) { return row.map(function (c) { return { n: c.n, d: c.d }; }); });
  }

  function getThemeColors() {
    var cs = getComputedStyle(document.documentElement);
    function v(name, fb) { var val = cs.getPropertyValue(name); return (val && val.trim()) || fb; }
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    return {
      isLight: isLight,
      bg: v("--canvas-bg", isLight ? "#f7faff" : "#060e1c"),
      grid: isLight ? "rgba(15, 52, 110, 0.08)" : "rgba(56, 189, 248, 0.08)",
      axis: isLight ? "rgba(15, 35, 70, 0.48)" : "rgba(148, 197, 255, 0.45)",
      text: isLight ? "#142744" : "#dbeafe",
      muted: isLight ? "#526989" : "#7fa0c7",
      cyan: isLight ? "#0269a4" : "#38bdf8",
      gold: isLight ? "#b97300" : "#fbbf24",
      green: isLight ? "#047857" : "#34d399",
      pink: isLight ? "#be185d" : "#f472b6",
      purple: isLight ? "#6d28d9" : "#a78bfa",
      red: isLight ? "#dc2626" : "#f87171"
    };
  }

  function setupHiDPICanvas(canvas, cssW, cssH) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    canvas.style.width = cssW + "px";
    canvas.style.height = cssH + "px";
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function renderMathIn(el) {
    if (window.MA101_RENDER_MATH) window.MA101_RENDER_MATH(el);
  }

  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Active cleanup hook when switching visualizers
  var activeCleanup = null;
  function clearCleanup() {
    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch (e) {}
    }
    activeCleanup = null;
  }

  // =========================================================================
  // 1. MATRIX LAB — Exact-Fraction Gauss–Jordan / RREF / Inverse / LU Stepper
  // =========================================================================
  function computeRREFSteps(mat, augCols, mode) {
    // mode: "rref" | "inv"
    var M = cloneMat(mat);
    var rows = M.length;
    var cols = M[0].length;
    var pivotLimit = cols - augCols;
    var steps = [{
      title: mode === "inv" ? "Initial Augmented Matrix [A | I]" : "Initial Matrix [A | B]",
      op: "Start",
      elem: "I",
      matrix: cloneMat(M),
      highlightRows: [],
      pivot: null
    }];

    var r = 0;
    for (var c = 0; c < pivotLimit && r < rows; c++) {
      // Choose pivot: prefer 1 or -1 to minimize fractions, else first non-zero
      var piv = -1;
      for (var i = r; i < rows; i++) {
        if (!fZero(M[i][c])) {
          if (piv === -1) piv = i;
          if (M[i][c].d === 1 && Math.abs(M[i][c].n) === 1) { piv = i; break; }
        }
      }
      if (piv === -1) continue;

      if (piv !== r) {
        var tmp = M[r]; M[r] = M[piv]; M[piv] = tmp;
        steps.push({
          title: "Swap Row " + (r + 1) + " ↔ Row " + (piv + 1),
          op: "$R_" + (r + 1) + " \\leftrightarrow R_" + (piv + 1) + "$",
          elem: "$E_{" + (r + 1) + (piv + 1) + "}$",
          matrix: cloneMat(M),
          highlightRows: [r, piv],
          pivot: [r, c]
        });
      }

      var pval = M[r][c];
      if (!fOne(pval)) {
        var invP = fDiv(F(1), pval);
        for (var j = 0; j < cols; j++) M[r][j] = fMul(M[r][j], invP);
        steps.push({
          title: "Scale pivot row " + (r + 1) + " to 1",
          op: "$R_" + (r + 1) + " \\leftarrow (" + fTex(invP) + ") R_" + (r + 1) + "$",
          elem: "$E_" + (r + 1) + "(" + fTex(invP) + ")$",
          matrix: cloneMat(M),
          highlightRows: [r],
          pivot: [r, c]
        });
      }

      // Eliminate below first, then above
      for (var i2 = r + 1; i2 < rows; i2++) {
        if (!fZero(M[i2][c])) {
          var factor = M[i2][c];
          var negF = fNeg(factor);
          for (var j2 = 0; j2 < cols; j2++) {
            M[i2][j2] = fSub(M[i2][j2], fMul(factor, M[r][j2]));
          }
          var signStr = factor.n > 0 ? " - " + fTex(factor) : " + " + fTex(negF);
          steps.push({
            title: "Eliminate below pivot (" + (r + 1) + "," + (c + 1) + ")",
            op: "$R_" + (i2 + 1) + " \\leftarrow R_" + (i2 + 1) + signStr + " R_" + (r + 1) + "$",
            elem: "$E_{" + (i2 + 1) + (r + 1) + "}(" + fTex(negF) + ")$",
            matrix: cloneMat(M),
            highlightRows: [i2],
            pivot: [r, c]
          });
        }
      }
      r++;
    }

    // Upward elimination for RREF
    for (var rr = rows - 1; rr >= 0; rr--) {
      var pc = -1;
      for (var cc = 0; cc < pivotLimit; cc++) {
        if (!fZero(M[rr][cc])) { pc = cc; break; }
      }
      if (pc === -1) continue;
      for (var up = rr - 1; up >= 0; up--) {
        if (!fZero(M[up][pc])) {
          var fac = M[up][pc];
          var nfac = fNeg(fac);
          for (var j3 = 0; j3 < cols; j3++) {
            M[up][j3] = fSub(M[up][j3], fMul(fac, M[rr][j3]));
          }
          var sStr = fac.n > 0 ? " - " + fTex(fac) : " + " + fTex(nfac);
          steps.push({
            title: "Eliminate above pivot (" + (rr + 1) + "," + (pc + 1) + ")",
            op: "$R_" + (up + 1) + " \\leftarrow R_" + (up + 1) + sStr + " R_" + (rr + 1) + "$",
            elem: "$E_{" + (up + 1) + (rr + 1) + "}(" + fTex(nfac) + ")$",
            matrix: cloneMat(M),
            highlightRows: [up],
            pivot: [rr, pc]
          });
        }
      }
    }

    return steps;
  }

  function computeLUSteps(A, b) {
    var n = A.length;
    var U = cloneMat(A);
    var L = [];
    for (var i = 0; i < n; i++) {
      var row = [];
      for (var j = 0; j < n; j++) row.push(i === j ? F(1) : F(0));
      L.push(row);
    }
    var steps = [{
      title: "Initialize L = I and U = A",
      op: "Begin Doolittle LU without pivoting",
      elem: "I",
      L: cloneMat(L),
      U: cloneMat(U),
      highlightRows: []
    }];

    var failed = false;
    for (var k = 0; k < n - 1; k++) {
      if (fZero(U[k][k])) {
        failed = true;
        steps.push({
          title: "Zero Pivot Encountered at (" + (k + 1) + "," + (k + 1) + ")",
          op: "Pure $A = LU$ without row swaps does not exist (requires $PA = LU$).",
          elem: "Pivot = 0",
          L: cloneMat(L),
          U: cloneMat(U),
          highlightRows: [k],
          error: true
        });
        break;
      }
      for (var ii = k + 1; ii < n; ii++) {
        if (!fZero(U[ii][k])) {
          var mult = fDiv(U[ii][k], U[k][k]);
          L[ii][k] = mult;
          for (var jj = k; jj < n; jj++) {
            U[ii][jj] = fSub(U[ii][jj], fMul(mult, U[k][jj]));
          }
          var negM = fNeg(mult);
          var sStr = mult.n > 0 ? " - " + fTex(mult) : " + " + fTex(negM);
          steps.push({
            title: "Zero U(" + (ii + 1) + "," + (k + 1) + ") & store l_{" + (ii + 1) + (k + 1) + "} = " + fStr(mult),
            op: "$R_" + (ii + 1) + " \\leftarrow R_" + (ii + 1) + sStr + " R_" + (k + 1) + "\\quad\\Rightarrow\\quad l_{" + (ii + 1) + (k + 1) + "} = " + fTex(mult) + "$",
            elem: "$E_{" + (ii + 1) + (k + 1) + "}(" + fTex(negM) + ")^{-1} = E_{" + (ii + 1) + (k + 1) + "}(" + fTex(mult) + ")$",
            L: cloneMat(L),
            U: cloneMat(U),
            highlightRows: [ii]
          });
        }
      }
    }

    var y = null, x = null;
    if (!failed && b && b.length === n) {
      y = [];
      for (var fi = 0; fi < n; fi++) {
        var sum = b[fi];
        for (var fj = 0; fj < fi; fj++) sum = fSub(sum, fMul(L[fi][fj], y[fj]));
        y.push(sum);
      }
      var invertibleU = true;
      for (var d = 0; d < n; d++) if (fZero(U[d][d])) invertibleU = false;
      if (invertibleU) {
        x = new Array(n);
        for (var bi = n - 1; bi >= 0; bi--) {
          var s2 = y[bi];
          for (var bj = bi + 1; bj < n; bj++) s2 = fSub(s2, fMul(U[bi][bj], x[bj]));
          x[bi] = fDiv(s2, U[bi][bi]);
        }
      }
    }

    return { steps: steps, L: L, U: U, b: b, y: y, x: x, failed: failed };
  }

  function renderMatrixTable(M, augCols, highlightRows, pivot, label) {
    var cols = M[0].length;
    var splitAt = augCols > 0 ? cols - augCols : -1;
    var html = '<div class="mat-card">';
    if (label) html += '<div class="mat-label">' + label + '</div>';
    html += '<div class="mat-bracket"><table class="mat-table">';
    for (var i = 0; i < M.length; i++) {
      var hi = highlightRows && highlightRows.indexOf(i) !== -1;
      html += '<tr class="' + (hi ? "mat-row-hi" : "") + '">';
      for (var j = 0; j < cols; j++) {
        var isPiv = pivot && pivot[0] === i && pivot[1] === j;
        var sep = (splitAt !== -1 && j === splitAt) ? " mat-aug-sep" : "";
        html += '<td class="' + (isPiv ? "mat-pivot" : "") + sep + '">' + escHtml(fStr(M[i][j])) + '</td>';
      }
      html += '</tr>';
    }
    html += '</table></div></div>';
    return html;
  }

  function mountMatrixLab(container, initialPreset) {
    var PRESETS = {
      ps1_q1: {
        label: "PS1 · Q1 (α Parameter)",
        mode: "rref",
        paramName: "α",
        paramMin: -6, paramMax: 6, paramStep: 1, paramDefault: 4,
        build: function (alpha) {
          return {
            mat: [
              [F(1), F(2), F(-3), F(4)],
              [F(3), F(-1), F(5), F(2)],
              [F(4), F(1), F(alpha * alpha - 14), F(alpha + 2)]
            ],
            augCols: 1,
            note: alpha === 4
              ? "At $\\alpha = 4$: Row 3 becomes $[0\\ 0\\ 0 \\mid 0]$ $\\implies$ <strong>Infinitely many solutions</strong> $(x,y,z) = (\\tfrac{8}{7}-t,\\, 2t+\\tfrac{10}{7},\\, t)$!"
              : alpha === -4
              ? "At $\\alpha = -4$: Row 3 becomes $[0\\ 0\\ 0 \\mid -8]$ $\\implies$ <strong>No solution</strong> (inconsistent system)!"
              : "At $\\alpha = " + alpha + "$ ($\\alpha \\neq \\pm 4$): 3rd pivot $(\\alpha^2-16) = " + (alpha * alpha - 16) + " \\neq 0$ $\\implies$ <strong>Unique solution</strong>!"
          };
        }
      },
      ps1_q2: {
        label: "PS1 · Q2 (LU + Ax=b)",
        mode: "lu",
        build: function () {
          return {
            A: [[F(2), F(-1), F(3)], [F(4), F(2), F(1)], [F(-6), F(-1), F(2)]],
            b: [F(1), F(4), F(-5)],
            note: "Pure $A = LU$ factorization with forward solve $Ly = b$ and backward solve $Ux = y$ giving $x = (\\tfrac{3}{4},\\, \\tfrac{1}{2},\\, 0)^T$."
          };
        }
      },
      ps1_q3: {
        label: "PS1 · Q3 ([A|I] Inverse)",
        mode: "inv",
        build: function () {
          return {
            mat: [
              [F(2), F(2), F(3), F(1), F(0), F(0)],
              [F(1), F(-1), F(0), F(0), F(1), F(0)],
              [F(-1), F(2), F(1), F(0), F(0), F(1)]
            ],
            augCols: 3,
            note: "Because $\\det(A) = -1$, swapping $R_1 \\leftrightarrow R_2$ avoids fractions completely and yields an exact integer inverse $A^{-1}$!"
          };
        }
      },
      ps1_q4: {
        label: "PS1 · Q4 (k Invertibility)",
        mode: "inv",
        paramName: "k",
        paramMin: -2, paramMax: 16, paramStep: 1, paramDefault: 1,
        build: function (k) {
          return {
            mat: [
              [F(1), F(2), F(-1), F(1), F(0), F(0)],
              [F(2), F(k), F(1), F(0), F(1), F(0)],
              [F(-1), F(1), F(2), F(0), F(0), F(1)]
            ],
            augCols: 3,
            note: k === 13
              ? "At $k = 13$: $\\det(B) = k - 13 = 0$! Left block loses its 3rd pivot — <strong>$B$ is SINGULAR (not invertible)</strong>!"
              : "At $k = " + k + "$ ($k \\neq 13$): $\\det(B) = " + (k - 13) + " \\neq 0$ $\\implies$ <strong>$B$ is invertible</strong>. Exact $B^{-1}$ appears on the right block in the final step!"
          };
        }
      },
      notes_p12: {
        label: "Notes p.12 (3×3 LU)",
        mode: "lu",
        build: function () {
          return {
            A: [[F(1), F(2), F(3)], [F(2), F(5), F(7)], [F(3), F(5), F(3)]],
            b: [F(1), F(2), F(0)],
            note: "Lecture Notes p. 12 worked LU example: observe how each multiplier $l_{ij}$ enters $L$ directly while $U$ becomes upper triangular."
          };
        }
      },
      custom: {
        label: "Custom 3×3 Matrix",
        mode: "inv",
        isCustom: true
      }
    };

    var presetKey = PRESETS[initialPreset] ? initialPreset : "ps1_q2";
    var customVals = [
      ["2", "1", "1"],
      ["1", "3", "2"],
      ["1", "0", "0"]
    ];
    var customMode = "inv"; // "inv" or "lu"
    var paramVal = PRESETS[presetKey].paramDefault || 0;
    var stepIdx = 0;
    var playTimer = null;

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
    }
    activeCleanup = stopPlay;

    function render() {
      stopPlay();
      var p = PRESETS[presetKey];
      var mode = p.isCustom ? customMode : p.mode;
      var built, steps, luData = null, augCols = 0, note = "";

      if (p.isCustom) {
        var A = customVals.map(function (r) { return r.map(function (s) { return F(s); }); });
        if (mode === "lu") {
          luData = computeLUSteps(A, [F(1), F(2), F(3)]);
          steps = luData.steps;
          note = "Custom $3\\times 3$ exact-fraction Doolittle $A = LU$ factorization (enter integers or fractions like <code>3/2</code>).";
        } else {
          var aug = A.map(function (row, i) {
            return row.concat([F(i === 0 ? 1 : 0), F(i === 1 ? 1 : 0), F(i === 2 ? 1 : 0)]);
          });
          augCols = 3;
          steps = computeRREFSteps(aug, 3, "inv");
          note = "Custom $3\\times 3$ exact-fraction Gauss–Jordan inversion $[A \\mid I] \\to [I \\mid A^{-1}]$.";
        }
      } else {
        built = p.build(paramVal);
        note = built.note;
        if (mode === "lu") {
          luData = computeLUSteps(built.A, built.b);
          steps = luData.steps;
        } else {
          augCols = built.augCols;
          steps = computeRREFSteps(built.mat, augCols, mode);
        }
      }

      if (stepIdx >= steps.length) stepIdx = steps.length - 1;
      if (stepIdx < 0) stepIdx = 0;
      var cur = steps[stepIdx];

      var html = '<div class="viz-panel">';
      // Preset selector pills
      html += '<div class="viz-toolbar">';
      html += '<div class="viz-presets">';
      Object.keys(PRESETS).forEach(function (k) {
        html += '<button class="viz-pill' + (k === presetKey ? ' active' : '') + '" data-preset="' + k + '">' + PRESETS[k].label + '</button>';
      });
      html += '</div></div>';

      // Parameter slider if applicable
      if (p.paramName) {
        html += '<div class="viz-param-bar">';
        html += '<label class="viz-param-label">Parameter <strong>' + p.paramName + ' = <span id="mat-param-val">' + paramVal + '</span></strong></label>';
        html += '<input type="range" id="mat-param-slider" min="' + p.paramMin + '" max="' + p.paramMax + '" step="' + p.paramStep + '" value="' + paramVal + '">';
        if (presetKey === "ps1_q1") {
          html += '<div class="viz-quick-vals">';
          [-4, 0, 4].forEach(function (v) {
            html += '<button class="viz-mini-btn' + (paramVal === v ? ' active' : '') + '" data-pval="' + v + '">α = ' + v + '</button>';
          });
          html += '</div>';
        } else if (presetKey === "ps1_q4") {
          html += '<div class="viz-quick-vals">';
          [1, 5, 13].forEach(function (v) {
            html += '<button class="viz-mini-btn' + (paramVal === v ? ' active' : '') + '" data-pval="' + v + '">k = ' + v + '</button>';
          });
          html += '</div>';
        }
        html += '</div>';
      }

      // Custom matrix editor
      if (p.isCustom) {
        html += '<div class="viz-custom-bar">';
        html += '<div class="custom-grid">';
        for (var ci = 0; ci < 3; ci++) {
          for (var cj = 0; cj < 3; cj++) {
            html += '<input type="text" class="mat-input" data-r="' + ci + '" data-c="' + cj + '" value="' + escHtml(customVals[ci][cj]) + '">';
          }
        }
        html += '</div>';
        html += '<div class="custom-actions">';
        html += '<button class="viz-pill' + (customMode === "inv" ? ' active' : '') + '" data-cmode="inv">Gauss–Jordan Inverse</button>';
        html += '<button class="viz-pill' + (customMode === "lu" ? ' active' : '') + '" data-cmode="lu">LU Decomposition</button>';
        html += '<button class="btn-accent" id="mat-apply-custom">Compute Exact Steps</button>';
        html += '</div></div>';
      }

      // Diagnostic banner
      html += '<div class="viz-callout">' + note + '</div>';

      // Stepper controls
      html += '<div class="viz-step-bar">';
      html += '<div class="viz-step-controls">';
      html += '<button class="btn-ghost" id="mat-first" title="First step">⏮</button>';
      html += '<button class="btn-ghost" id="mat-prev">← Prev</button>';
      html += '<span class="step-counter">Step <strong>' + (stepIdx + 1) + '</strong> / ' + steps.length + '</span>';
      html += '<button class="btn-accent" id="mat-next">Next Step →</button>';
      html += '<button class="btn-ghost" id="mat-last" title="Final step">Final ⏭</button>';
      html += '</div>';
      html += '<div class="viz-op-badge"><span class="op-label">Operation:</span> ' + cur.op + ' <span class="elem-chip">' + cur.elem + '</span></div>';
      html += '</div>';

      // Matrix display stage
      html += '<div class="mat-stage">';
      if (mode === "lu") {
        html += renderMatrixTable(cur.L, 0, cur.highlightRows, null, "Unit Lower Triangular $L$");
        html += '<div class="mat-times">×</div>';
        html += renderMatrixTable(cur.U, 0, cur.highlightRows, null, "Upper Triangular $U$");
      } else {
        var lbl = mode === "inv" ? "Augmented $[A \\mid I] \\longrightarrow [I \\mid A^{-1}]$" : "Augmented System $[A \\mid B]$";
        html += renderMatrixTable(cur.matrix, augCols, cur.highlightRows, cur.pivot, lbl);
      }
      html += '</div>';

      // Final LU solve panel
      if (mode === "lu" && luData && !luData.failed && stepIdx === steps.length - 1 && luData.y) {
        html += '<div class="lu-solve-box">';
        html += '<div class="lu-solve-col"><div class="lu-solve-head">1. Forward Substitution ($Ly = b$)</div>';
        html += '<div class="lu-solve-eq">$b = (' + luData.b.map(fTex).join(",\\, ") + ')^T \\implies y = (' + luData.y.map(fTex).join(",\\, ") + ')^T$</div></div>';
        html += '<div class="lu-solve-col"><div class="lu-solve-head">2. Backward Substitution ($Ux = y$)</div>';
        if (luData.x) {
          html += '<div class="lu-solve-eq">$x = \\left(' + luData.x.map(fTex).join(",\\, ") + '\\right)^T$</div>';
        } else {
          html += '<div class="lu-solve-eq">$U$ has a zero diagonal entry (singular).</div>';
        }
        html += '</div></div>';
      }

      // Step timeline pills
      html += '<div class="viz-step-dots">';
      steps.forEach(function (st, idx) {
        html += '<button class="step-dot' + (idx === stepIdx ? ' active' : '') + '" data-sidx="' + idx + '" title="' + escHtml(st.title) + '">' + (idx + 1) + '</button>';
      });
      html += '</div>';
      html += '</div>';

      container.innerHTML = html;
      renderMathIn(container);

      // Bindings
      container.querySelectorAll("[data-preset]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          presetKey = btn.getAttribute("data-preset");
          paramVal = PRESETS[presetKey].paramDefault || 0;
          stepIdx = 0;
          render();
        });
      });

      var slider = container.querySelector("#mat-param-slider");
      if (slider) {
        slider.addEventListener("input", function () {
          paramVal = parseInt(slider.value, 10);
          stepIdx = 0;
          render();
        });
      }
      container.querySelectorAll("[data-pval]").forEach(function (b) {
        b.addEventListener("click", function () {
          paramVal = parseInt(b.getAttribute("data-pval"), 10);
          stepIdx = 0;
          render();
        });
      });
      container.querySelectorAll("[data-cmode]").forEach(function (b) {
        b.addEventListener("click", function () {
          customMode = b.getAttribute("data-cmode");
          stepIdx = 0;
          render();
        });
      });
      var applyBtn = container.querySelector("#mat-apply-custom");
      if (applyBtn) {
        applyBtn.addEventListener("click", function () {
          container.querySelectorAll(".mat-input").forEach(function (inp) {
            customVals[parseInt(inp.dataset.r, 10)][parseInt(inp.dataset.c, 10)] = inp.value;
          });
          stepIdx = 0;
          render();
        });
      }

      container.querySelector("#mat-first").addEventListener("click", function () { stepIdx = 0; render(); });
      container.querySelector("#mat-prev").addEventListener("click", function () { if (stepIdx > 0) { stepIdx--; render(); } });
      container.querySelector("#mat-next").addEventListener("click", function () { if (stepIdx < steps.length - 1) { stepIdx++; render(); } });
      container.querySelector("#mat-last").addEventListener("click", function () { stepIdx = steps.length - 1; render(); });
      container.querySelectorAll("[data-sidx]").forEach(function (d) {
        d.addEventListener("click", function () { stepIdx = parseInt(d.getAttribute("data-sidx"), 10); render(); });
      });
    }

    render();
  }

  // =========================================================================
  // 2. SEQUENCE ε-M & INFINITE SERIES PARTIAL-SUM PLOTTER
  // =========================================================================
  function mountSeqLab(container, initialPreset) {
    var PRESETS = {
      inv_n: {
        label: "1/n → 0",
        kind: "seq",
        formula: "$x_n = \\dfrac{1}{n} \\longrightarrow L = 0$",
        limit: 0,
        fn: function (n) { return 1 / n; },
        info: "Archimedean Property: choose $M > 1/\\varepsilon$, then $|1/n - 0| < \\varepsilon$ for all $n \\ge M$."
      },
      ps2_q3: {
        label: "PS2 · Q3(a) √(n²+5n)−n",
        kind: "seq",
        formula: "$x_n = \\sqrt{n^2+5n} - n = \\dfrac{5}{\\sqrt{1+5/n}+1} \\longrightarrow L = \\tfrac{5}{2}$",
        limit: 2.5,
        fn: function (n) { return Math.sqrt(n * n + 5 * n) - n; },
        info: "Multiply by the conjugate to remove $\\infty - \\infty$ indeterminacy; monotonically increasing to $L = 2.5$!"
      },
      euler_e: {
        label: "(1 + 1/n)ⁿ → e",
        kind: "seq",
        formula: "$x_n = \\left(1 + \\dfrac{1}{n}\\right)^n \\longrightarrow e \\approx 2.71828$",
        limit: Math.E,
        fn: function (n) { return Math.pow(1 + 1 / n, n); },
        info: "Monotone Convergence Theorem (Notes p. 17): strictly increasing and bounded above by $3$, hence converges to $e$."
      },
      inv_2n: {
        label: "Notes HW · 1/2ⁿ → 0",
        kind: "seq",
        formula: "$x_n = \\dfrac{1}{2^n} \\longrightarrow L = 0$",
        limit: 0,
        fn: function (n) { return Math.pow(2, -n); },
        info: "Exponentially fast convergence: since $2^n > n$, choosing $M > 1/\\varepsilon$ (or $M > \\log_2(1/\\varepsilon)$) traps every $x_n$ inside $(-\\varepsilon, \\varepsilon)$!"
      },
      osc_decay: {
        label: "cos(nπ)/(1+n²) → 0",
        kind: "seq",
        formula: "$x_n = \\dfrac{(-1)^n}{1+n^2} \\longrightarrow L = 0$",
        limit: 0,
        fn: function (n) { return (n % 2 === 0 ? 1 : -1) / (1 + n * n); },
        info: "Squeeze Theorem: $-\\frac{1}{1+n^2} \\le x_n \\le \\frac{1}{1+n^2}$ traps alternating oscillation inside $L \\pm \\varepsilon$."
      },
      p_series: {
        label: "p-Series Σ 1/nᵖ",
        kind: "pseries",
        formula: "$S_n = \\sum_{k=1}^{n} \\dfrac{1}{k^p}$",
        info: "Drag the $p$-slider across the critical boundary $p = 1$! Diverges logarithmically at $p = 1$ (Harmonic) and converges for every $p > 1$."
      },
      ps2_q8: {
        label: "PS2 · Q8(c) Σ 2ⁿn!/nⁿ",
        kind: "series",
        formula: "$S_n = \\sum_{k=1}^{n} \\dfrac{2^k k!}{k^k} \\quad (\\text{Ratio } \\rho = \\tfrac{2}{e} \\approx 0.7358 < 1)$",
        limit: 6.13556,
        term: function (k) {
          var prod = 1;
          for (var j = 1; j <= k; j++) prod *= (2 * j) / k;
          return prod;
        },
        info: "Ratio Test powerhouse (PS2-Q8(c)): $\\frac{a_{n+1}}{a_n} = \\frac{2}{(1+1/n)^n} \\to \\frac{2}{e} < 1 \\implies$ partial sums $S_n$ level off smoothly!"
      },
      alt_harm: {
        label: "Alt. Harmonic Σ (−1)ⁿ⁻¹/n",
        kind: "series",
        formula: "$S_n = \\sum_{k=1}^{n} \\dfrac{(-1)^{k-1}}{k} \\longrightarrow \\ln 2 \\approx 0.6931$",
        limit: Math.LN2,
        term: function (k) { return (k % 2 === 1 ? 1 : -1) / k; },
        info: "Conditionally convergent (Leibniz Test): odd partial sums decrease and even partial sums increase, pinching $\\ln 2$ from both sides!"
      }
    };

    var key = PRESETS[initialPreset] ? initialPreset : "inv_n";
    var eps = 0.12;
    var maxN = 40;
    var pVal = 1.5;

    function computeData() {
      var pr = PRESETS[key];
      var pts = [];
      var lim = pr.limit;
      if (pr.kind === "seq") {
        for (var n = 1; n <= maxN; n++) pts.push({ n: n, y: pr.fn(n) });
      } else if (pr.kind === "series") {
        var s = 0;
        for (var k = 1; k <= maxN; k++) { s += pr.term(k); pts.push({ n: k, y: s }); }
      } else if (pr.kind === "pseries") {
        var sp = 0;
        for (var m = 1; m <= maxN; m++) { sp += Math.pow(m, -pVal); pts.push({ n: m, y: sp }); }
        if (pVal > 1.02) {
          // Approximate zeta(p) accurately with tail integral
          var z = 0;
          for (var r = 1; r <= 400; r++) z += Math.pow(r, -pVal);
          z += Math.pow(400.5, 1 - pVal) / (pVal - 1);
          lim = z;
        } else {
          lim = null; // diverges
        }
      }
      // Compute empirical M(eps) for plotted range
      var M = null;
      if (lim !== null && lim !== undefined) {
        M = maxN + 1;
        for (var i = pts.length - 1; i >= 0; i--) {
          if (Math.abs(pts[i].y - lim) < eps) M = pts[i].n;
          else break;
        }
        if (M > maxN) M = null;
      }
      return { pts: pts, limit: lim, M: M };
    }

    function drawPlot() {
      var canvas = container.querySelector("#seq-canvas");
      if (!canvas) return;
      var wrap = canvas.parentElement;
      var W = Math.max(320, wrap.clientWidth || 720);
      var H = 350;
      var ctx = setupHiDPICanvas(canvas, W, H);
      var col = getThemeColors();
      var data = computeData();
      var pts = data.pts;
      var lim = data.limit;
      var M = data.M;

      ctx.fillStyle = col.bg;
      ctx.fillRect(0, 0, W, H);

      var padL = 56, padR = 24, padT = 26, padB = 38;
      var pw = W - padL - padR;
      var ph = H - padT - padB;

      // Y bounds
      var yMin = Infinity, yMax = -Infinity;
      pts.forEach(function (pt) {
        if (pt.y < yMin) yMin = pt.y;
        if (pt.y > yMax) yMax = pt.y;
      });
      if (lim !== null && lim !== undefined) {
        yMin = Math.min(yMin, lim - eps * 1.4);
        yMax = Math.max(yMax, lim + eps * 1.4);
      }
      if (Math.abs(yMax - yMin) < 0.2) { yMin -= 0.5; yMax += 0.5; }
      var yPad = (yMax - yMin) * 0.12;
      yMin -= yPad; yMax += yPad;

      function sx(n) { return padL + ((n - 1) / Math.max(1, maxN - 1)) * pw; }
      function sy(y) { return padT + (1 - (y - yMin) / (yMax - yMin)) * ph; }

      // Grid lines
      ctx.strokeStyle = col.grid;
      ctx.lineWidth = 1;
      for (var gy = 0; gy <= 5; gy++) {
        var yv = yMin + (gy / 5) * (yMax - yMin);
        var py = sy(yv);
        ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(W - padR, py); ctx.stroke();
        ctx.fillStyle = col.muted;
        ctx.font = "11px 'JetBrains Mono', monospace";
        ctx.textAlign = "right";
        ctx.fillText(yv.toFixed(2), padL - 8, py + 4);
      }
      var xStep = maxN <= 25 ? 5 : 10;
      for (var gx = 1; gx <= maxN; gx++) {
        if (gx === 1 || gx % xStep === 0 || gx === maxN) {
          var px = sx(gx);
          ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, H - padB); ctx.stroke();
          ctx.fillStyle = col.muted;
          ctx.textAlign = "center";
          ctx.fillText("n=" + gx, px, H - padB + 18);
        }
      }

      // Shaded ε-band around L
      if (lim !== null && lim !== undefined) {
        var yTop = sy(lim + eps);
        var yBot = sy(lim - eps);
        ctx.fillStyle = col.isLight ? "rgba(2, 105, 164, 0.12)" : "rgba(56, 189, 248, 0.14)";
        ctx.fillRect(padL, yTop, pw, yBot - yTop);

        ctx.save();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = col.cyan;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(padL, yTop); ctx.lineTo(W - padR, yTop); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(padL, yBot); ctx.lineTo(W - padR, yBot); ctx.stroke();
        ctx.restore();

        // Limit line L
        var yL = sy(lim);
        ctx.strokeStyle = col.gold;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(padL, yL); ctx.lineTo(W - padR, yL); ctx.stroke();
        ctx.fillStyle = col.gold;
        ctx.textAlign = "left";
        ctx.font = "bold 11px 'JetBrains Mono', monospace";
        ctx.fillText("L = " + lim.toFixed(3) + " (±ε)", padL + 8, Math.max(padT + 14, yL - 6));

        // Vertical M(ε) cutoff line
        if (M !== null) {
          var xM = sx(M);
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.strokeStyle = col.green;
          ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(xM, padT); ctx.lineTo(xM, H - padB); ctx.stroke();
          ctx.restore();
          ctx.fillStyle = col.green;
          ctx.textAlign = "left";
          ctx.fillText("M(ε) = " + M, Math.min(xM + 6, W - padR - 75), padT + 15);
        }
      }

      // Connect partial sums smoothly if series
      if (PRESETS[key].kind !== "seq") {
        ctx.strokeStyle = col.isLight ? "rgba(2, 105, 164, 0.35)" : "rgba(56, 189, 248, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        pts.forEach(function (pt, idx) {
          if (idx === 0) ctx.moveTo(sx(pt.n), sy(pt.y));
          else ctx.lineTo(sx(pt.n), sy(pt.y));
        });
        ctx.stroke();
      }

      // Plot points
      pts.forEach(function (pt) {
        var inside = (lim !== null && lim !== undefined) && Math.abs(pt.y - lim) < eps;
        ctx.beginPath();
        ctx.arc(sx(pt.n), sy(pt.y), 4, 0, Math.PI * 2);
        ctx.fillStyle = (lim === null) ? col.red : (inside ? col.green : col.gold);
        ctx.fill();
      });

      // Readout strip
      var readout = container.querySelector("#seq-readout");
      if (readout) {
        var lastPt = pts[pts.length - 1];
        if (lim === null) {
          readout.innerHTML = '<span class="badge-danger">DIVERGES (p = ' + pVal.toFixed(2) + ' ≤ 1)</span> &nbsp; $S_{' + maxN + '} = ' + lastPt.y.toFixed(4) + '$ grows unboundedly!';
        } else {
          var mTxt = M !== null
            ? '<span class="badge-ok">M(ε) = ' + M + '</span> (for all $n \\ge ' + M + '$, $|x_n - L| < ' + eps.toFixed(2) + '$)'
            : '<span class="badge-warn">M(ε) &gt; ' + maxN + '</span> (increase $N$ or widen $\\varepsilon$ to see the cutoff)';
          readout.innerHTML = mTxt + ' &nbsp;·&nbsp; Last value: <code>' + lastPt.y.toFixed(5) + '</code>';
        }
        renderMathIn(readout);
      }
    }

    function render() {
      var pr = PRESETS[key];
      var html = '<div class="viz-panel">';
      html += '<div class="viz-toolbar"><div class="viz-presets">';
      Object.keys(PRESETS).forEach(function (k) {
        html += '<button class="viz-pill' + (k === key ? ' active' : '') + '" data-spreset="' + k + '">' + PRESETS[k].label + '</button>';
      });
      html += '</div></div>';

      html += '<div class="viz-callout"><strong>' + pr.formula + '</strong><br>' + pr.info + '</div>';

      html += '<div class="viz-sliders-row">';
      html += '<label class="viz-slider-item"><span>Tolerance $\\varepsilon$ = <strong id="seq-eps-val">' + eps.toFixed(2) + '</strong></span><input type="range" id="seq-eps" min="0.02" max="0.50" step="0.01" value="' + eps + '"></label>';
      html += '<label class="viz-slider-item"><span>Terms $N$ = <strong id="seq-n-val">' + maxN + '</strong></span><input type="range" id="seq-n" min="15" max="80" step="5" value="' + maxN + '"></label>';
      if (pr.kind === "pseries") {
        html += '<label class="viz-slider-item"><span>Exponent $p$ = <strong id="seq-p-val">' + pVal.toFixed(2) + '</strong></span><input type="range" id="seq-p" min="0.50" max="3.00" step="0.05" value="' + pVal + '"></label>';
      }
      html += '</div>';

      html += '<div class="viz-canvas-wrap"><canvas id="seq-canvas"></canvas></div>';
      html += '<div class="viz-readout" id="seq-readout"></div>';
      html += '</div>';

      container.innerHTML = html;
      renderMathIn(container);
      drawPlot();

      container.querySelectorAll("[data-spreset]").forEach(function (b) {
        b.addEventListener("click", function () { key = b.getAttribute("data-spreset"); render(); });
      });
      container.querySelector("#seq-eps").addEventListener("input", function (e) {
        eps = parseFloat(e.target.value);
        container.querySelector("#seq-eps-val").textContent = eps.toFixed(2);
        drawPlot();
      });
      container.querySelector("#seq-n").addEventListener("input", function (e) {
        maxN = parseInt(e.target.value, 10);
        container.querySelector("#seq-n-val").textContent = maxN;
        drawPlot();
      });
      var pSl = container.querySelector("#seq-p");
      if (pSl) {
        pSl.addEventListener("input", function (e) {
          pVal = parseFloat(e.target.value);
          container.querySelector("#seq-p-val").textContent = pVal.toFixed(2);
          drawPlot();
        });
      }

      var onResize = function () { drawPlot(); };
      window.addEventListener("resize", onResize);
      activeCleanup = function () { window.removeEventListener("resize", onResize); };
    }

    render();
  }

  // =========================================================================
  // 3. ε-δ CONTINUITY & PATHOLOGICAL FUNCTION EXPLORER
  // =========================================================================
  function mountContLab(container, initialPreset) {
    var PRESETS = {
      ps2_q19: {
        label: "PS2 · Q19/22  xⁿ sin(1/x)",
        hasN: true, nMin: 0, nMax: 3, nDefault: 2, nLabel: "Exponent n",
        c: 0, xRange: 1.0,
        fn: function (x, n) { return Math.abs(x) < 1e-12 ? 0 : Math.pow(x, n) * Math.sin(1 / x); },
        envelope: function (x, n) { return Math.pow(Math.abs(x), n); },
        describe: function (n) {
          if (n === 0) return { badge: "DISCONTINUOUS at 0", cls: "badge-danger", text: "$\\sin(1/x)$ oscillates infinitely between $-1$ and $+1$ inside EVERY $\\delta$-corridor around $0$ — no $\\varepsilon$-tube of height $< 1$ can contain it!" };
          if (n === 1) return { badge: "CONTINUOUS, NOT DIFF. at 0", cls: "badge-warn", text: "$|x\\sin(1/x)| \\le |x|$ squeezes $f(x)\\to 0$ (continuous with $\\delta = \\varepsilon$), yet difference quotient $\\sin(1/h)$ oscillates endlessly!" };
          if (n === 2) return { badge: "DIFF. at 0, f' DISCONTINUOUS", cls: "badge-info", text: "$f'(0) = \\lim h\\sin(1/h) = 0$ exists! Yet $f'(x) = 2x\\sin(1/x) - \\cos(1/x)$ has NO limit as $x\\to 0$ (PS2-Q22)!" };
          return { badge: "C¹ SMOOTH (Continuous f')", cls: "badge-ok", text: "For $n = 3$: $f'(0) = 0$ AND $f'(x) = 3x^2\\sin(1/x) - x\\cos(1/x) \\to 0 = f'(0)$ — continuously differentiable!" };
        }
      },
      ps2_q14: {
        label: "PS2 · Q14  (x²ⁿ−1)/(x²ⁿ+1)",
        hasN: true, nMin: 1, nMax: 40, nDefault: 8, nLabel: "Index n",
        c: 1, xRange: 2.2,
        fn: function (x, n) {
          var p = Math.pow(Math.abs(x), 2 * n);
          if (!isFinite(p)) return 1;
          return (p - 1) / (p + 1);
        },
        describe: function (n) {
          return { badge: "Pointwise Limit Jumps at x = ±1", cls: "badge-warn", text: "Each finite $f_n(x)$ is continuous, yet as $n\\to\\infty$ it sharpens into $-1$ ($|x|<1$), $0$ ($|x|=1$), $+1$ ($|x|>1$) — discontinuous at $x = \\pm 1$! (Currently $n = " + n + "$)." };
        }
      },
      ps2_q15: {
        label: "PS2 · Q15  x ⌊1/x⌋",
        c: 0, xRange: 1.2,
        fn: function (x) { return Math.abs(x) < 1e-4 ? 1 : x * Math.floor(1 / x); },
        discontCheck: function (x1, x2, y1, y2) { return Math.abs(y2 - y1) > 0.12; },
        describe: function () {
          return { badge: "Continuous at x = 0, Jumps at 1/k", cls: "badge-info", text: "Since $1 - |x| < x\\lfloor 1/x\\rfloor \\le 1$, Squeeze forces $\\lim_{x\\to 0} f(x) = 1 = f(0)$ (continuous at $0$!), while jump discontinuities pile up at $x = \\pm 1/k$." };
        }
      },
      ps2_q16: {
        label: "PS2 · Q16  ⌊x⌋ + √(x−⌊x⌋)",
        c: 1, xRange: 2.5,
        fn: function (x) { var fl = Math.floor(x); return fl + Math.sqrt(Math.max(0, x - fl)); },
        describe: function () {
          return { badge: "CONTINUOUS Everywhere on ℝ!", cls: "badge-ok", text: "At every integer $k$: LHL $= (k-1) + \\sqrt{1} = k$ matches RHL $= k + \\sqrt{0} = k = f(k)$ — the square-root arches glue the floor jumps seamlessly!" };
        }
      },
      ps2_q20: {
        label: "PS2 · Q20  max{x, x²}",
        c: 1, xRange: 2.0,
        fn: function (x) { return Math.max(x, x * x); },
        describe: function () {
          return { badge: "Corners at x = 0 and x = 1", cls: "badge-warn", text: "Continuous everywhere on $\\mathbb{R}$, differentiable everywhere EXCEPT $x=0$ ($\\text{LHD}=0 \\neq 1=\\text{RHD}$) and $x=1$ ($\\text{LHD}=1 \\neq 2=\\text{RHD}$)." };
        }
      },
      ps2_q21: {
        label: "PS2 · Q21  x |x|",
        c: 0, xRange: 1.8,
        fn: function (x) { return x * Math.abs(x); },
        describe: function () {
          return { badge: "C¹ Differentiable at x = 0!", cls: "badge-ok", text: "Unlike $|x|$, multiplying by $x$ flattens both slopes at $0$: $f'(x) = 2|x|$ is continuous everywhere with $f'(0) = 0$ (though $f''(0)$ does not exist!)." };
        }
      }
    };

    var key = PRESETS[initialPreset] ? initialPreset : "ps2_q19";
    var nVal = PRESETS[key].nDefault !== undefined ? PRESETS[key].nDefault : 2;
    var zoom = 1.0;
    var epsVal = 0.25;
    var deltaVal = 0.25;

    function drawPlot() {
      var canvas = container.querySelector("#cont-canvas");
      if (!canvas) return;
      var wrap = canvas.parentElement;
      var W = Math.max(320, wrap.clientWidth || 720);
      var H = 360;
      var ctx = setupHiDPICanvas(canvas, W, H);
      var col = getThemeColors();
      var pr = PRESETS[key];

      ctx.fillStyle = col.bg;
      ctx.fillRect(0, 0, W, H);

      var padL = 52, padR = 24, padT = 22, padB = 34;
      var pw = W - padL - padR;
      var ph = H - padT - padB;

      var halfX = pr.xRange / zoom;
      var xMin = pr.c - halfX;
      var xMax = pr.c + halfX;
      var fc = pr.fn(pr.c, nVal);
      var ySpan = (key === "ps2_q16" || key === "ps2_q20" || key === "ps2_q21") ? Math.max(1.8, halfX * 1.3) : 1.35;
      var yCenter = (key === "ps2_q15") ? 0.6 : (key === "ps2_q16" ? 1.0 : (key === "ps2_q20" ? 0.8 : 0));
      var yMin = yCenter - ySpan;
      var yMax = yCenter + ySpan;

      function sx(x) { return padL + ((x - xMin) / (xMax - xMin)) * pw; }
      function sy(y) { return padT + (1 - (y - yMin) / (yMax - yMin)) * ph; }

      // Grid
      ctx.strokeStyle = col.grid;
      ctx.lineWidth = 1;
      for (var i = 0; i <= 6; i++) {
        var xv = xMin + (i / 6) * (xMax - xMin);
        var px = sx(xv);
        ctx.beginPath(); ctx.moveTo(px, padT); ctx.lineTo(px, H - padB); ctx.stroke();
        ctx.fillStyle = col.muted;
        ctx.font = "11px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(xv.toFixed(2), px, H - padB + 16);
      }
      for (var j = 0; j <= 4; j++) {
        var yv = yMin + (j / 4) * (yMax - yMin);
        var py = sy(yv);
        ctx.beginPath(); ctx.moveTo(padL, py); ctx.lineTo(W - padR, py); ctx.stroke();
        ctx.fillStyle = col.muted;
        ctx.textAlign = "right";
        ctx.fillText(yv.toFixed(2), padL - 8, py + 4);
      }

      // Axes
      ctx.strokeStyle = col.axis;
      ctx.lineWidth = 1.2;
      if (yMin < 0 && yMax > 0) {
        ctx.beginPath(); ctx.moveTo(padL, sy(0)); ctx.lineTo(W - padR, sy(0)); ctx.stroke();
      }
      if (xMin < 0 && xMax > 0) {
        ctx.beginPath(); ctx.moveTo(sx(0), padT); ctx.lineTo(sx(0), H - padB); ctx.stroke();
      }

      // ε-δ box at probe point c
      var xDL = sx(pr.c - deltaVal), xDR = sx(pr.c + deltaVal);
      var yET = sy(fc + epsVal), yEB = sy(fc - epsVal);

      // Check if all sampled x in (c-delta, c+delta) stay inside (fc-eps, fc+eps)
      var fitsInside = true;
      for (var s = 0; s <= 240; s++) {
        var tx = (pr.c - deltaVal) + (s / 240) * (2 * deltaVal);
        if (Math.abs(pr.fn(tx, nVal) - fc) >= epsVal) { fitsInside = false; break; }
      }

      ctx.fillStyle = fitsInside
        ? (col.isLight ? "rgba(4, 120, 87, 0.13)" : "rgba(52, 211, 153, 0.14)")
        : (col.isLight ? "rgba(220, 38, 38, 0.11)" : "rgba(248, 113, 113, 0.13)");
      ctx.fillRect(Math.max(padL, xDL), Math.max(padT, yET), Math.min(W - padR, xDR) - Math.max(padL, xDL), Math.min(H - padB, yEB) - Math.max(padT, yET));

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = fitsInside ? col.green : col.red;
      ctx.lineWidth = 1.3;
      ctx.strokeRect(xDL, yET, xDR - xDL, yEB - yET);
      ctx.restore();

      // Envelope ±|x|^n for ps2_q19
      if (pr.envelope && nVal >= 1) {
        ctx.save();
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = col.gold;
        ctx.lineWidth = 1.2;
        [-1, 1].forEach(function (sgn) {
          ctx.beginPath();
          for (var k = 0; k <= 300; k++) {
            var x = xMin + (k / 300) * (xMax - xMin);
            var y = sgn * pr.envelope(x, nVal);
            if (k === 0) ctx.moveTo(sx(x), sy(y)); else ctx.lineTo(sx(x), sy(y));
          }
          ctx.stroke();
        });
        ctx.restore();
      }

      // Main function curve (high sample density for sin(1/x))
      var Nsamples = 1400;
      ctx.save();
      ctx.beginPath();
      ctx.rect(padL, padT, pw, ph);
      ctx.clip();
      ctx.strokeStyle = col.cyan;
      ctx.lineWidth = 2;
      ctx.beginPath();
      var started = false, prevX = 0, prevY = 0;
      for (var k2 = 0; k2 <= Nsamples; k2++) {
        var x2 = xMin + (k2 / Nsamples) * (xMax - xMin);
        var y2 = pr.fn(x2, nVal);
        if (!isFinite(y2)) { started = false; continue; }
        if (started && pr.discontCheck && pr.discontCheck(prevX, x2, prevY, y2)) {
          ctx.stroke();
          ctx.beginPath();
          started = false;
        }
        var cx2 = sx(x2), cy2 = sy(y2);
        if (!started) { ctx.moveTo(cx2, cy2); started = true; }
        else ctx.lineTo(cx2, cy2);
        prevX = x2; prevY = y2;
      }
      ctx.stroke();
      ctx.restore();

      // Probe point (c, f(c))
      ctx.beginPath();
      ctx.arc(sx(pr.c), sy(fc), 5.5, 0, Math.PI * 2);
      ctx.fillStyle = col.gold;
      ctx.fill();
      ctx.strokeStyle = col.bg;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      var statusEl = container.querySelector("#cont-eps-status");
      if (statusEl) {
        statusEl.innerHTML = fitsInside
          ? '<span class="badge-ok">✓ Box Condition Holds!</span> For $|x - ' + pr.c + '| < ' + deltaVal.toFixed(2) + '$, $|f(x) - f(' + pr.c + ')| < ' + epsVal.toFixed(2) + '$.'
          : '<span class="badge-danger">✗ Curve Escapes ε-Tube!</span> Try shrinking $\\delta$ — if NO $\\delta > 0$ traps the curve, $f$ is discontinuous at $c = ' + pr.c + '$!';
        renderMathIn(statusEl);
      }
    }

    function render() {
      var pr = PRESETS[key];
      var desc = pr.describe(nVal);
      var html = '<div class="viz-panel">';
      html += '<div class="viz-toolbar"><div class="viz-presets">';
      Object.keys(PRESETS).forEach(function (k) {
        html += '<button class="viz-pill' + (k === key ? ' active' : '') + '" data-cpreset="' + k + '">' + PRESETS[k].label + '</button>';
      });
      html += '</div></div>';

      html += '<div class="viz-callout"><span class="' + desc.cls + '">' + desc.badge + '</span> &nbsp; ' + desc.text + '</div>';

      html += '<div class="viz-sliders-row">';
      if (pr.hasN) {
        html += '<label class="viz-slider-item"><span>' + pr.nLabel + ' = <strong id="cont-n-val">' + nVal + '</strong></span><input type="range" id="cont-n" min="' + pr.nMin + '" max="' + pr.nMax + '" step="1" value="' + nVal + '"></label>';
      }
      html += '<label class="viz-slider-item"><span>Zoom = <strong id="cont-z-val">' + zoom.toFixed(1) + '×</strong></span><input type="range" id="cont-zoom" min="0.5" max="8.0" step="0.5" value="' + zoom + '"></label>';
      html += '<label class="viz-slider-item"><span>$\\varepsilon$ height = <strong id="cont-e-val">' + epsVal.toFixed(2) + '</strong></span><input type="range" id="cont-eps" min="0.05" max="0.80" step="0.05" value="' + epsVal + '"></label>';
      html += '<label class="viz-slider-item"><span>$\\delta$ width = <strong id="cont-d-val">' + deltaVal.toFixed(2) + '</strong></span><input type="range" id="cont-delta" min="0.02" max="0.80" step="0.02" value="' + deltaVal + '"></label>';
      html += '</div>';

      html += '<div class="viz-canvas-wrap"><canvas id="cont-canvas"></canvas></div>';
      html += '<div class="viz-readout" id="cont-eps-status"></div>';
      html += '</div>';

      container.innerHTML = html;
      renderMathIn(container);
      drawPlot();

      container.querySelectorAll("[data-cpreset]").forEach(function (b) {
        b.addEventListener("click", function () {
          key = b.getAttribute("data-cpreset");
          nVal = PRESETS[key].nDefault !== undefined ? PRESETS[key].nDefault : 2;
          zoom = 1.0;
          render();
        });
      });
      var nSl = container.querySelector("#cont-n");
      if (nSl) {
        nSl.addEventListener("input", function () {
          nVal = parseInt(nSl.value, 10);
          render();
        });
      }
      container.querySelector("#cont-zoom").addEventListener("input", function (e) {
        zoom = parseFloat(e.target.value);
        container.querySelector("#cont-z-val").textContent = zoom.toFixed(1) + "×";
        drawPlot();
      });
      container.querySelector("#cont-eps").addEventListener("input", function (e) {
        epsVal = parseFloat(e.target.value);
        container.querySelector("#cont-e-val").textContent = epsVal.toFixed(2);
        drawPlot();
      });
      container.querySelector("#cont-delta").addEventListener("input", function (e) {
        deltaVal = parseFloat(e.target.value);
        container.querySelector("#cont-d-val").textContent = deltaVal.toFixed(2);
        drawPlot();
      });

      var onResize = function () { drawPlot(); };
      window.addEventListener("resize", onResize);
      activeCleanup = function () { window.removeEventListener("resize", onResize); };
    }

    render();
  }

  // =========================================================================
  // 4. INTERACTIVE 3D GRAM–SCHMIDT & ℝ³ SUBSPACE VIEWER
  // =========================================================================
  function mountGramLab(container, initialPreset) {
    var mode = (initialPreset === "subspaces") ? "subspaces" : "gs";
    var gsStep = 4; // 0..4
    var subScene = "ps1_q15"; // ps1_q6a, ps1_q6b, ps1_q6e, ps1_q15
    var yaw = 0.62;
    var pitch = 0.42;

    // Exact vectors for Notes p. 38 Gram-Schmidt: u1=(1,1,0), u2=(1,0,1), u3=(0,1,1)
    var U = [[1, 1, 0], [1, 0, 1], [0, 1, 1]];
    var V1 = [1, 1, 0];
    var P21 = [0.5, 0.5, 0]; // proj_{v1}(u2) = (1/2)v1
    var V2 = [0.5, -0.5, 1];
    var P3 = [0.5, 0.5, 0].map(function (c, i) { return c + (1 / 3) * V2[i]; }); // (2/3, 1/3, 1/3)
    var V3 = [-2 / 3, 2 / 3, 2 / 3];
    function norm(v) { return Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); }
    function unit(v) { var l = norm(v); return [v[0] / l, v[1] / l, v[2] / l]; }
    var E1 = unit(V1), E2 = unit(V2), E3 = unit(V3);

    function project3D(p, W, H, scale) {
      // Rotate around Z (yaw), then tilt (pitch), mapping math (x,y,z) with z UP
      var cy = Math.cos(yaw), sy = Math.sin(yaw);
      var cp = Math.cos(pitch), sp = Math.sin(pitch);
      var x1 = p[0] * cy - p[1] * sy;
      var y1 = p[0] * sy + p[1] * cy;
      var z1 = p[2];
      var y2 = y1 * cp - z1 * sp;
      var z2 = y1 * sp + z1 * cp;
      var persp = 4.6 / (4.6 + y2 * 0.45);
      return {
        x: W * 0.5 + x1 * scale * persp,
        y: H * 0.54 - z2 * scale * persp,
        depth: y2
      };
    }

    function drawArrow(ctx, p0, p1, color, label, dashed, W, H, scale) {
      var a = project3D(p0, W, H, scale);
      var b = project3D(p1, W, H, scale);
      ctx.save();
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = dashed ? 1.8 : 2.6;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.setLineDash([]);
      var ang = Math.atan2(b.y - a.y, b.x - a.x);
      var head = 9;
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - head * Math.cos(ang - 0.42), b.y - head * Math.sin(ang - 0.42));
      ctx.lineTo(b.x - head * Math.cos(ang + 0.42), b.y - head * Math.sin(ang + 0.42));
      ctx.closePath();
      ctx.fill();
      if (label) {
        ctx.font = "bold 12px 'JetBrains Mono', monospace";
        ctx.fillText(label, b.x + 8, b.y - 4);
      }
      ctx.restore();
    }

    function drawPlane(ctx, b1, b2, offset, fillColor, strokeColor, W, H, scale) {
      var corners = [
        [-1.3, -1.3], [1.3, -1.3], [1.3, 1.3], [-1.3, 1.3]
      ].map(function (c) {
        return project3D([
          offset[0] + c[0] * b1[0] + c[1] * b2[0],
          offset[1] + c[0] * b1[1] + c[1] * b2[1],
          offset[2] + c[0] * b1[2] + c[1] * b2[2]
        ], W, H, scale);
      });
      ctx.save();
      ctx.fillStyle = fillColor;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      corners.forEach(function (pt, i) { if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); });
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function draw3D() {
      var canvas = container.querySelector("#gram-canvas");
      if (!canvas) return;
      var wrap = canvas.parentElement;
      var W = Math.max(320, wrap.clientWidth || 720);
      var H = 380;
      var ctx = setupHiDPICanvas(canvas, W, H);
      var col = getThemeColors();
      var scale = Math.min(W, H) * 0.27;

      ctx.fillStyle = col.bg;
      ctx.fillRect(0, 0, W, H);

      // Floor grid z = 0
      ctx.strokeStyle = col.grid;
      ctx.lineWidth = 1;
      for (var g = -2; g <= 2; g += 0.5) {
        var a1 = project3D([g, -2, 0], W, H, scale), b1 = project3D([g, 2, 0], W, H, scale);
        ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(b1.x, b1.y); ctx.stroke();
        var a2 = project3D([-2, g, 0], W, H, scale), b2 = project3D([2, g, 0], W, H, scale);
        ctx.beginPath(); ctx.moveTo(a2.x, a2.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
      }

      // Coordinate axes
      var O = [0, 0, 0];
      drawArrow(ctx, [-1.5, 0, 0], [1.7, 0, 0], col.axis, "x", false, W, H, scale);
      drawArrow(ctx, [0, -1.5, 0], [0, 1.7, 0], col.axis, "y", false, W, H, scale);
      drawArrow(ctx, [0, 0, -1.2], [0, 0, 1.7], col.axis, "z", false, W, H, scale);

      if (mode === "gs") {
        // Always show faint original vectors u1, u2, u3
        var origCol = col.isLight ? "rgba(82, 105, 137, 0.55)" : "rgba(148, 197, 255, 0.45)";
        drawArrow(ctx, O, U[0], gsStep === 0 ? col.cyan : origCol, "u₁", gsStep > 0, W, H, scale);
        drawArrow(ctx, O, U[1], gsStep === 0 ? col.gold : origCol, "u₂", gsStep > 0, W, H, scale);
        drawArrow(ctx, O, U[2], gsStep === 0 ? col.pink : origCol, "u₃", gsStep > 0, W, H, scale);

        if (gsStep >= 1 && gsStep <= 3) {
          drawArrow(ctx, O, V1, col.cyan, "v₁=(1,1,0)", false, W, H, scale);
        }
        if (gsStep >= 2 && gsStep <= 3) {
          drawArrow(ctx, O, P21, col.gold, "proj", true, W, H, scale);
          drawArrow(ctx, P21, U[1], col.green, "", true, W, H, scale);
          drawArrow(ctx, O, V2, col.green, "v₂=(½,-½,1)", false, W, H, scale);
        }
        if (gsStep === 3) {
          drawArrow(ctx, O, P3, col.gold, "proj₁₂", true, W, H, scale);
          drawArrow(ctx, P3, U[2], col.pink, "", true, W, H, scale);
          drawArrow(ctx, O, V3, col.pink, "v₃=(-⅔,⅔,⅔)", false, W, H, scale);
        }
        if (gsStep === 4) {
          // Orthonormal unit triad e1, e2, e3
          drawArrow(ctx, O, E1, col.cyan, "e₁ (‖e₁‖=1)", false, W, H, scale);
          drawArrow(ctx, O, E2, col.green, "e₂ (‖e₂‖=1)", false, W, H, scale);
          drawArrow(ctx, O, E3, col.pink, "e₃ (‖e₃‖=1)", false, W, H, scale);
        }
      } else {
        // Subspaces 3D scenes
        var op = project3D(O, W, H, scale);
        if (subScene === "ps1_q6a") {
          // Plane 2x - y + 3z = 0, spanned by (1,2,0) and (0,3,1)
          drawPlane(ctx, [0.8, 1.6, 0], [0, 1.2, 0.4], O,
            col.isLight ? "rgba(2,105,164,0.22)" : "rgba(56,189,248,0.20)", col.cyan, W, H, scale);
          ctx.beginPath(); ctx.arc(op.x, op.y, 5, 0, Math.PI * 2); ctx.fillStyle = col.green; ctx.fill();
        } else if (subScene === "ps1_q6b") {
          // Affine plane x + y = 1: offset (0.5, 0.5, 0), spanned by (1,-1,0) and (0,0,1)
          drawPlane(ctx, [0.9, -0.9, 0], [0, 0, 1.0], [0.5, 0.5, 0],
            col.isLight ? "rgba(220,38,38,0.18)" : "rgba(248,113,113,0.22)", col.red, W, H, scale);
          ctx.beginPath(); ctx.arc(op.x, op.y, 6, 0, Math.PI * 2); ctx.fillStyle = col.red; ctx.fill();
          ctx.fillStyle = col.red; ctx.font = "bold 11px 'JetBrains Mono', monospace";
          ctx.fillText("0 ∉ W₂!", op.x + 10, op.y + 4);
        } else if (subScene === "ps1_q6e") {
          // Line x = y = z
          drawArrow(ctx, [-1.2, -1.2, -1.2], [1.2, 1.2, 1.2], col.green, "W₅ = span{(1,1,1)}", false, W, H, scale);
          ctx.beginPath(); ctx.arc(op.x, op.y, 5, 0, Math.PI * 2); ctx.fillStyle = col.green; ctx.fill();
        } else {
          // PS1-Q15: W1: x-y+z=0 (span (1,1,0),(0,1,1)) & W2: x-y-z=0 (span (1,1,0),(0,1,-1))
          drawPlane(ctx, [0.9, 0.9, 0], [0, 0.9, 0.9], O,
            col.isLight ? "rgba(2,105,164,0.20)" : "rgba(56,189,248,0.18)", col.cyan, W, H, scale);
          drawPlane(ctx, [0.9, 0.9, 0], [0, 0.9, -0.9], O,
            col.isLight ? "rgba(109,40,217,0.18)" : "rgba(167,139,250,0.20)", col.purple, W, H, scale);
          drawArrow(ctx, [-1.3, -1.3, 0], [1.3, 1.3, 0], col.gold, "W₁∩W₂ = span{(1,1,0)}", false, W, H, scale);
        }
      }

      // Hint overlay
      ctx.fillStyle = col.muted;
      ctx.font = "11px 'Inter', sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("Drag anywhere to orbit 3D view", W - 14, H - 12);
    }

    var GS_NOTES = [
      "Original linearly independent basis (Notes p. 38): $u_1 = (1,1,0),\\; u_2 = (1,0,1),\\; u_3 = (0,1,1)$. Not orthogonal yet ($\\langle u_1, u_2\\rangle = 1 \\neq 0$).",
      "Step 1: Set $v_1 = u_1 = (1, 1, 0)$ with $\\|v_1\\|^2 = 2$.",
      "Step 2: Subtract projection onto $v_1$: $v_2 = u_2 - \\frac{\\langle u_2, v_1\\rangle}{\\|v_1\\|^2}v_1 = (1,0,1) - \\frac{1}{2}(1,1,0) = \\left(\\tfrac{1}{2}, -\\tfrac{1}{2}, 1\\right)$. Check: $\\langle v_1, v_2\\rangle = 0$!",
      "Step 3: Subtract projections onto $v_1, v_2$: $v_3 = u_3 - \\frac{1}{2}v_1 - \\frac{1}{3}v_2 = \\left(-\\tfrac{2}{3}, \\tfrac{2}{3}, \\tfrac{2}{3}\\right)$. Check: $\\langle v_1,v_3\\rangle = \\langle v_2,v_3\\rangle = 0$!",
      "Step 4 (Orthonormal Basis): $e_1 = \\frac{1}{\\sqrt{2}}(1,1,0),\\; e_2 = \\frac{1}{\\sqrt{6}}(1,-1,2),\\; e_3 = \\frac{1}{\\sqrt{3}}(-1,1,1)$. Every pair satisfies $\\langle e_i, e_j\\rangle = \\delta_{ij}$!"
    ];

    var SUB_NOTES = {
      ps1_q6a: "<span class='badge-ok'>Subspace ✓</span> <strong>PS1-Q6(a)</strong> $W_1 = \\{2x-y+3z = 0\\}$ is a 2D plane passing directly through the origin $(0,0,0)$.",
      ps1_q6b: "<span class='badge-danger'>Not a Subspace ✗</span> <strong>PS1-Q6(b)</strong> $W_2 = \\{x+y = 1\\}$ is shifted away from the origin — $(0,0,0) \\notin W_2$!",
      ps1_q6e: "<span class='badge-ok'>Subspace ✓</span> <strong>PS1-Q6(e)</strong> $W_5 = \\{x=y=z\\} = L(\\{(1,1,1)\\})$ is a 1D line through the origin.",
      ps1_q15: "<span class='badge-info'>PS1-Q15 Intersection</span> Planes $W_1: x-y+z=0$ (cyan) and $W_2: x-y-z=0$ (violet) intersect along the gold line $W_1\\cap W_2 = \\text{span}\\{(1,1,0)\\}$, while $W_1 + W_2 = \\mathbb{R}^3$ ($2+2-1=3$)!"
    };

    function render() {
      var html = '<div class="viz-panel">';
      html += '<div class="viz-toolbar"><div class="viz-presets">';
      html += '<button class="viz-pill' + (mode === "gs" ? ' active' : '') + '" data-gmode="gs">Gram–Schmidt 3D Stepper (Notes p.38)</button>';
      html += '<button class="viz-pill' + (mode === "subspaces" ? ' active' : '') + '" data-gmode="subspaces">ℝ³ Subspaces & Intersections (PS1-Q6, Q15)</button>';
      html += '</div></div>';

      if (mode === "gs") {
        html += '<div class="viz-step-bar"><div class="viz-step-controls">';
        ["0: u₁,u₂,u₃", "1: v₁", "2: v₂", "3: v₃", "4: Orthonormal e₁,e₂,e₃"].forEach(function (lbl, idx) {
          html += '<button class="viz-mini-btn' + (gsStep === idx ? ' active' : '') + '" data-gstep="' + idx + '">' + lbl + '</button>';
        });
        html += '</div><div class="viz-op-badge"><span class="badge-ok">⟨vᵢ, vⱼ⟩ = 0 Verified</span></div></div>';
        html += '<div class="viz-callout">' + GS_NOTES[gsStep] + '</div>';
      } else {
        html += '<div class="viz-step-bar"><div class="viz-step-controls">';
        [
          ["ps1_q15", "PS1-Q15: W₁ ∩ W₂ Planes"],
          ["ps1_q6a", "PS1-Q6(a): Plane (Yes)"],
          ["ps1_q6b", "PS1-Q6(b): Shifted Plane (No)"],
          ["ps1_q6e", "PS1-Q6(e): Line (Yes)"]
        ].forEach(function (pair) {
          html += '<button class="viz-mini-btn' + (subScene === pair[0] ? ' active' : '') + '" data-sscene="' + pair[0] + '">' + pair[1] + '</button>';
        });
        html += '</div></div>';
        html += '<div class="viz-callout">' + SUB_NOTES[subScene] + '</div>';
      }

      html += '<div class="viz-canvas-wrap"><canvas id="gram-canvas" class="grab-canvas"></canvas></div>';
      html += '</div>';

      container.innerHTML = html;
      renderMathIn(container);
      draw3D();

      var canvas = container.querySelector("#gram-canvas");
      var dragging = false, lastX = 0, lastY = 0;
      canvas.addEventListener("pointerdown", function (e) {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
      });
      canvas.addEventListener("pointermove", function (e) {
        if (!dragging) return;
        yaw += (e.clientX - lastX) * 0.01;
        pitch = Math.max(-1.2, Math.min(1.3, pitch + (e.clientY - lastY) * 0.01));
        lastX = e.clientX;
        lastY = e.clientY;
        draw3D();
      });
      canvas.addEventListener("pointerup", function () { dragging = false; });
      canvas.addEventListener("pointercancel", function () { dragging = false; });

      container.querySelectorAll("[data-gmode]").forEach(function (b) {
        b.addEventListener("click", function () { mode = b.getAttribute("data-gmode"); render(); });
      });
      container.querySelectorAll("[data-gstep]").forEach(function (b) {
        b.addEventListener("click", function () { gsStep = parseInt(b.getAttribute("data-gstep"), 10); render(); });
      });
      container.querySelectorAll("[data-sscene]").forEach(function (b) {
        b.addEventListener("click", function () { subScene = b.getAttribute("data-sscene"); render(); });
      });

      var onResize = function () { draw3D(); };
      window.addEventListener("resize", onResize);
      activeCleanup = function () { window.removeEventListener("resize", onResize); };
    }

    render();
  }

  // =========================================================================
  // 5. OPEN / CLOSED INFINITE INTERVAL ANIMATOR & ε-NEIGHBOURHOOD PROBE (PS2-Q1)
  // =========================================================================
  function mountTopologyLab(container) {
    var nVal = 5;
    var probeX = 0.0;
    var probeEps = 0.14;
    var probeSet = "closed"; // "closed" ([0,1]) or "open" ((0,1))
    var animTimer = null;

    function stopAnim() {
      if (animTimer) { clearInterval(animTimer); animTimer = null; }
    }

    function drawTopo() {
      var canvas = container.querySelector("#topo-canvas");
      if (!canvas) return;
      var wrap = canvas.parentElement;
      var W = Math.max(320, wrap.clientWidth || 720);
      var H = 320;
      var ctx = setupHiDPICanvas(canvas, W, H);
      var col = getThemeColors();

      ctx.fillStyle = col.bg;
      ctx.fillRect(0, 0, W, H);

      var padL = 48, padR = 48;
      var xMin = -0.65, xMax = 1.65;
      function sx(x) { return padL + ((x - xMin) / (xMax - xMin)) * (W - padL - padR); }

      function drawNumberLine(yPos, title) {
        ctx.fillStyle = col.text;
        ctx.font = "bold 12px 'Inter', sans-serif";
        ctx.textAlign = "left";
        ctx.fillText(title, padL, yPos - 28);

        ctx.strokeStyle = col.axis;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(padL, yPos); ctx.lineTo(W - padR, yPos); ctx.stroke();

        [-0.5, 0, 0.5, 1, 1.5].forEach(function (t) {
          var px = sx(t);
          ctx.beginPath(); ctx.moveTo(px, yPos - 5); ctx.lineTo(px, yPos + 5); ctx.stroke();
          ctx.fillStyle = col.muted;
          ctx.font = "11px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText(t.toFixed(1), px, yPos + 20);
        });
      }

      function drawEndpoint(x, y, filled, color) {
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = filled ? color : col.bg;
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      // Track 1: Shrinking open intervals A_n = (-1/n, 1 + 1/n) -> [0, 1]
      var y1 = 70;
      drawNumberLine(y1, "1. Infinite Intersection of OPEN Sets:  Aₙ = (-1/n, 1 + 1/n)  →  [0, 1] (CLOSED!)");
      // Ghost previous n=2..nVal
      for (var k = 2; k <= Math.min(nVal, 12); k++) {
        var al = sx(-1 / k), ar = sx(1 + 1 / k);
        ctx.strokeStyle = col.isLight ? "rgba(2,105,164,0.16)" : "rgba(56,189,248,0.16)";
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(al, y1); ctx.lineTo(ar, y1); ctx.stroke();
      }
      // Current A_n
      var aL = sx(-1 / nVal), aR = sx(1 + 1 / nVal);
      ctx.strokeStyle = col.cyan;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(aL, y1); ctx.lineTo(aR, y1); ctx.stroke();
      drawEndpoint(aL, y1, false, col.cyan);
      drawEndpoint(aR, y1, false, col.cyan);
      // Limit [0,1] inner bar
      ctx.strokeStyle = col.gold;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(sx(0), y1 - 12); ctx.lineTo(sx(1), y1 - 12); ctx.stroke();
      drawEndpoint(sx(0), y1 - 12, true, col.gold);
      drawEndpoint(sx(1), y1 - 12, true, col.gold);

      // Track 2: Expanding closed intervals B_n = [1/n, 1 - 1/n] -> (0, 1)
      var y2 = 165;
      drawNumberLine(y2, "2. Infinite Union of CLOSED Sets:  Bₙ = [1/n, 1 − 1/n]  →  (0, 1) (OPEN!)");
      var bL = sx(1 / nVal), bR = sx(1 - 1 / nVal);
      ctx.strokeStyle = col.purple;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(bL, y2); ctx.lineTo(bR, y2); ctx.stroke();
      drawEndpoint(bL, y2, true, col.purple);
      drawEndpoint(bR, y2, true, col.purple);
      // Limit (0,1) bar
      ctx.strokeStyle = col.green;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(sx(0), y2 - 12); ctx.lineTo(sx(1), y2 - 12); ctx.stroke();
      drawEndpoint(sx(0), y2 - 12, false, col.green);
      drawEndpoint(sx(1), y2 - 12, false, col.green);

      // Track 3: Interactive ε-Neighbourhood Openness Tester
      var y3 = 265;
      var targetLabel = probeSet === "closed" ? "X = [0, 1] (Closed)" : "Y = (0, 1) (Open)";
      drawNumberLine(y3, "3. ε-Neighbourhood Openness Probe on " + targetLabel);

      // Target set bar
      ctx.strokeStyle = probeSet === "closed" ? col.gold : col.green;
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(sx(0), y3); ctx.lineTo(sx(1), y3); ctx.stroke();
      drawEndpoint(sx(0), y3, probeSet === "closed", probeSet === "closed" ? col.gold : col.green);
      drawEndpoint(sx(1), y3, probeSet === "closed", probeSet === "closed" ? col.gold : col.green);

      // Neighbourhood (probeX - probeEps, probeX + probeEps)
      var inSet = probeSet === "closed" ? (probeX >= 0 && probeX <= 1) : (probeX > 0 && probeX < 1);
      var nbInside = inSet && (probeX - probeEps >= 0) && (probeX + probeEps <= 1);
      var nbCol = nbInside ? col.green : col.red;

      var nL = sx(probeX - probeEps), nR = sx(probeX + probeEps);
      ctx.fillStyle = nbInside
        ? (col.isLight ? "rgba(4,120,87,0.20)" : "rgba(52,211,153,0.22)")
        : (col.isLight ? "rgba(220,38,38,0.18)" : "rgba(248,113,113,0.22)");
      ctx.fillRect(nL, y3 - 15, nR - nL, 30);
      ctx.strokeStyle = nbCol;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(nL, y3 - 15); ctx.lineTo(nL, y3 + 15); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(nR, y3 - 15); ctx.lineTo(nR, y3 + 15); ctx.stroke();

      // Probe point x
      ctx.beginPath(); ctx.arc(sx(probeX), y3, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = nbCol; ctx.fill();

      var rd = container.querySelector("#topo-readout");
      if (rd) {
        if (!inSet) {
          rd.innerHTML = '<span class="badge-warn">x = ' + probeX.toFixed(2) + ' ∉ ' + (probeSet === "closed" ? '[0,1]' : '(0,1)') + '</span> Move $x$ inside the interval to test openness.';
        } else if (nbInside) {
          rd.innerHTML = '<span class="badge-ok">✓ Contained!</span> $(' + (probeX - probeEps).toFixed(2) + ',\\, ' + (probeX + probeEps).toFixed(2) + ') \\subseteq ' + (probeSet === "closed" ? '[0,1]' : '(0,1)') + '$ — interior point witness!';
        } else {
          var hint = (probeSet === "closed" && (probeX === 0 || probeX === 1))
            ? " At boundary $x = " + probeX.toFixed(0) + "$, NO $\\varepsilon > 0$ can ever keep $(x-\\varepsilon, x+\\varepsilon)$ inside $[0,1]$ — proving $[0,1]$ is NOT open!"
            : " Shrink $\\varepsilon$ below $\\min(x, 1-x) = " + Math.min(probeX, 1 - probeX).toFixed(2) + "$ to fit inside!";
          rd.innerHTML = '<span class="badge-danger">✗ Spills Outside!</span>' + hint;
        }
        renderMathIn(rd);
      }
    }

    function render() {
      stopAnim();
      var html = '<div class="viz-panel">';
      html += '<div class="viz-callout"><strong>PS2 · Q1 Topology Theorem:</strong> $\\bigcap_{n=1}^{\\infty} \\left(-\\tfrac{1}{n}, 1+\\tfrac{1}{n}\\right) = [0,1]$ (open sets $\\to$ closed!) and $\\bigcup_{n=2}^{\\infty} \\left[\\tfrac{1}{n}, 1-\\tfrac{1}{n}\\right] = (0,1)$ (closed sets $\\to$ open!).</div>';

      html += '<div class="viz-sliders-row">';
      html += '<label class="viz-slider-item"><span>Index $n$ = <strong id="topo-n-val">' + nVal + '</strong> ($1/n = ' + (1 / nVal).toFixed(3) + '$)</span><input type="range" id="topo-n" min="2" max="50" step="1" value="' + nVal + '"></label>';
      html += '<label class="viz-slider-item"><span>Probe $x$ = <strong id="topo-x-val">' + probeX.toFixed(2) + '</strong></span><input type="range" id="topo-x" min="-0.20" max="1.20" step="0.02" value="' + probeX + '"></label>';
      html += '<label class="viz-slider-item"><span>Radius $\\varepsilon$ = <strong id="topo-e-val">' + probeEps.toFixed(2) + '</strong></span><input type="range" id="topo-eps" min="0.02" max="0.35" step="0.01" value="' + probeEps + '"></label>';
      html += '</div>';

      html += '<div class="viz-step-bar"><div class="viz-step-controls">';
      html += '<button class="viz-mini-btn' + (probeSet === "closed" ? ' active' : '') + '" data-pset="closed">Test X = [0, 1] at x = 0</button>';
      html += '<button class="viz-mini-btn' + (probeSet === "open" ? ' active' : '') + '" data-pset="open">Test Y = (0, 1) at x = 0.2</button>';
      html += '<button class="btn-accent" id="topo-anim">▶ Animate n → 50</button>';
      html += '</div></div>';

      html += '<div class="viz-canvas-wrap"><canvas id="topo-canvas"></canvas></div>';
      html += '<div class="viz-readout" id="topo-readout"></div>';
      html += '</div>';

      container.innerHTML = html;
      renderMathIn(container);
      drawTopo();

      container.querySelector("#topo-n").addEventListener("input", function (e) {
        nVal = parseInt(e.target.value, 10);
        container.querySelector("#topo-n-val").textContent = nVal;
        drawTopo();
      });
      container.querySelector("#topo-x").addEventListener("input", function (e) {
        probeX = parseFloat(e.target.value);
        container.querySelector("#topo-x-val").textContent = probeX.toFixed(2);
        drawTopo();
      });
      container.querySelector("#topo-eps").addEventListener("input", function (e) {
        probeEps = parseFloat(e.target.value);
        container.querySelector("#topo-e-val").textContent = probeEps.toFixed(2);
        drawTopo();
      });
      container.querySelectorAll("[data-pset]").forEach(function (b) {
        b.addEventListener("click", function () {
          probeSet = b.getAttribute("data-pset");
          probeX = probeSet === "closed" ? 0.0 : 0.2;
          probeEps = 0.14;
          render();
        });
      });
      container.querySelector("#topo-anim").addEventListener("click", function () {
        if (animTimer) { stopAnim(); container.querySelector("#topo-anim").textContent = "▶ Animate n → 50"; return; }
        nVal = 2;
        container.querySelector("#topo-anim").textContent = "⏸ Pause";
        animTimer = setInterval(function () {
          nVal++;
          if (nVal > 50) { nVal = 50; stopAnim(); var btn = container.querySelector("#topo-anim"); if (btn) btn.textContent = "▶ Animate n → 50"; }
          var sl = container.querySelector("#topo-n");
          var vl = container.querySelector("#topo-n-val");
          if (sl) sl.value = nVal;
          if (vl) vl.textContent = nVal;
          drawTopo();
        }, 90);
      });

      var onResize = function () { drawTopo(); };
      window.addEventListener("resize", onResize);
      activeCleanup = function () { stopAnim(); window.removeEventListener("resize", onResize); };
    }

    render();
  }

  // =========================================================================
  // PUBLIC MOUNT API
  // =========================================================================
  return {
    TABS: [
      { id: "matrix",   label: "Matrix Lab (RREF · Inv · LU)", unit: "U2" },
      { id: "seq",      label: "Sequences & Series (ε-M)",      unit: "U3–U4" },
      { id: "cont",     label: "Continuity & Diff. (ε-δ)",      unit: "U5" },
      { id: "gram",     label: "3D Gram–Schmidt & Subspaces",   unit: "U1 · U6" },
      { id: "topology", label: "Interval Topology (PS2-Q1)",    unit: "U3" }
    ],
    mount: function (tabId, container, preset) {
      clearCleanup();
      if (tabId === "matrix")        mountMatrixLab(container, preset);
      else if (tabId === "seq")      mountSeqLab(container, preset);
      else if (tabId === "cont")     mountContLab(container, preset);
      else if (tabId === "gram")     mountGramLab(container, preset);
      else if (tabId === "topology") mountTopologyLab(container);
      else                           mountMatrixLab(container, preset);
    },
    cleanup: clearCleanup
  };
})();
