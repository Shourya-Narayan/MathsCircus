/* MA101 Studio — Spatial Theorem Constellation (28 Core Nodes across Units I-VI)
 * Directed edges: from prerequisite theorem -> dependent theorem.
 * Coordinates live on a spacious 1560 x 920 blueprint canvas.
 */

window.MA101_CONSTELLATION = {
  units: [
    { id: "U1", name: "Unit I · Vector Spaces",           color: "#38bdf8", pages: "pp. 1–5" },
    { id: "U2", name: "Unit II · Matrices & LU",          color: "#818cf8", pages: "pp. 6–13" },
    { id: "U3", name: "Unit III · Sequences & Limits",    color: "#34d399", pages: "pp. 14–22" },
    { id: "U4", name: "Unit IV · Infinite Series",        color: "#fbbf24", pages: "pp. 23–30" },
    { id: "U5", name: "Unit V · Continuity & Diff.",      color: "#f472b6", pages: "pp. 31–35" },
    { id: "U6", name: "Unit VI · Inner Products",         color: "#a78bfa", pages: "pp. 36–38" }
  ],

  nodes: [
    // ==================== UNIT I: VECTOR SPACES (Left-Top Cluster) ====================
    {
      id: "vs_axioms", unit: "U1", x: 110, y: 120, short: "Vector Space", pages: "p. 1–2",
      title: "Vector Space Axioms & Zero Lemmas",
      kind: "Definition",
      statement: "A non-empty set $V$ over a field $\\mathbb{K} \\in \\{\\mathbb{R}, \\mathbb{C}\\}$ with addition $+:V\\times V\\to V$ and scalar multiplication $\\cdot:\\mathbb{K}\\times V\\to V$ satisfying the 8 axioms (associativity, $0\\in V$, additive inverses, commutativity, both distributivities, scalar associativity, $1\\cdot x=x$).",
      formula: "0\\cdot v = 0,\\quad \\alpha\\cdot 0 = 0 \\quad (\\forall v\\in V,\\, \\alpha\\in\\mathbb{K})",
      proof: [
        "Proof of $0\\cdot v = 0$: Write $(0+0)v = 0v \\implies 0v + 0v = 0v$. Adding $-(0v)$ to both sides yields $0v = 0$.",
        "Proof of $\\alpha\\cdot 0 = 0$: Write $\\alpha(0+0) = \\alpha 0 \\implies \\alpha 0 + \\alpha 0 = \\alpha 0 \\implies \\alpha 0 = 0$.",
        "Key examples: $\\mathbb{R}^n$, $M_{m\\times n}(\\mathbb{R})$, and polynomial spaces $P_n(\\mathbb{R})$."
      ],
      examNote: "Always check which field $\\mathbb{K}$ is specified and remember $0_\\mathbb{K} \\cdot v = 0_V$ follows directly from distributivity."
    },
    {
      id: "subspace_test", unit: "U1", x: 290, y: 95, short: "Subspace Test", pages: "p. 2",
      title: "Subspace Criterion (3-Step Lemma)",
      kind: "Lemma",
      statement: "A subset $U \\subseteq V$ is a subspace of $V$ if and only if: (i) $0 \\in U$, (ii) $x_1, x_2 \\in U \\implies x_1 + x_2 \\in U$, and (iii) $\\alpha \\in \\mathbb{K},\\, x \\in U \\implies \\alpha x \\in U$.",
      formula: "0 \\in U,\\quad x+y \\in U,\\quad \\alpha x \\in U",
      proof: [
        "All remaining vector space axioms (associativity, commutativity, distributivity) are inherited from $V$.",
        "Condition (iii) with $\\alpha = -1$ guarantees additive inverses $-x = (-1)x \\in U$.",
        "Quick disprove checklist: test $0 \\in U$ first, then negative scaling ($\\alpha = -1$), then sum of two simple vectors."
      ],
      viz: "gram",
      examNote: "To DISPROVE a subspace (like PS1-Q6), a single concrete counterexample beats a vague paragraph!"
    },
    {
      id: "subspace_ops", unit: "U1", x: 480, y: 72, short: "W₁∩W₂, W₁∪W₂, W₁+W₂", pages: "p. 2–3",
      title: "Intersection, Union & Sum of Subspaces",
      kind: "Theorem",
      statement: "If $W_1, W_2$ are subspaces of $V$: (1) $W_1 \\cap W_2$ is ALWAYS a subspace; (2) $W_1 + W_2 = \\{a+b : a\\in W_1, b\\in W_2\\}$ is ALWAYS a subspace; (3) $W_1 \\cup W_2$ is a subspace $\\iff W_1 \\subseteq W_2$ or $W_2 \\subseteq W_1$.",
      formula: "W_1 \\cup W_2 \\text{ subspace} \\iff W_1 \\subseteq W_2 \\text{ or } W_2 \\subseteq W_1",
      proof: [
        "Intersection: $0\\in W_1, W_2 \\implies 0\\in W_1\\cap W_2$; closure under $+$ and $\\alpha\\cdot$ holds in each subspace separately.",
        "Union ($\\Rightarrow$): Suppose $W_1 \\not\\subseteq W_2$ and $W_1\\cup W_2$ is a subspace. Pick $x \\in W_1 \\setminus W_2$ and arbitrary $y \\in W_2$. Then $x+y \\in W_1\\cup W_2$.",
        "If $x+y \\in W_2$, then $x = (x+y)-y \\in W_2$ (contradiction). Hence $x+y \\in W_1 \\implies y = (x+y)-x \\in W_1$. Thus $W_2 \\subseteq W_1$."
      ],
      viz: "gram",
      examNote: "Classic MA101 proof question! Also recall the Dimension Formula: $\\dim(W_1+W_2) = \\dim W_1 + \\dim W_2 - \\dim(W_1\\cap W_2)$."
    },
    {
      id: "span_li", unit: "U1", x: 315, y: 215, short: "Span & L.I. / L.D.", pages: "p. 3–4",
      title: "Linear Span & Linear Independence",
      kind: "Definition",
      statement: "The linear span $L(\\{v_1,\\dots,v_n\\}) = \\{\\sum \\alpha_i v_i : \\alpha_i \\in \\mathbb{K}\\}$ is always a subspace of $V$. Vectors $\\{v_1,\\dots,v_k\\}$ are linearly dependent (L.D.) if $\\exists \\alpha_i$ not all zero with $\\sum \\alpha_i v_i = 0$; otherwise linearly independent (L.I.).",
      formula: "\\alpha_1 v_1 + \\cdots + \\alpha_k v_k = 0 \\implies \\alpha_1 = \\cdots = \\alpha_k = 0 \\text{ (L.I.)}",
      proof: [
        "Span is a subspace: $0 = \\sum 0\\cdot v_i$, sums add coefficients $(\\alpha_i + \\beta_i)$, scaling multiplies by $\\lambda\\alpha_i$.",
        "To test L.I. in $\\mathbb{R}^n$ or $P_k(\\mathbb{R})$, write vectors as columns of a matrix $A$ and solve $A\\alpha = 0$ via row reduction."
      ],
      examNote: "In PS1-Q7(c), $\\{v_1+v_2, v_2+v_3, v_3+v_4, v_4+v_1\\}$ is ALWAYS L.D. because $(1,-1,1,-1)$ gives an alternating telescoping zero sum!"
    },
    {
      id: "basis_dim", unit: "U1", x: 510, y: 205, short: "Basis & Dimension", pages: "p. 4–5",
      title: "Basis, Unique Coordinates & Dimension Theorems",
      kind: "Theorem",
      statement: "$B = \\{v_1,\\dots,v_n\\}$ is a basis of $V$ iff $B$ is L.I. and $L(B) = V$. Every $v\\in V$ has UNIQUE coordinates in $B$. Any $m > n$ vectors are L.D.; every basis has the same size $\\dim(V)=n$; any $n$ L.I. vectors form a basis.",
      formula: "v = \\sum_{i=1}^n \\alpha_i v_i \\text{ uniquely};\\quad m > \\dim(V) \\implies \\text{L.D.}",
      proof: [
        "Uniqueness: If $v = \\sum \\alpha_i v_i = \\sum \\beta_i v_i$, then $\\sum (\\alpha_i - \\beta_i)v_i = 0 \\implies \\alpha_i = \\beta_i$ by L.I.",
        "Well-defined dim: If two bases have sizes $k > p$, the size-$k$ basis would be L.D. (contradiction); hence $k = p$.",
        "$n$ L.I. vectors span $V$: For any $v\\in V$, $\\{v_1,\\dots,v_n,v\\}$ has $n+1>n$ vectors so it is L.D. with $\\alpha_{n+1} \\neq 0$; solve for $v$."
      ],
      examNote: "Know standard dimensions cold: $\\dim(\\mathbb{R}^n)=n$, $\\dim(P_n)=n+1$, $\\dim(M_{m\\times n})=mn$, symmetric $n(n+1)/2$, skew $n(n-1)/2$."
    },

    // ==================== UNIT II: MATRICES, GAUSS-JORDAN & LU (Left-Bottom Cluster) ====================
    {
      id: "gauss_elim", unit: "U2", x: 115, y: 405, short: "Gauss Elimination", pages: "p. 6–7",
      title: "Systems AX = B, Row Operations & Solution Trichotomy",
      kind: "Theorem",
      statement: "Row operations T1 (swap), T2 (scale $\\alpha\\neq 0$), T3 (add $\\alpha R_j$ to $R_i$) reduce $[A\\mid B]$ to upper triangular form without changing the solution set. Every system $AX=B$ has 0, 1, or $\\infty$ solutions.",
      formula: "Au = B,\\, Av = B\\ (u\\neq v) \\implies W_\\alpha = u + \\alpha(u-v) \\text{ solves } AX=B\\ (\\forall \\alpha\\in\\mathbb{R})",
      proof: [
        "If $u \\neq v$ both solve $AX = B$, then $A(u - v) = B - B = 0$.",
        "For every $\\alpha \\in \\mathbb{R}$, $A(u + \\alpha(u-v)) = Au + \\alpha A(u-v) = B + 0 = B$, generating infinitely many distinct solutions.",
        "Observation: Homogeneous $AX = 0$ always has $X = 0$; any non-zero solution immediately implies infinitely many solutions."
      ],
      viz: "matrix",
      examNote: "In parameterized systems (PS1-Q1), row-reduce to $[0\\ 0\\ f(\\alpha) \\mid g(\\alpha)]$ first: $f(\\alpha)\\neq 0 \\implies$ unique; $f=0, g\\neq 0 \\implies$ none; $f=g=0 \\implies \\infty$."
    },
    {
      id: "ref_rref", unit: "U2", x: 295, y: 390, short: "REF & RREF", pages: "p. 8–10",
      title: "Row Echelon Form (REF) & Reduced Row Echelon Form (RREF)",
      kind: "Definition",
      statement: "A matrix is in REF if zero rows sit at the bottom and each leading entry (pivot) sits strictly to the right of the pivot above. It is in RREF if additionally every pivot is $1$ and is the ONLY non-zero entry in its column.",
      formula: "A \\xrightarrow{\\text{Gauss–Jordan}} \\text{RREF}(A)",
      proof: [
        "Gauss–Jordan reduction converts ANY matrix $A$ uniquely to RREF via elementary row operations.",
        "Non-zero rows of $\\text{REF}(A)$ form a basis of the row space; pivot columns of original $A$ form a basis of the column space."
      ],
      viz: "matrix",
      examNote: "Use RREF for both finding bases of $U+W$ (PS1-Q11) and inverting matrices (PS1-Q3, Q4, Q5)."
    },
    {
      id: "elem_matrices", unit: "U2", x: 295, y: 535, short: "Elementary Matrices", pages: "p. 8–11",
      title: "Elementary Matrices & Invertibility Theorem",
      kind: "Theorem",
      statement: "The 3 elementary matrices $E_i(\\alpha)$ (scale), $E_{ij}$ (swap), $E_{ij}(\\alpha)$ (row-add) are all invertible with inverses $E_i(1/\\alpha)$, $E_{ij}$, $E_{ij}(-\\alpha)$. Pre-multiplication performs row ops; post-multiplication performs column ops. Every invertible matrix is a product of elementary matrices.",
      formula: "(E_i(\\alpha))^{-1} = E_i(1/\\alpha),\\quad E_{ij}^{-1} = E_{ij},\\quad (E_{ij}(\\alpha))^{-1} = E_{ij}(-\\alpha)",
      proof: [
        "Any $m\\times n$ matrix $A$ reduces via row & column ops to $\\begin{pmatrix}I_r & 0\\\\0 & 0\\end{pmatrix}$: $M_k\\cdots M_1 A P_1\\cdots P_m = \\text{diag}(I_r, 0)$.",
        "If $A$ is invertible ($n\\times n$), rank $r=n$, giving $A = M_1^{-1}\\cdots M_k^{-1} P_m^{-1}\\cdots P_1^{-1}$ — a product of elementary matrices.",
        "Also $(AB)^{-1} = B^{-1}A^{-1}$ (shoes-and-socks rule) and inverse of an invertible matrix is unique: $B = BI = B(AC) = (BA)C = C$."
      ],
      viz: "matrix",
      examNote: "Careful with post-multiplication T3: $AE_{ij}(\\alpha)$ adds $\\alpha$ times column $i$ to column $j$ (opposite index order from row ops!)."
    },
    {
      id: "gauss_jordan_inv", unit: "U2", x: 500, y: 460, short: "Gauss–Jordan A⁻¹", pages: "p. 11",
      title: "Gauss–Jordan Method to Compute A⁻¹",
      kind: "Algorithm",
      statement: "Form $[A \\mid I_n]$ and apply elementary row operations until the left block becomes $I_n$. Then the right block is $A^{-1}$: $[A \\mid I_n] \\longrightarrow [I_n \\mid A^{-1}]$.",
      formula: "M_k\\cdots M_1 [A \\mid I_n] = [M_k\\cdots M_1 A \\mid M_k\\cdots M_1] = [I_n \\mid A^{-1}]",
      proof: [
        "If $A$ is invertible, there exist elementary matrices $M_1,\\dots,M_k$ reducing $A$ to $I_n$, so $M_k\\cdots M_1 A = I_n$.",
        "Multiplying on the right by $A^{-1}$ shows $M_k\\cdots M_1 = A^{-1}$. Applying those exact row ops to $I_n$ simultaneously produces $A^{-1}$."
      ],
      viz: "matrix",
      examNote: "Always verify $A \\cdot A^{-1} = I$ on your scratch paper — one quick matrix multiply catches 100% of arithmetic slips!"
    },
    {
      id: "lu_decomp", unit: "U2", x: 500, y: 585, short: "LU Decomposition", pages: "p. 11–13",
      title: "LU Factorization via T3 Operations",
      kind: "Algorithm",
      statement: "If $A$ reduces to upper triangular $U$ using ONLY T3 row additions $E_{ij}(-m_{ij})$ below pivots, then $A = LU$ where $L$ is unit lower triangular with multiplier $m_{ij}$ placed directly at entry $(i, j)$.",
      formula: "A = LU \\implies LY = B \\text{ (forward)},\\quad UX = Y \\text{ (backward)}",
      proof: [
        "If $E_k\\cdots E_1 A = U$ where each $E_t = E_{i_t j_t}(-\\alpha_t)$ with $i_t > j_t$, then $A = E_1^{-1}\\cdots E_k^{-1} U = L U$.",
        "Because row operations proceed top-to-bottom left-to-right, the inverse product $E_{21}(l_{21})E_{31}(l_{31})E_{32}(l_{32})$ simply places each $l_{ij}$ into position $(i,j)$ of $L$!",
        "Solving $AX = B$: substitute $UX = Y$, solve $LY = B$ forward, then $UX = Y$ backward."
      ],
      viz: "matrix",
      examNote: "Remember: if $R_i \\leftarrow R_i - m R_j$, the entry in $L$ is $+m$ (opposite sign of the row operation!)."
    },

    // ==================== UNIT VI: INNER PRODUCT SPACES (Bottom-Left/Center Bridge) ====================
    {
      id: "inner_product", unit: "U6", x: 165, y: 745, short: "Inner Product & Norm", pages: "p. 36–37",
      title: "Inner Product Space, Conjugate Symmetry & Norm",
      kind: "Definition",
      statement: "An inner product $\\langle \\cdot,\\cdot\\rangle : V\\times V \\to \\mathbb{K}$ satisfies: (i) Positive definiteness ($\\langle x,x\\rangle \\ge 0$, $=0\\iff x=0$), (ii) Linearity in 1st slot, (iii) Conjugate symmetry $\\langle x,y\\rangle = \\overline{\\langle y,x\\rangle}$. The norm is $\\|v\\| = \\sqrt{\\langle v,v\\rangle}$.",
      formula: "\\langle x, \\alpha y\\rangle = \\bar{\\alpha}\\langle x,y\\rangle,\\quad \\|v\\| = \\sqrt{\\langle v,v\\rangle}",
      proof: [
        "Standard on $\\mathbb{R}^n$: $\\langle a,b\\rangle = \\sum_{i=1}^n a_i b_i$.",
        "Standard on $\\mathbb{C}^n$: $\\langle a,b\\rangle = \\sum_{i=1}^n a_i \\overline{b_i}$ (conjugate on 2nd slot ensures $\\langle x,x\\rangle = \\sum |x_i|^2 \\ge 0$).",
        "Conjugate linearity in 2nd slot: $\\langle x, \\alpha y\\rangle = \\overline{\\langle \\alpha y, x\\rangle} = \\overline{\\alpha\\langle y,x\\rangle} = \\bar{\\alpha}\\langle x,y\\rangle$."
      ],
      viz: "gram",
      examNote: "Never forget the complex conjugate bar $\\bar{\\alpha}$ when pulling scalars out of the SECOND coordinate in $\\mathbb{C}^n$!"
    },
    {
      id: "gram_schmidt", unit: "U6", x: 425, y: 745, short: "Gram–Schmidt", pages: "p. 37–38",
      title: "Orthogonal Sets & Gram–Schmidt Orthogonalization",
      kind: "Algorithm",
      statement: "Vectors $v_1, v_2$ are orthogonal iff $\\langle v_1, v_2\\rangle = 0$. Given L.I. $\\{u_1,\\dots,u_n\\}$, Gram–Schmidt builds an orthogonal set $\\{v_1,\\dots,v_n\\}$ with the exact same span.",
      formula: "v_1 = u_1,\\quad v_k = u_k - \\sum_{r=1}^{k-1} \\frac{\\langle u_k, v_r\\rangle}{\\langle v_r, v_r\\rangle} v_r",
      proof: [
        "Check Step 2 orthogonality: $\\langle v_1, v_2\\rangle = \\langle v_1, u_2 - \\alpha v_1\\rangle = \\langle v_1, u_2\\rangle - \\bar{\\alpha}\\langle v_1, v_1\\rangle = \\langle v_1, u_2\\rangle - \\overline{\\langle u_2, v_1\\rangle} = 0$.",
        "Worked notes example (p. 38): $\\{(1,1,0),(1,0,1),(0,1,1)\\} \\longrightarrow \\{(1,1,0),\\, (\\frac{1}{2},-\\frac{1}{2},1),\\, (-\\frac{2}{3},\\frac{2}{3},\\frac{2}{3})\\}$.",
        "To make the set ORTHONORMAL, divide each $v_k$ by $\\|v_k\\|$ at the end."
      ],
      viz: "gram",
      examNote: "Always check $\\langle v_i, v_j\\rangle = 0$ for all $i < j$ after finishing Step 3 — instant 100% error detection!"
    },

    // ==================== UNIT III: REAL ANALYSIS — TOPOLOGY & SEQUENCES (Center-Top) ====================
    {
      id: "open_closed", unit: "U3", x: 740, y: 90, short: "Neighbourhood & Open Sets", pages: "p. 14",
      title: "Intervals, Neighbourhoods, Open & Closed Sets",
      kind: "Definition",
      statement: "$G\\subseteq\\mathbb{R}$ is a neighbourhood of $x\\in G$ if $\\exists\\varepsilon>0$ with $(x-\\varepsilon, x+\\varepsilon) \\subseteq G$. A set $A$ is OPEN if it is a neighbourhood of every $x\\in A$. A set is CLOSED iff its complement $\\mathbb{R}\\setminus A$ is open.",
      formula: "(x-\\varepsilon, x+\\varepsilon) \\subseteq G;\\quad \\bigcap_{n=2}^\\infty (-\\tfrac{1}{n}, 1+\\tfrac{1}{n}) = [0,1]",
      proof: [
        "$(0,2)$ is open: for any $x\\in(0,2)$, choose $\\varepsilon = \\frac{1}{2}\\min\\{x, 2-x\\} > 0$, then $(x-\\varepsilon,x+\\varepsilon)\\subseteq(0,2)$.",
        "$[0,2]$ is NOT open because $0\\in[0,2]$ has no $(-\\varepsilon, \\varepsilon)\\subseteq [0,2]$.",
        "Crucial PS2-Q1 pathology: arbitrary intersection of open sets need NOT be open; arbitrary union of closed sets need NOT be closed!"
      ],
      viz: "topology",
      examNote: "Finite intersections of open sets ARE open, and arbitrary unions of open sets ARE open — PS2-Q1 tests why 'finite' matters!"
    },
    {
      id: "archimedean", unit: "U3", x: 740, y: 215, short: "Archimedean Property", pages: "p. 15",
      title: "Archimedean Property & lim(1/n) = 0",
      kind: "Lemma",
      statement: "For any $x > 0$ and $y \\in \\mathbb{R}$, $\\exists m \\in \\mathbb{N}$ such that $mx > y$. Consequently, for every $\\varepsilon > 0$, $\\exists M\\in\\mathbb{N}$ with $\\frac{1}{M} < \\varepsilon$, proving $\\lim_{n\\to\\infty} \\frac{1}{n} = 0$.",
      formula: "\\forall \\varepsilon > 0,\\ \\exists M\\in\\mathbb{N} : M\\varepsilon > 1 \\implies \\frac{1}{n} \\le \\frac{1}{M} < \\varepsilon\\ (n \\ge M)",
      proof: [
        "Given $\\varepsilon > 0$, apply Archimedean property to $x = \\varepsilon > 0, y = 1$ to get $M \\in \\mathbb{N}$ with $M\\varepsilon > 1$.",
        "Then for all $n \\ge M$: $|\\frac{1}{n} - 0| = \\frac{1}{n} \\le \\frac{1}{M} < \\varepsilon$. Hence $1/n \\to 0$."
      ],
      viz: "seq",
      examNote: "Every $\\varepsilon$-$M$ limit proof in MA101 boils down to using the Archimedean property to pick $M > \\text{expression}(\\varepsilon)$."
    },
    {
      id: "seq_conv", unit: "U3", x: 930, y: 155, short: "ε-M Convergence", pages: "p. 15–17",
      title: "Convergent Sequence, Uniqueness, Boundedness & Limit Algebra",
      kind: "Theorem",
      statement: "$x_n \\to L$ iff $\\forall \\varepsilon>0,\\, \\exists M\\in\\mathbb{N}$ such that $|x_n - L| < \\varepsilon$ whenever $n \\ge M$. Every convergent sequence has a UNIQUE limit, is BOUNDED, and respects $+, -, \\cdot, /$ (if denominator limit $\\neq 0$).",
      formula: "|C_1 - C_2| \\le |x_n - C_1| + |x_n - C_2| < \\frac{\\varepsilon}{2} + \\frac{\\varepsilon}{2} = \\varepsilon",
      proof: [
        "Uniqueness: Take $\\varepsilon/2$ for both $C_1, C_2$, set $M = \\max\\{M_1,M_2\\}$. Triangle inequality gives $|C_1-C_2|<\\varepsilon$ for all $\\varepsilon>0$, so $C_1=C_2$.",
        "Boundedness: Take $\\varepsilon=1 \\implies |x_n| \\le 1+|L|$ for $n\\ge N$. Set $X = \\max\\{|x_1|,\\dots,|x_N|, 1+|L|\\}$, then $|x_n|\\le X\\ \\forall n$."
      ],
      viz: "seq",
      examNote: "The $\\varepsilon/2 + \\varepsilon/2$ trick and the $\\varepsilon=1$ boundedness trick are two of the most tested 5-mark proofs!"
    },
    {
      id: "mct_bw", unit: "U3", x: 930, y: 295, short: "MCT & Bolzano–Weierstrass", pages: "PS2 Q4, Q7",
      title: "Monotone Convergence Theorem & Bolzano–Weierstrass",
      kind: "Theorem",
      statement: "(MCT) A monotone sequence converges $\\iff$ it is bounded. (Bolzano–Weierstrass) Every bounded sequence of real numbers possesses at least one convergent subsequence.",
      formula: "\\text{Monotone + Bounded} \\iff \\text{Convergent};\\quad \\text{Bounded} \\implies \\exists \\text{ conv. subseq.}",
      proof: [
        "MCT ($\\Leftarrow$): If $x_n$ is increasing & bounded above, $L = \\sup\\{x_n\\}$ exists by Completeness. For $\\varepsilon>0$, $\\exists M$ with $L-\\varepsilon < x_M \\le x_n \\le L \\ (n\\ge M)$, so $x_n \\to L$.",
        "Bolzano–Weierstrass (Nested Bisection): Place all $x_n \\in [a_1, b_1]$. Repeatedly bisect and pick a half containing infinitely many terms, choosing $x_{n_k} \\in [a_k, b_k]$ with $n_1 < n_2 < \\cdots$. Since $b_k - a_k = (b_1-a_1)/2^{k-1} \\to 0$, $x_{n_k} \\to c$."
      ],
      viz: "seq",
      examNote: "Both MCT (PS2-Q4) and Bolzano–Weierstrass (PS2-Q7) are guaranteed long-proof exam candidates!"
    },
    {
      id: "cauchy_seq", unit: "U3", x: 1125, y: 120, short: "Cauchy Criterion", pages: "p. 17",
      title: "Cauchy Sequences & Completeness Criterion",
      kind: "Theorem",
      statement: "$\\{x_n\\}$ is Cauchy iff $\\forall \\varepsilon>0,\\, \\exists H\\in\\mathbb{N}$ such that $|x_m - x_n| < \\varepsilon$ for all $m,n \\ge H$. In $\\mathbb{R}$, a sequence converges $\\iff$ it is Cauchy.",
      formula: "|x_m - x_n| < \\varepsilon \\quad (\\forall m, n \\ge H)",
      proof: [
        "($\\Rightarrow$) If $x_n \\to L$, choose $H$ with $|x_n - L| < \\varepsilon/2$; then $|x_m - x_n| \\le |x_m-L| + |x_n-L| < \\varepsilon$.",
        "($\\Leftarrow$) Every Cauchy sequence is bounded (take $\\varepsilon=1$), hence has a convergent subsequence $x_{n_k} \\to L$ (Bolzano–Weierstrass), which pulls the entire Cauchy sequence to $L$."
      ],
      viz: "seq",
      examNote: "Cauchy Criterion lets you prove convergence WITHOUT knowing the limit $L$ in advance (vital for Series!)."
    },
    {
      id: "squeeze", unit: "U3", x: 760, y: 360, short: "Squeeze Theorem", pages: "p. 18–20",
      title: "Squeeze (Sandwich) Theorem & aⁿ → 0",
      kind: "Theorem",
      statement: "If $x_n \\le y_n \\le z_n$ eventually and $\\lim x_n = \\lim z_n = \\alpha$, then $\\lim y_n = \\alpha$. Used to prove $\\lim \\frac{\\cos n\\pi}{1+n^2} = 0$, $\\lim \\frac{\\sin n}{n^2} = 0$, and $\\lim a^n = 0$ for $|a|<1$.",
      formula: "x_n \\le y_n \\le z_n,\\ \\lim x_n = \\lim z_n = \\alpha \\implies \\lim y_n = \\alpha",
      proof: [
        "For $|a| < 1$ ($a\\neq 0$), write $\\frac{1}{|a|} = 1+h$ ($h>0$). By Binomial Theorem, $(1+h)^n > nh$.",
        "Hence $0 \\le |a^n| = \\frac{1}{(1+h)^n} < \\frac{1}{nh} \\to 0$. By Squeeze Theorem, $a^n \\to 0$."
      ],
      viz: "seq",
      examNote: "Also powers PS2-Q3(c) ($0 < n!/n^n \\le 1/n \\to 0$) and PS2-Q15 ($|x\\lfloor 1/x\\rfloor - 1| < |x| \\to 0$)!"
    },
    {
      id: "cft_cst", unit: "U3", x: 965, y: 425, short: "CFT, CST & Limit e", pages: "p. 18–22",
      title: "Cauchy's 1st & 2nd Limit Theorems + lim(1+1/n)ⁿ = e",
      kind: "Theorem",
      statement: "(CFT) If $x_n \\to x$, then $\\frac{x_1+\\cdots+x_n}{n} \\to x$. (CST) If $x_n > 0$ and $x_n \\to \\alpha$ (or $\\frac{x_{n+1}}{x_n} \\to \\alpha$), then $(x_1\\cdots x_n)^{1/n} \\to \\alpha$ (and $x_n^{1/n} \\to \\alpha$). Also $\\lim(1+1/n)^n = e$ and $\\lim \\frac{n}{(n!)^{1/n}} = e$.",
      formula: "\\lim \\frac{x_1+\\cdots+x_n}{n} = \\lim x_n,\\quad \\lim \\frac{x_{n+1}}{x_n} = L \\implies \\lim x_n^{1/n} = L",
      proof: [
        "CST Ratio Corollary: Set $y_1 = x_1$, $y_n = x_n/x_{n-1}$. Telescoping product $y_1\\cdots y_n = x_n$, so $(x_n)^{1/n} = (y_1\\cdots y_n)^{1/n} \\to \\alpha$.",
        "Application to $n/(n!)^{1/n}$: Let $a_n = n^n/n!$. Then $a_{n+1}/a_n = (1+1/n)^n \\to e \\implies a_n^{1/n} = n/(n!)^{1/n} \\to e$."
      ],
      viz: "seq",
      examNote: "PS2-Q6 combines BOTH theorems in two lines: CST gives $(k^k/k!)^{1/k} \\to e$, then CFT averages it to $e$!"
    },

    // ==================== UNIT IV: INFINITE SERIES (Center-Bottom) ====================
    {
      id: "series_def", unit: "U4", x: 1135, y: 270, short: "Series, Geom & Harmonic", pages: "p. 23–24",
      title: "Partial Sums, Geometric Series & Harmonic Divergence",
      kind: "Theorem",
      statement: "Series $\\sum x_n$ converges to $L$ iff partial sums $S_n = \\sum_{i=1}^n x_i \\to L$. Geometric series $\\sum_{n=0}^\\infty a^n = \\frac{1}{1-a}$ iff $|a|<1$. Harmonic series $\\sum \\frac{1}{n}$ DIVERGES.",
      formula: "\\sum_{n=0}^\\infty a^n = \\frac{1}{1-a}\\ (|a|<1),\\quad S_{2^m} \\ge 1 + \\frac{m}{2} \\to \\infty",
      proof: [
        "Geometric: $S_n(1-a) = 1 - a^{n+1} \\implies S_n = \\frac{1}{1-a} - \\frac{a^{n+1}}{1-a} \\to \\frac{1}{1-a}$ since $a^{n+1}\\to 0$.",
        "Harmonic divergence (dyadic grouping): Group $S_{2^m} = 1 + \\frac{1}{2} + (\\frac{1}{3}+\\frac{1}{4}) + (\\frac{1}{5}+\\cdots+\\frac{1}{8}) + \\cdots \\ge 1 + \\frac{m}{2} \\to \\infty$."
      ],
      viz: "seq",
      examNote: "Harmonic series is the #1 counterexample to the false converse '$x_n \\to 0 \\implies \\sum x_n$ converges'!"
    },
    {
      id: "nth_term_cauchy", unit: "U4", x: 1325, y: 215, short: "Cauchy & nth-Term Test", pages: "p. 24–25",
      title: "Cauchy Criterion for Series & n-th Term Divergence Test",
      kind: "Theorem",
      statement: "$\\sum x_n$ converges $\\iff \\forall\\varepsilon>0,\\, \\exists M : |x_{n+1}+\\cdots+x_m| < \\varepsilon$ ($m>n\\ge M$). Taking $m=n+1$ gives the n-th Term Test: if $\\sum x_n$ converges, then $\\lim x_n = 0$ (contrapositive: $x_n \\not\\to 0 \\implies$ diverges!).",
      formula: "\\sum x_n \\text{ converges} \\implies \\lim_{n\\to\\infty} x_n = 0 \\quad (\\text{converse FALSE!})",
      proof: [
        "Apply Cauchy sequence criterion directly to partial sums $S_m - S_n = x_{n+1} + \\cdots + x_m$.",
        "Setting $m = n+1$ gives $|x_{n+1}| < \\varepsilon$ for all $n \\ge M$, so $x_n \\to 0$."
      ],
      viz: "seq",
      examNote: "ALWAYS check $\\lim x_n = 0$ FIRST! It kills PS2-Q10(c) and Case 1 of PS2-Q12 instantly."
    },
    {
      id: "comp_lct", unit: "U4", x: 1125, y: 420, short: "Comparison & LCT", pages: "p. 25–27",
      title: "Comparison Test & Limit Comparison Test (LCT)",
      kind: "Theorem",
      statement: "(Comparison) If $0 \\le x_n \\le y_n$ eventually: $\\sum y_n$ conv $\\implies \\sum x_n$ conv; $\\sum x_n$ div $\\implies \\sum y_n$ div. (LCT) For $x_n, y_n > 0$ with $r = \\lim x_n/y_n$: if $0 < r < \\infty$, both behave identically; if $r=0$ and $\\sum y_n$ conv, $\\sum x_n$ conv.",
      formula: "r = \\lim_{n\\to\\infty} \\frac{x_n}{y_n} \\in (0,\\infty) \\implies \\sum x_n \\text{ conv} \\iff \\sum y_n \\text{ conv}",
      proof: [
        "Example (p. 25): $\\frac{1}{n!} < (\\frac{1}{2})^{n-1}$ ($n\\ge 3$) proves $\\sum \\frac{1}{n!}$ converges by Comparison with geometric series.",
        "Example (p. 26): $\\sum \\frac{2n+1}{(n+1)^2}$ compared via LCT with $y_n = \\frac{1}{n}$ gives $r = 2 \\neq 0 \\implies$ diverges."
      ],
      viz: "seq",
      examNote: "For rational functions $P(n)/Q(n)$, pick benchmark $y_n = 1/n^{\\deg Q - \\deg P}$ for LCT!"
    },
    {
      id: "p_series", unit: "U4", x: 1320, y: 375, short: "p-Series Theorem", pages: "p. 27–28",
      title: "p-Series Convergence Theorem (∑ 1/nᵖ)",
      kind: "Theorem",
      statement: "The $p$-series $\\sum_{n=1}^\\infty \\frac{1}{n^p}$ ($p \\in \\mathbb{R}$) CONVERGES if $p > 1$ and DIVERGES if $p \\le 1$.",
      formula: "\\sum_{n=1}^\\infty \\frac{1}{n^p} \\text{ converges} \\iff p > 1",
      proof: [
        "Case $p < 0$: $1/n^p = n^{-p} \\to \\infty \\neq 0 \\implies$ diverges by n-th term test.",
        "Case $0 \\le p \\le 1$: $1/n^p \\ge 1/n$; since $\\sum 1/n$ diverges, diverges by Comparison Test.",
        "Case $p > 1$: Group $S_{2^m - 1} = 1 + (\\frac{1}{2^p}+\\frac{1}{3^p}) + (\\frac{1}{4^p}+\\cdots+\\frac{1}{7^p}) + \\cdots \\le \\sum_{k=0}^{m-1} (\\frac{1}{2^{p-1}})^k < \\frac{1}{1-2^{1-p}}$ (geometric with $|a| = 2^{1-p} < 1$). Increasing & bounded above $\\implies$ converges!"
      ],
      viz: "seq",
      examNote: "PS2-Q9 asks for this EXACT 3-case proof! Memorize all three cases cleanly."
    },
    {
      id: "abs_alt", unit: "U4", x: 1125, y: 565, short: "Abs / Cond / Leibniz", pages: "p. 28 & PS2 Q10",
      title: "Absolute vs Conditional Convergence & Leibniz Test",
      kind: "Theorem",
      statement: "$\\sum a_n$ is absolutely convergent if $\\sum |a_n|$ converges. Every absolutely convergent series is convergent. (Leibniz Alternating Test) If $b_n > 0$ decreases monotonically to $0$, then $\\sum (-1)^n b_n$ converges (conditionally if $\\sum b_n$ diverges).",
      formula: "\\sum |a_n| \\text{ conv} \\implies \\sum a_n \\text{ conv};\\quad b_n \\downarrow 0 \\implies \\sum (-1)^n b_n \\text{ conv}",
      proof: [
        "Absolute $\\implies$ Convergent: By triangle inequality, $|a_{n+1}+\\cdots+a_m| \\le |a_{n+1}|+\\cdots+|a_m| < \\varepsilon$ (Cauchy Criterion!).",
        "Example: $\\sum (-1)^n/n^2$ is absolutely convergent ($p=2>1$); $\\sum (-1)^n(e^{1/n}-1)$ is conditionally convergent (PS2-Q10b)."
      ],
      viz: "seq",
      examNote: "For PS2-Q10 classification, test in order: (1) $a_n \\to 0$? (2) $\\sum |a_n|$ converges? (3) Alternating $b_n \\downarrow 0$?"
    },
    {
      id: "ratio_root", unit: "U4", x: 1335, y: 525, short: "Ratio & Root Tests", pages: "p. 28–30",
      title: "D'Alembert Ratio Test & Cauchy Root Test",
      kind: "Theorem",
      statement: "Let $\\rho = \\lim |a_{n+1}/a_n|$ (Ratio) or $\\rho = \\lim |a_n|^{1/n}$ (Root). Then: (a) $\\rho < 1 \\implies$ absolutely convergent; (b) $\\rho > 1 \\implies$ divergent; (c) $\\rho = 1 \\implies$ INCONCLUSIVE.",
      formula: "\\rho = \\lim \\left|\\frac{a_{n+1}}{a_n}\\right| \\text{ or } \\lim |a_n|^{1/n}:\\quad \\rho<1 \\text{ conv},\\ \\rho>1 \\text{ div}",
      proof: [
        "Ratio Test excels with factorials $n!$ and exponentials $c^n$ (PS2-Q8a, Q8c).",
        "Root Test excels with $n$-th or $n^2$-th powers like $(n/(n+1))^{n^2}$ (PS2-Q8b) and $n^2/2^n$ (using $n^{1/n} \\to 1$)."
      ],
      viz: "seq",
      examNote: "Never use Ratio/Root on pure $p$-series or rational functions — they ALWAYS give $\\rho = 1$ (inconclusive)!"
    },

    // ==================== UNIT V: FUNCTIONS, CONTINUITY & DIFFERENTIABILITY (Bottom-Right) ====================
    {
      id: "cont_eps_delta", unit: "U5", x: 750, y: 615, short: "ε-δ Continuity", pages: "p. 31",
      title: "Continuity at a Point (ε–δ Definition)",
      kind: "Definition",
      statement: "$f: A \\to \\mathbb{R}$ is continuous at $c \\in A$ iff $\\forall \\varepsilon > 0,\\, \\exists \\delta(\\varepsilon) > 0$ such that $|f(x) - f(c)| < \\varepsilon$ whenever $|x - c| < \\delta$ ($x \\in A$). $f$ is continuous on $A$ if continuous at every $c \\in A$.",
      formula: "\\forall\\varepsilon>0,\\ \\exists\\delta>0 : |x-c|<\\delta \\implies |f(x)-f(c)|<\\varepsilon",
      proof: [
        "Notice $\\delta$ may depend on both $\\varepsilon$ and the point $c$.",
        "At isolated points or boundary endpoints of domain $A$, only $x \\in A$ are tested (one-sided limits at endpoints)."
      ],
      viz: "cont",
      examNote: "For piecewise or floor functions (PS2-Q16), check Left-Hand Limit = Right-Hand Limit = $f(c)$ at every seam point!"
    },
    {
      id: "seq_criterion", unit: "U5", x: 935, y: 665, short: "Sequential Criterion", pages: "p. 31–33",
      title: "Sequential Criterion for Continuity (Full Iff Proof)",
      kind: "Theorem",
      statement: "$f: A \\to \\mathbb{R}$ is continuous at $c\\in A$ $\\iff$ for EVERY sequence $\\{x_n\\}$ in $A$ with $x_n \\to c$, we have $f(x_n) \\to f(c)$.",
      formula: "f \\text{ cont. at } c \\iff \\big(x_n \\to c \\implies f(x_n) \\to f(c)\\big)",
      proof: [
        "($\\Rightarrow$) Given $\\varepsilon>0$, $\\exists\\delta>0$ from continuity. Since $x_n\\to c$, $\\exists N$ with $|x_n-c|<\\delta$ ($n\\ge N$), so $|f(x_n)-f(c)|<\\varepsilon$.",
        "($\\Leftarrow$) Contrapositive/contradiction: if not continuous, $\\exists\\varepsilon_0>0$ so for $\\delta = 1/n$, $\\exists x_n$ with $|x_n-c|<1/n$ yet $|f(x_n)-f(c)|\\ge\\varepsilon_0$. Thus $x_n\\to c$ but $f(x_n)\\not\\to f(c)$!",
        "Disproving continuity: exhibit ONE sequence $x_n \\to c$ with $f(x_n) \\not\\to f(c)$ (e.g. $x_n = \\frac{1}{2n\\pi+\\pi/2}$ for $\\sin(1/x)$, or rational vs irrational sequences for Dirichlet / PS2-Q13)."
      ],
      viz: "cont",
      examNote: "Sequential Criterion is your #1 weapon for DISPROVING continuity (sin(1/x), Dirichlet, PS2-Q13)!"
    },
    {
      id: "diff_thm", unit: "U5", x: 1145, y: 740, short: "Differentiability ⇒ Cont.", pages: "p. 33–35",
      title: "Differentiability, Non-Diff Examples & Diff ⇒ Cont. Proof",
      kind: "Theorem",
      statement: "$f$ is differentiable at $c$ if $f'(c) = \\lim_{h\\to 0} \\frac{f(c+h)-f(c)}{h}$ exists finitely. Theorem: If $f$ is differentiable at $c$, then $f$ is continuous at $c$ (converse FALSE: $|x|$, $x\\sin(1/x)$).",
      formula: "f(c+h)-f(c) = h\\cdot\\frac{f(c+h)-f(c)}{h} \\xrightarrow{h\\to 0} 0\\cdot f'(c) = 0",
      proof: [
        "Differentiable $\\implies$ Continuous: For $h \\neq 0$, write $f(c+h)-f(c) = h\\cdot\\frac{f(c+h)-f(c)}{h}$. Taking $h\\to 0$ gives $0\\cdot f'(c) = 0 \\implies \\lim_{h\\to 0} f(c+h) = f(c)$.",
        "$|x|$ at $0$: RHD $= 1 \\neq -1 =$ LHD (not differentiable, yet continuous).",
        "$x\\sin(1/x)$ at $0$: quotient $\\sin(1/h)$ oscillates ($h_n = \\frac{1}{2n\\pi \\pm \\pi/2}$ give $\\pm 1$) — continuous, NOT differentiable!",
        "$x^2\\sin(1/x)$ at $0$: differentiable ($f'(0)=0$), yet $f'(x) = 2x\\sin(1/x) - \\cos(1/x)$ is DISCONTINUOUS at $0$ (PS2-Q22)!"
      ],
      viz: "cont",
      examNote: "Memorize the hierarchy ladder: $x^n\\sin(1/x)$ at $0$: $n=0$ discontinuous; $n=1$ continuous not diff; $n=2$ diff with discontinuous $f'$; $n=3$ continuously differentiable ($C^1$)!"
    }
  ],

  edges: [
    // Unit I
    { from: "vs_axioms", to: "subspace_test" },
    { from: "subspace_test", to: "subspace_ops" },
    { from: "subspace_test", to: "span_li" },
    { from: "span_li", to: "basis_dim" },
    { from: "subspace_ops", to: "basis_dim" },
    // Unit I -> II & VI bridges
    { from: "vs_axioms", to: "inner_product" },
    { from: "basis_dim", to: "gram_schmidt" },
    { from: "inner_product", to: "gram_schmidt" },
    { from: "span_li", to: "gauss_elim" },
    // Unit II
    { from: "gauss_elim", to: "ref_rref" },
    { from: "gauss_elim", to: "elem_matrices" },
    { from: "ref_rref", to: "gauss_jordan_inv" },
    { from: "elem_matrices", to: "gauss_jordan_inv" },
    { from: "elem_matrices", to: "lu_decomp" },
    { from: "ref_rref", to: "basis_dim" },
    // Unit III
    { from: "open_closed", to: "seq_conv" },
    { from: "archimedean", to: "seq_conv" },
    { from: "archimedean", to: "squeeze" },
    { from: "seq_conv", to: "mct_bw" },
    { from: "seq_conv", to: "cauchy_seq" },
    { from: "mct_bw", to: "cauchy_seq" },
    { from: "seq_conv", to: "squeeze" },
    { from: "squeeze", to: "cft_cst" },
    { from: "mct_bw", to: "cft_cst" },
    // Unit III -> IV
    { from: "seq_conv", to: "series_def" },
    { from: "squeeze", to: "series_def" },
    { from: "cauchy_seq", to: "nth_term_cauchy" },
    { from: "series_def", to: "nth_term_cauchy" },
    { from: "series_def", to: "comp_lct" },
    { from: "nth_term_cauchy", to: "comp_lct" },
    { from: "comp_lct", to: "p_series" },
    { from: "mct_bw", to: "p_series" },
    { from: "nth_term_cauchy", to: "abs_alt" },
    { from: "comp_lct", to: "abs_alt" },
    { from: "p_series", to: "abs_alt" },
    { from: "abs_alt", to: "ratio_root" },
    { from: "cft_cst", to: "ratio_root" },
    { from: "p_series", to: "ratio_root" },
    // Unit III -> V
    { from: "open_closed", to: "cont_eps_delta" },
    { from: "cont_eps_delta", to: "seq_criterion" },
    { from: "seq_conv", to: "seq_criterion" },
    { from: "squeeze", to: "seq_criterion" },
    { from: "seq_criterion", to: "diff_thm" },
    { from: "cont_eps_delta", to: "diff_thm" }
  ]
};
