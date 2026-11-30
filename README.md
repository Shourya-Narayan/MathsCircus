# MA101 Studio · Spatial Theorem Constellation

An interactive **Mathematics I (MA101)** study & exam-prep web application covering Linear Algebra and Real Analysis across all 6 syllabus units. Built as a zero-backend static web app ready for **GitHub Pages**, plus a single self-contained offline HTML export (`ma101_standalone.html`).

## Features

- **Spatial Theorem Constellation (Midnight Blueprint + Daylight Drafting themes):** Interactive pan-and-zoom SVG dependency graph of **28 core theorems, definitions, and algorithms** connected by **44 directed dependency edges** across Units I–VI.
- **Problem-to-Constellation Spotlight:** Select any of the **41 verified problems** (`PS1` 15, `PS2` 23, `Notes HW` 3) to illuminate *only* the exact theorems and dependency paths used to solve it while dimming unrelated nodes. Toggle `+ Ancestors` to reveal full upstream prerequisite chains.
- **Guided Proof Stepper (41 Problems):** Step-by-step verified solutions with strategy hints, reveal-one-step-at-a-time pacing, final boxed answers, visualizer links, and persistent mastery tracking (`localStorage`).
- **5 Interactive Mathematical Visualizers:**
  1. **Matrix Lab:** Exact-fraction Gauss–Jordan RREF, $[A\mid I] \to [I\mid A^{-1}]$ inversion, and Doolittle $A = LU$ factorization stepper with live $\alpha$ / $k$ sliders and custom $3\times 3$ input.
  2. **Sequences & Series ($\varepsilon$-$M$):** Interactive $\varepsilon$-band plotter with live $M(\varepsilon)$ cutoff, $p$-series $p$-slider, and Ratio/Root partial sums.
  3. **Continuity & Differentiability ($\varepsilon$-$\delta$):** Interactive plotter for $x^n\sin(1/x)$, $\lim(x^{2n}-1)/(x^{2n}+1)$, $x\lfloor 1/x\rfloor$, $\lfloor x\rfloor+\sqrt{x-\lfloor x\rfloor}$, $\max\{x,x^2\}$, and $x|x|$ with a live $\varepsilon$-$\delta$ box test.
  4. **3D Gram–Schmidt & $\mathbb{R}^3$ Subspaces:** Drag-to-orbit 3D canvas stepping through orthogonal projections and visualizing intersecting planes ($W_1 \cap W_2$).
  5. **Interval Topology Animator (`PS2-Q1`):** Animates $\bigcap(-1/n, 1+1/n) = [0,1]$ and $\bigcup[1/n, 1-1/n] = (0,1)$ with an interactive $\varepsilon$-neighbourhood probe.
- **Exam Arena:** 18 True/False + Counterexample Hunter drills, 14 Series Convergence Test Classifier drills, 30 Proof-Sketch Flashcards (`Space` flip, `←`/`→`), and a 15-Minute Timed Mock Exam.

## Local Preview & Offline Usage

- **GitHub Pages / Local Server:** Serve `index.html` from any static host (e.g., `python3 -m http.server 8090`).
- **Offline Single File:** Open `ma101_standalone.html` directly in any browser (includes built-in offline LaTeX fallback when KaTeX CDN is unreachable).
