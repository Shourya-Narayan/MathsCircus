/* MA101 Studio — Exam Arena Data
 * 18 True/False + Counterexample Hunter questions
 * 14 Series Convergence Test Classifier drills
 * 30 Proof-Sketch & Definition Flashcards across Units I–VI
 */

window.MA101_EXAM = {
  trueFalse: [
    {
      id: "tf_01", unit: "U1", answer: false,
      statement: "If $W_1$ and $W_2$ are subspaces of a vector space $V$, then their union $W_1 \\cup W_2$ is always a subspace of $V$.",
      counterexample: "In $\\mathbb{R}^2$, let $W_1 = x$-axis and $W_2 = y$-axis. Both $(1,0)$ and $(0,1)$ lie in $W_1 \\cup W_2$, yet $(1,0)+(0,1) = (1,1) \\notin W_1 \\cup W_2$.",
      explanation: "$W_1 \\cup W_2$ is a subspace if and only if $W_1 \\subseteq W_2$ or $W_2 \\subseteq W_1$ (Notes p. 2–3). By contrast, $W_1 \\cap W_2$ and $W_1 + W_2$ are ALWAYS subspaces."
    },
    {
      id: "tf_02", unit: "U1", answer: true,
      statement: "Any collection of $m > n$ vectors in an $n$-dimensional vector space $V$ must be linearly dependent.",
      counterexample: null,
      explanation: "Fundamental Dimension Theorem (Notes p. 5): If $\\dim(V) = n$, any $m > n$ vectors yield a homogeneous linear system with $n$ equations and $m > n$ unknowns, guaranteeing a non-trivial solution."
    },
    {
      id: "tf_03", unit: "U1", answer: false,
      statement: "If $\\{v_1, v_2, v_3, v_4\\}$ is linearly independent in $V$, then $\\{v_1+v_2,\\; v_2+v_3,\\; v_3+v_4,\\; v_4+v_1\\}$ is also linearly independent.",
      counterexample: "Take scalars $(1, -1, 1, -1)$: $(v_1+v_2) - (v_2+v_3) + (v_3+v_4) - (v_4+v_1) = 0$ identically!",
      explanation: "Because $4$ is even, alternating signs telescope to $0$ (PS1-Q7(c)). For odd length $3$, $\\{v_1+v_2, v_2+v_3, v_3+v_1\\}$ IS linearly independent (PS1-Q7(a))."
    },
    {
      id: "tf_04", unit: "U2", answer: false,
      statement: "For invertible $n\\times n$ matrices $A$ and $B$, $(AB)^{-1} = A^{-1}B^{-1}$.",
      counterexample: "Let $A = \\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$, $B = \\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$. Then $AB = \\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$, $(AB)^{-1} = \\begin{pmatrix}1&-1\\\\-1&2\\end{pmatrix} \\neq \\begin{pmatrix}2&-1\\\\-1&1\\end{pmatrix} = A^{-1}B^{-1}$.",
      explanation: "The correct socks-and-shoes rule is $(AB)^{-1} = B^{-1}A^{-1}$ because $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = I$."
    },
    {
      id: "tf_05", unit: "U2", answer: true,
      statement: "If a linear system $AX = B$ over $\\mathbb{R}$ has at least two distinct solutions $u \\neq v$, then it has infinitely many solutions.",
      counterexample: null,
      explanation: "Solution Trichotomy (Notes p. 6): Since $A(u-v) = B-B = 0$, every $w_\\alpha = u + \\alpha(u-v)$ ($\\alpha\\in\\mathbb{R}$) satisfies $Aw_\\alpha = B$."
    },
    {
      id: "tf_06", unit: "U2", answer: false,
      statement: "Every invertible matrix $A$ admits an $A = LU$ factorization without any row swaps.",
      counterexample: "Let $A = \\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$. It is invertible ($A^{-1}=A$), yet $(LU)_{11} = 1\\cdot u_{11} = 0$ would force row 1 of $U$ to have a zero pivot — impossible without a permutation matrix $PA = LU$!",
      explanation: "Pure $A = LU$ without pivoting exists iff all leading principal submatrices of $A$ are non-singular (no zero pivot encountered during downward elimination)."
    },
    {
      id: "tf_07", unit: "U3", answer: false,
      statement: "The infinite intersection of open sets in $\\mathbb{R}$ is always an open set.",
      counterexample: "$A_n = \\left(-\\tfrac{1}{n},\\, 1 + \\tfrac{1}{n}\\right)$ is open for every $n \\ge 1$, yet $\\bigcap_{n=1}^{\\infty} A_n = [0, 1]$, which is CLOSED and NOT open (PS2-Q1).",
      explanation: "Only FINITE intersections of open sets are guaranteed open; arbitrary unions of open sets are open (and dually, arbitrary intersections of closed sets are closed, while infinite unions of closed sets need not be closed: $\\bigcup_{n=2}^\\infty [\\tfrac{1}{n}, 1-\\tfrac{1}{n}] = (0,1)$)."
    },
    {
      id: "tf_08", unit: "U3", answer: false,
      statement: "Every bounded real sequence $(x_n)$ is convergent.",
      counterexample: "$x_n = (-1)^n$ is bounded ($|x_n| \\le 1$), yet oscillates between $-1$ and $+1$ and does NOT converge.",
      explanation: "Boundedness alone guarantees a convergent SUBSEQUENCE (Bolzano–Weierstrass), not convergence of the whole sequence. Adding monotonicity gives convergence (MCT, Notes p. 16)."
    },
    {
      id: "tf_09", unit: "U3", answer: true,
      statement: "A real sequence $(x_n)$ converges in $\\mathbb{R}$ if and only if it is a Cauchy sequence.",
      counterexample: null,
      explanation: "Completeness of $\\mathbb{R}$ (Notes p. 18–19): Every convergent sequence is Cauchy (triangle inequality $\\varepsilon/2+\\varepsilon/2$), and every Cauchy sequence is bounded, hence has a convergent subsequence by Bolzano–Weierstrass, to which the entire Cauchy sequence must converge."
    },
    {
      id: "tf_10", unit: "U3", answer: true,
      statement: "If $x_n \\to L$, then the Cesàro arithmetic means $\\frac{x_1 + x_2 + \\cdots + x_n}{n}$ also converge to $L$.",
      counterexample: null,
      explanation: "Cauchy's First Theorem on Limits (Notes p. 20–21). Note the CONVERSE is false: for $x_n = (-1)^n$, the Cesàro means converge to $0$ even though $x_n$ diverges!"
    },
    {
      id: "tf_11", unit: "U4", answer: false,
      statement: "If $\\lim_{n\\to\\infty} x_n = 0$, then the infinite series $\\sum_{n=1}^{\\infty} x_n$ must converge.",
      counterexample: "The harmonic series $\\sum_{n=1}^{\\infty} \\frac{1}{n}$ satisfies $\\frac{1}{n} \\to 0$, yet diverges to $+\\infty$!",
      explanation: "$x_n \\to 0$ is a NECESSARY condition for convergence, NEVER sufficient. Its contrapositive (the $n$th-Term Test for Divergence) is what you use: $x_n \\not\\to 0 \\implies \\sum x_n$ diverges (Notes p. 24)."
    },
    {
      id: "tf_12", unit: "U4", answer: false,
      statement: "If $\\sum x_n$ is convergent, then $\\sum |x_n|$ is also convergent.",
      counterexample: "The alternating harmonic series $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{n} = \\ln 2$ converges by Leibniz's test, yet $\\sum \\frac{1}{n}$ diverges.",
      explanation: "Absolute convergence implies convergence (Notes p. 28), NOT the reverse! A series that converges while $\\sum |x_n|$ diverges is called conditionally convergent."
    },
    {
      id: "tf_13", unit: "U4", answer: false,
      statement: "If $\\lim_{n\\to\\infty} \\left|\\frac{x_{n+1}}{x_n}\\right| = 1$, then the Ratio Test proves that $\\sum x_n$ diverges.",
      counterexample: "Both $\\sum \\frac{1}{n}$ (divergent) and $\\sum \\frac{1}{n^2}$ (convergent) have $\\lim |x_{n+1}/x_n| = 1$.",
      explanation: "When $\\rho = 1$, both the Ratio Test and the Root Test are strictly INCONCLUSIVE (Notes p. 29–30). Switch to $p$-series, LCT, or Comparison."
    },
    {
      id: "tf_14", unit: "U5", answer: false,
      statement: "If a function $f:\\mathbb{R}\\to\\mathbb{R}$ is continuous at $c$, then $f$ is differentiable at $c$.",
      counterexample: "$f(x) = |x|$ at $c=0$ (RHD $= 1 \\neq -1 =$ LHD), or $f(x) = x\\sin(1/x)$ at $0$ (oscillating difference quotient).",
      explanation: "Differentiability implies continuity (Notes p. 34), NEVER the converse! Continuity does not forbid sharp corners or rapid oscillation."
    },
    {
      id: "tf_15", unit: "U5", answer: false,
      statement: "If $f$ is differentiable everywhere on $\\mathbb{R}$, then its derivative $f'$ must be continuous everywhere on $\\mathbb{R}$.",
      counterexample: "$f(x) = x^2\\sin(1/x)$ for $x\\neq 0$, $f(0)=0$ (PS2-Q22). It is differentiable everywhere with $f'(0)=0$, yet $f'(x) = 2x\\sin(1/x) - \\cos(1/x)$ has NO limit as $x\\to 0$!",
      explanation: "Classic analysis trap! Remember the ladder $x^n\\sin(1/x)$ at $0$: $n=0$ discontinuous; $n=1$ continuous not diff; $n=2$ diff with discontinuous $f'$; $n=3$ continuously differentiable ($C^1$)."
    },
    {
      id: "tf_16", unit: "U5", answer: true,
      statement: "If $f$ is continuous at $c$ and $f(c) > 0$, then there exists $\\delta > 0$ such that $f(x) > 0$ for all $x \\in (c-\\delta, c+\\delta)$.",
      counterexample: null,
      explanation: "Sign-preserving property of continuous functions: choose $\\varepsilon = f(c)/2 > 0$ in the $\\varepsilon$-$\\delta$ definition; then $f(x) > f(c) - \\varepsilon = f(c)/2 > 0$ on $(c-\\delta, c+\\delta)$."
    },
    {
      id: "tf_17", unit: "U6", answer: false,
      statement: "In a complex inner product space over $\\mathbb{C}$, $\\langle x, \\alpha y \\rangle = \\alpha \\langle x, y \\rangle$ for all $\\alpha \\in \\mathbb{C}$.",
      counterexample: "In $\\mathbb{C}^1$ with $\\langle z,w\\rangle = z\\bar{w}$, $\\langle 1, i\\cdot 1\\rangle = 1\\cdot\\overline{i} = -i \\neq +i = i\\langle 1,1\\rangle$.",
      explanation: "Conjugate symmetry (Notes p. 36) forces conjugate-linearity in the SECOND slot: $\\langle x, \\alpha y\\rangle = \\overline{\\langle \\alpha y, x\\rangle} = \\overline{\\alpha\\langle y,x\\rangle} = \\bar{\\alpha}\\langle x,y\\rangle$."
    },
    {
      id: "tf_18", unit: "U6", answer: true,
      statement: "Every orthogonal set of non-zero vectors $\\{v_1, \\dots, v_k\\}$ in an inner product space is linearly independent.",
      counterexample: null,
      explanation: "Take $\\sum c_i v_i = 0$ and inner-product with $v_j$: $\\langle \\sum c_i v_i, v_j\\rangle = c_j \\|v_j\\|^2 = 0$. Since $v_j \\neq 0$, $\\|v_j\\|^2 > 0$, forcing $c_j = 0$ for every $j$ (Notes p. 37)."
    }
  ],

  seriesClassifier: [
    {
      id: "sc_01",
      series: "\\sum_{n=1}^{\\infty} \\frac{n}{2n+1}",
      bestTest: "nth-Term",
      verdict: "Divergent",
      reason: "$\\lim_{n\\to\\infty} \\frac{n}{2n+1} = \\frac{1}{2} \\neq 0$, so by the $n$th-Term Test for Divergence the series immediately diverges."
    },
    {
      id: "sc_02",
      series: "\\sum_{n=1}^{\\infty} \\frac{1}{n^{3/2}}",
      bestTest: "p-Series / Geometric",
      verdict: "Absolutely Convergent",
      reason: "Positive $p$-series with $p = 3/2 > 1$, hence converges (and since terms are positive, converges absolutely)."
    },
    {
      id: "sc_03",
      series: "\\sum_{n=1}^{\\infty} \\frac{2^n n!}{n^n}",
      bestTest: "Ratio",
      verdict: "Absolutely Convergent",
      reason: "Factorials + $n^n$ scream Ratio Test (PS2-Q8(c)): $\\frac{a_{n+1}}{a_n} = \\frac{2}{(1+1/n)^n} \\to \\frac{2}{e} < 1 \\implies$ converges!"
    },
    {
      id: "sc_04",
      series: "\\sum_{n=1}^{\\infty} \\left(\\frac{2n+1}{3n+5}\\right)^n",
      bestTest: "Root",
      verdict: "Absolutely Convergent",
      reason: "Entire term raised to the $n$th power screams Cauchy Root Test: $(a_n)^{1/n} = \\frac{2n+1}{3n+5} \\to \\frac{2}{3} < 1 \\implies$ converges."
    },
    {
      id: "sc_05",
      series: "\\sum_{n=1}^{\\infty} \\frac{n+1}{n^2 + 3n + 1}",
      bestTest: "Limit Comparison",
      verdict: "Divergent",
      reason: "Leading degrees give $\\sim \\frac{n}{n^2} = \\frac{1}{n}$. By LCT with $b_n = 1/n$, $\\lim \\frac{a_n}{b_n} = 1 \\in (0,\\infty)$; since $\\sum 1/n$ diverges, so does this series."
    },
    {
      id: "sc_06",
      series: "\\sum_{n=1}^{\\infty} \\frac{(-1)^{n-1}}{\\sqrt{n}}",
      bestTest: "Alternating (Leibniz)",
      verdict: "Conditionally Convergent",
      reason: "$b_n = 1/\\sqrt{n}$ decreases monotonically to $0$, so Leibniz gives convergence; yet $\\sum |a_n| = \\sum n^{-1/2}$ diverges ($p = 1/2 \\le 1$)."
    },
    {
      id: "sc_07",
      series: "\\sum_{n=1}^{\\infty} \\frac{\\cos(n)}{n^2 + 1}",
      bestTest: "Comparison",
      verdict: "Absolutely Convergent",
      reason: "$\\left|\\frac{\\cos n}{n^2+1}\\right| \\le \\frac{1}{n^2}$. Since $\\sum \\frac{1}{n^2}$ converges ($p=2>1$), $\\sum |a_n|$ converges by Direct Comparison, so $\\sum a_n$ is absolutely convergent."
    },
    {
      id: "sc_08",
      series: "\\sum_{n=1}^{\\infty} \\frac{n^2}{2^n}",
      bestTest: "Ratio",
      verdict: "Absolutely Convergent",
      reason: "Exponential $2^n$ dominates polynomial $n^2$: $\\frac{a_{n+1}}{a_n} = \\frac{1}{2}\\left(1+\\frac{1}{n}\\right)^2 \\to \\frac{1}{2} < 1$."
    },
    {
      id: "sc_09",
      series: "\\sum_{n=1}^{\\infty} \\sin\\!\\left(\\frac{1}{n}\\right)",
      bestTest: "Limit Comparison",
      verdict: "Divergent",
      reason: "Compare with $b_n = 1/n$: $\\lim_{n\\to\\infty} \\frac{\\sin(1/n)}{1/n} = 1 \\in (0,\\infty)$. Since $\\sum 1/n$ diverges, $\\sum \\sin(1/n)$ diverges!"
    },
    {
      id: "sc_10",
      series: "\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n^2 + 5}",
      bestTest: "Comparison",
      verdict: "Absolutely Convergent",
      reason: "Check absolute convergence first! $|a_n| = \\frac{1}{n^2+5} < \\frac{1}{n^2}$, so $\\sum |a_n|$ converges by Comparison ($p=2>1$) $\\implies$ Absolutely Convergent."
    },
    {
      id: "sc_11",
      series: "\\sum_{n=2}^{\\infty} \\frac{1}{(\\ln n)^n}",
      bestTest: "Root",
      verdict: "Absolutely Convergent",
      reason: "Cauchy Root Test: $(a_n)^{1/n} = \\frac{1}{\\ln n} \\to 0 < 1$ as $n\\to\\infty$, hence converges rapidly!"
    },
    {
      id: "sc_12",
      series: "\\sum_{n=1}^{\\infty} \\frac{3^n}{4^{n+1}}",
      bestTest: "p-Series / Geometric",
      verdict: "Absolutely Convergent",
      reason: "Geometric series $\\frac{1}{4}\\sum (3/4)^n$ with $|r| = 3/4 < 1$, converging to $\\frac{3/16}{1 - 3/4} = \\frac{3}{4}$."
    },
    {
      id: "sc_13",
      series: "\\sum_{n=1}^{\\infty} \\frac{(-1)^n \\cdot n}{n + 10}",
      bestTest: "nth-Term",
      verdict: "Divergent",
      reason: "Don't blindly apply Leibniz! $|a_n| = \\frac{n}{n+10} \\to 1 \\neq 0$, so $a_n \\not\\to 0$ and the series diverges by the $n$th-Term Test."
    },
    {
      id: "sc_14",
      series: "\\sum_{n=1}^{\\infty} \\frac{1}{n(n+2)}",
      bestTest: "Limit Comparison",
      verdict: "Absolutely Convergent",
      reason: "Behaves like $1/n^2$ (LCT gives limit $1$, and $\\sum 1/n^2$ converges) — or telescope directly via $\\frac{1}{2}\\left(\\frac{1}{n} - \\frac{1}{n+2}\\right)$ to exact sum $\\frac{3}{4}$!"
    }
  ],

  flashcards: [
    // Unit I
    { id: "fc_01", unit: "U1", tag: "Theorem · p. 2", front: "3-Step Subspace Test Criterion", back: "$U \\subseteq V$ is a subspace $\\iff$ (1) $0 \\in U$, (2) $x,y\\in U \\implies x+y\\in U$, (3) $\\alpha\\in\\mathbb{K}, x\\in U \\implies \\alpha x\\in U$. To disprove, exhibit ONE numerical counterexample." },
    { id: "fc_02", unit: "U1", tag: "Theorem · p. 2–3", front: "When is $W_1 \\cup W_2$ a subspace? (Proof Sketch)", back: "Iff $W_1 \\subseteq W_2$ or $W_2 \\subseteq W_1$. Proof: Assume $W_1 \\not\\subseteq W_2$, pick $x\\in W_1\\setminus W_2$ and any $y\\in W_2$. Then $x+y\\in W_1\\cup W_2$; $x+y\\in W_2$ contradicts $x\\notin W_2$, so $x+y\\in W_1 \\implies y\\in W_1$, giving $W_2\\subseteq W_1$." },
    { id: "fc_03", unit: "U1", tag: "Formula · p. 5", front: "Dimension Formula for Sum & Intersection", back: "$\\dim(W_1 + W_2) = \\dim(W_1) + \\dim(W_2) - \\dim(W_1 \\cap W_2)$. Essential for PS1-Q11, Q14, Q15!" },
    { id: "fc_04", unit: "U1", tag: "Dimensions · p. 5", front: "Standard Vector Space Dimensions to Memorize", back: "$\\dim(\\mathbb{R}^n)=n$; $\\dim(P_n(\\mathbb{R}))=n+1$; $\\dim(M_{m\\times n})=mn$; symmetric $n\\times n$: $\\frac{n(n+1)}{2}$; skew-symmetric $n\\times n$: $\\frac{n(n-1)}{2}$." },
    { id: "fc_05", unit: "U1", tag: "Proof Trick · p. 4", front: "How to prove unique coordinate representation in a basis $B$", back: "If $v = \\sum \\alpha_i v_i = \\sum \\beta_i v_i$, subtract to get $\\sum (\\alpha_i - \\beta_i)v_i = 0$. By linear independence of $B$, $\\alpha_i - \\beta_i = 0 \\implies \\alpha_i = \\beta_i$ for all $i$." },
    // Unit II
    { id: "fc_06", unit: "U2", tag: "Theorem · p. 6", front: "Why does $AX=B$ have ONLY 0, 1, or $\\infty$ solutions?", back: "If $u \\neq v$ both satisfy $AX=B$, then $A(u-v)=0$. Thus $w_\\alpha = u + \\alpha(u-v)$ solves $AX=B$ for ALL $\\alpha \\in \\mathbb{R}$, yielding infinitely many solutions." },
    { id: "fc_07", unit: "U2", tag: "Rules · p. 8", front: "Inverses of the 3 Elementary Matrices", back: "$E_i(\\alpha)^{-1} = E_i(1/\\alpha)$ (scale); $E_{ij}^{-1} = E_{ij}$ (swap); $E_{ij}(\\alpha)^{-1} = E_{ij}(-\\alpha)$ (row-add). Pre-multiply = row op; post-multiply = column op." },
    { id: "fc_08", unit: "U2", tag: "Algorithm · p. 11", front: "Why does $[A\\mid I] \\to [I\\mid A^{-1}]$ work?", back: "If row ops $E_k\\cdots E_1$ reduce $A$ to $I$, then $(E_k\\cdots E_1)A = I$, so $E_k\\cdots E_1 = A^{-1}$. Applying the same ops to $I$ gives $(E_k\\cdots E_1)I = A^{-1}$." },
    { id: "fc_09", unit: "U2", tag: "Algorithm · p. 12", front: "LU Decomposition Multiplier Sign Rule (No Swaps)", back: "If downward elimination applies $R_i \\leftarrow R_i - m_{ij}R_j$ (multiplying by $E_{ij}(-m_{ij})$), then $L = \\prod E_{ij}(+m_{ij})$ simply stores $+m_{ij}$ directly in entry $(i,j)$ of unit lower triangular $L$!" },
    { id: "fc_10", unit: "U2", tag: "Algorithm · p. 12", front: "Two-Step Solve Using $A = LU$", back: "Write $LUx = b$ as (1) Forward Substitution $Ly = b$ (top to bottom), then (2) Backward Substitution $Ux = y$ (bottom to top)." },
    // Unit III
    { id: "fc_11", unit: "U3", tag: "Definition · p. 14", front: "Open Set vs Closed Set in $\\mathbb{R}$", back: "$S$ is open iff $\\forall x\\in S,\\ \\exists\\varepsilon>0$ with $(x-\\varepsilon, x+\\varepsilon)\\subseteq S$. $S$ is closed iff $\\mathbb{R}\\setminus S$ is open. Both $\\emptyset$ and $\\mathbb{R}$ are clopen!" },
    { id: "fc_12", unit: "U3", tag: "Theorem · p. 15", front: "Archimedean Property & Density of $\\mathbb{Q}$", back: "$\\forall x\\in\\mathbb{R},\\ \\exists n\\in\\mathbb{N}$ with $n > x$ (equivalently $\\forall\\varepsilon>0,\\ \\exists n$ with $1/n < \\varepsilon$). Corollary: between any $a < b$ lie both a rational and an irrational!" },
    { id: "fc_13", unit: "U3", tag: "Definition · p. 15", front: "$\\varepsilon$-$M$ Definition of Sequence Convergence", back: "$x_n \\to L \\iff \\forall\\varepsilon>0,\\ \\exists M\\in\\mathbb{N}$ such that $|x_n - L| < \\varepsilon$ for all $n \\ge M$." },
    { id: "fc_14", unit: "U3", tag: "Proof Trick · p. 16", front: "Proof of Uniqueness of Sequence Limit", back: "Suppose $x_n\\to L_1$ and $x_n\\to L_2$ with $L_1 \\neq L_2$. Pick $\\varepsilon = |L_1-L_2|/2 > 0$. For $n \\ge \\max(M_1,M_2)$, $|L_1-L_2| \\le |L_1-x_n| + |x_n-L_2| < \\varepsilon + \\varepsilon = |L_1-L_2|$, contradiction!" },
    { id: "fc_15", unit: "U3", tag: "Theorem · p. 16–17", front: "Monotone Convergence Theorem (MCT) & Bolzano–Weierstrass", back: "MCT: Monotone increasing + bounded above $\\implies x_n \\to \\sup\\{x_n\\}$ (decreasing + bounded below $\\implies \\inf\\{x_n\\}$). BW: Every bounded real sequence has a convergent subsequence." },
    { id: "fc_16", unit: "U3", tag: "Definition · p. 18", front: "Cauchy Sequence & Cauchy Criterion in $\\mathbb{R}$", back: "$(x_n)$ is Cauchy $\\iff \\forall\\varepsilon>0,\\ \\exists M$ such that $|x_n - x_m| < \\varepsilon$ for all $n,m \\ge M$. In $\\mathbb{R}$, Cauchy $\\iff$ Convergent (no prior knowledge of limit $L$ needed!)." },
    { id: "fc_17", unit: "U3", tag: "Theorem · p. 19", front: "Squeeze (Sandwich) Theorem", back: "If $a_n \\le b_n \\le c_n$ eventually and $\\lim a_n = \\lim c_n = L$, then $\\lim b_n = L$. Classic uses: $n!/n^n \\to 0$, $n^{1/n} \\to 1$, $\\sin(n)/n \\to 0$." },
    { id: "fc_18", unit: "U3", tag: "Theorems · p. 20–22", front: "Cauchy's First & Second Theorems on Limits (CFT & CST)", back: "CFT: $x_n \\to L \\implies \\frac{x_1+\\dots+x_n}{n} \\to L$. CST ($x_n > 0$): $x_n \\to L \\implies (x_1\\cdots x_n)^{1/n} \\to L$; also $\\frac{x_{n+1}}{x_n} \\to L \\implies x_n^{1/n} \\to L$ (powerhouse for PS2-Q6!)." },
    // Unit IV
    { id: "fc_19", unit: "U4", tag: "Definition · p. 23", front: "Convergence of an Infinite Series $\\sum x_n$", back: "Define $n$th partial sum $S_n = \\sum_{k=1}^n x_k$. The series $\\sum x_n$ converges to $S$ iff the sequence of partial sums $(S_n)$ converges to $S$." },
    { id: "fc_20", unit: "U4", tag: "Theorem · p. 24", front: "Cauchy Criterion for Series & $n$th-Term Divergence Test", back: "$\\sum x_n$ converges $\\iff \\forall\\varepsilon>0,\\ \\exists M$ such that $|\\sum_{k=m+1}^n x_k| < \\varepsilon$ for $n > m \\ge M$. Setting $n=m+1$ gives $x_n \\to 0$ (necessary, NOT sufficient!)." },
    { id: "fc_21", unit: "U4", tag: "Proof Trick · p. 26", front: "Dyadic Grouping Proof of Harmonic Series Divergence", back: "$S_{2^k} = 1 + \\frac{1}{2} + (\\frac{1}{3}+\\frac{1}{4}) + (\\frac{1}{5}+\\dots+\\frac{1}{8}) + \\dots \\ge 1 + k\\cdot\\frac{1}{2} \\to \\infty$. Also proves the Cauchy Condensation Test for $p$-series!" },
    { id: "fc_22", unit: "U4", tag: "Theorem · p. 25–27", front: "Direct Comparison, LCT & $p$-Series", back: "For $a_n, b_n > 0$: if $\\lim a_n/b_n = L \\in (0,\\infty)$, then $\\sum a_n$ and $\\sum b_n$ converge or diverge TOGETHER. Benchmark: $\\sum 1/n^p$ converges iff $p > 1$." },
    { id: "fc_23", unit: "U4", tag: "Theorem · p. 28", front: "Absolute Convergence & Leibniz Alternating Series Test", back: "$\\sum |x_n|$ conv $\\implies \\sum x_n$ conv (Cauchy criterion + triangle inequality). Leibniz: if $b_n \\ge 0$ decreases monotonically to $0$, then $\\sum (-1)^{n-1}b_n$ converges." },
    { id: "fc_24", unit: "U4", tag: "Theorems · p. 29–30", front: "D'Alembert Ratio Test & Cauchy Root Test", back: "Let $\\rho = \\lim |a_{n+1}/a_n|$ (Ratio) or $\\rho = \\lim |a_n|^{1/n}$ (Root). $\\rho < 1 \\implies$ abs. conv.; $\\rho > 1 \\implies$ div.; $\\rho = 1 \\implies$ INCONCLUSIVE!" },
    // Unit V
    { id: "fc_25", unit: "U5", tag: "Definition · p. 31", front: "$\\varepsilon$-$\\delta$ Definition of Continuity at $c$", back: "$f$ is continuous at $c$ iff $\\forall\\varepsilon>0,\\ \\exists\\delta>0$ such that $|x-c|<\\delta \\implies |f(x)-f(c)|<\\varepsilon$." },
    { id: "fc_26", unit: "U5", tag: "Theorem · p. 32", front: "Sequential Criterion for Continuity (and Disproof Strategy)", back: "$f$ is continuous at $c \\iff (x_n \\to c \\implies f(x_n)\\to f(c))$. To DISPROVE continuity, exhibit ONE sequence $x_n\\to c$ with $f(x_n)\\not\\to f(c)$ (Dirichlet, $\\sin(1/x)$, PS2-Q13)." },
    { id: "fc_27", unit: "U5", tag: "Hierarchy · p. 34–35", front: "The $x^n\\sin(1/x)$ Continuity–Differentiability Ladder at $x=0$", back: "$n=0$: discontinuous; $n=1$: continuous, NOT differentiable; $n=2$: differentiable ($f'(0)=0$), but $f'$ is DISCONTINUOUS; $n\\ge 3$: continuously differentiable ($C^1$)!" },
    { id: "fc_28", unit: "U5", tag: "Theorem · p. 34", front: "3-Line Proof that Differentiable $\\implies$ Continuous", back: "For $h\\neq 0$: $f(c+h)-f(c) = h\\cdot\\frac{f(c+h)-f(c)}{h}$. As $h\\to 0$, RHS $\\to 0\\cdot f'(c) = 0$, so $\\lim_{h\\to 0}f(c+h) = f(c)$." },
    // Unit VI
    { id: "fc_29", unit: "U6", tag: "Axioms · p. 36–37", front: "4 Inner Product Axioms & Cauchy–Schwarz Inequality", back: "(1) Positivity $\\langle x,x\\rangle \\ge 0$ ($=0 \\iff x=0$); (2) Conjugate symmetry $\\langle x,y\\rangle = \\overline{\\langle y,x\\rangle}$; (3) Additivity; (4) Scaling $\\langle \\alpha x,y\\rangle = \\alpha\\langle x,y\\rangle$. Cauchy–Schwarz: $|\\langle x,y\\rangle| \\le \\|x\\|\\|y\\|$." },
    { id: "fc_30", unit: "U6", tag: "Algorithm · p. 38", front: "Gram–Schmidt Orthogonalization Recurrence", back: "$v_1 = u_1$; $v_k = u_k - \\sum_{j=1}^{k-1} \\frac{\\langle u_k, v_j\\rangle}{\\langle v_j, v_j\\rangle} v_j$; then normalize $e_k = \\frac{v_k}{\\|v_k\\|}$. Always preserves partial spans: $L(v_1,\\dots,v_k)=L(u_1,\\dots,u_k)$!" }
  ]
};
