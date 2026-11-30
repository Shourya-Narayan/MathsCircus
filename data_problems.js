/* MA101 Studio — Complete Verified Step-by-Step Solutions
 * PS1: Linear Algebra (15 Problems)
 * PS2: Real Analysis (23 Problems)
 * HW:  Unsolved Lecture Notes Exercises (3 Problems)
 * Total: 41 Problems, each wired to its exact Theorem Constellation dependencies.
 */

window.MA101_PROBLEMS = [
  // =========================================================================
  // PROBLEM SET 1 — LINEAR ALGEBRA (15 PROBLEMS)
  // =========================================================================
  {
    id: "ps1_01", set: "PS1", num: "PS1 · Q1", unit: "U2", difficulty: "Medium",
    title: "Parameterized Linear System (α Trichotomy & Complete Solution Set)",
    nodes: ["gauss_elim", "ref_rref"],
    viz: { tab: "matrix", preset: "ps1_q1" },
    statement: "Consider $x + 2y - 3z = 4$,\\; $3x - y + 5z = 2$,\\; $4x + y + (\\alpha^2 - 14)z = \\alpha + 2$ over $\\mathbb{R}$. Determine all $\\alpha$ giving (i) a unique solution, (ii) no solution, and (iii) infinitely many solutions, and find the complete solution set in case (iii).",
    hint: "Form $[A\\mid B]$ and eliminate column 1 using $R_2 - 3R_1$ and $R_3 - 4R_1$, then notice $R_3 - R_2$ directly zeros out column 2!",
    steps: [
      "Write the augmented matrix $[A\\mid B] = \\begin{pmatrix} 1 & 2 & -3 & 4 \\\\ 3 & -1 & 5 & 2 \\\\ 4 & 1 & \\alpha^2-14 & \\alpha+2 \\end{pmatrix}$.",
      "Apply $R_2 \\leftarrow R_2 - 3R_1$ and $R_3 \\leftarrow R_3 - 4R_1$ to obtain $\\begin{pmatrix} 1 & 2 & -3 & 4 \\\\ 0 & -7 & 14 & -10 \\\\ 0 & -7 & \\alpha^2-2 & \\alpha-14 \\end{pmatrix}$.",
      "Apply $R_3 \\leftarrow R_3 - R_2$ to reach REF: $\\begin{pmatrix} 1 & 2 & -3 & 4 \\\\ 0 & -7 & 14 & -10 \\\\ 0 & 0 & \\alpha^2-16 & \\alpha-4 \\end{pmatrix}$. The 3rd equation is $(\\alpha-4)(\\alpha+4)z = \\alpha - 4$.",
      "(i) Unique solution when $\\alpha^2 - 16 \\neq 0 \\iff \\alpha \\notin \\{-4, 4\\}$. (ii) No solution when $\\alpha = -4$ (gives $0\\cdot z = -8$, inconsistent). (iii) Infinitely many solutions when $\\alpha = 4$ (gives $0\\cdot z = 0$).",
      "For $\\alpha = 4$, set free variable $z = t \\in \\mathbb{R}$. From $-7y + 14t = -10$, $y = 2t + \\frac{10}{7}$. Substituting into $x = 4 - 2y + 3t$ gives $x = \\frac{8}{7} - t$."
    ],
    answer: "(i) Unique: $\\alpha \\neq \\pm 4$; (ii) None: $\\alpha = -4$; (iii) Infinite: $\\alpha = 4$, with $(x,y,z) = (\\tfrac{8}{7}-t,\\, 2t+\\tfrac{10}{7},\\, t),\\ t\\in\\mathbb{R}$."
  },
  {
    id: "ps1_02", set: "PS1", num: "PS1 · Q2", unit: "U2", difficulty: "Medium",
    title: "LU Decomposition & Forward/Backward Solve Ax = b",
    nodes: ["gauss_elim", "elem_matrices", "lu_decomp"],
    viz: { tab: "matrix", preset: "ps1_q2" },
    statement: "Find the LU decomposition $A = LU$ ($L$ unit lower triangular, $U$ upper triangular) of $A = \\begin{pmatrix} 2 & -1 & 3 \\\\ 4 & 2 & 1 \\\\ -6 & -1 & 2 \\end{pmatrix}$, then solve $Ax = b$ for $b = (1, 4, -5)^T$.",
    hint: "Eliminate below pivots using ONLY T3 row additions $R_i \\leftarrow R_i - m_{ij}R_j$, and record each multiplier $+m_{ij}$ directly into $L_{ij}$.",
    steps: [
      "Eliminate column 1 below $a_{11}=2$: apply $R_2 \\leftarrow R_2 - 2R_1$ ($l_{21} = 2$) and $R_3 \\leftarrow R_3 - (-3)R_1 = R_3 + 3R_1$ ($l_{31} = -3$), giving $\\begin{pmatrix} 2 & -1 & 3 \\\\ 0 & 4 & -5 \\\\ 0 & -4 & 11 \\end{pmatrix}$.",
      "Eliminate column 2 below pivot $4$: apply $R_3 \\leftarrow R_3 - (-1)R_2 = R_3 + R_2$ ($l_{32} = -1$), giving $U = \\begin{pmatrix} 2 & -1 & 3 \\\\ 0 & 4 & -5 \\\\ 0 & 0 & 6 \\end{pmatrix}$.",
      "Assemble $L = E_{21}(2)E_{31}(-3)E_{32}(-1) = \\begin{pmatrix} 1 & 0 & 0 \\\\ 2 & 1 & 0 \\\\ -3 & -1 & 1 \\end{pmatrix}$. Quick check: $LU = A$ holds entry-by-entry!",
      "Forward solve $Ly = b$: $y_1 = 1$;\\; $2y_1 + y_2 = 4 \\implies y_2 = 2$;\\; $-3y_1 - y_2 + y_3 = -5 \\implies y_3 = 0$. So $y = (1, 2, 0)^T$.",
      "Backward solve $Ux = y$: $6x_3 = 0 \\implies x_3 = 0$;\\; $4x_2 - 5(0) = 2 \\implies x_2 = \\frac{1}{2}$;\\; $2x_1 - \\frac{1}{2} + 0 = 1 \\implies x_1 = \\frac{3}{4}$."
    ],
    answer: "$L = \\begin{pmatrix}1&0&0\\\\2&1&0\\\\-3&-1&1\\end{pmatrix},\\ U = \\begin{pmatrix}2&-1&3\\\\0&4&-5\\\\0&0&6\\end{pmatrix},\\ x = \\left(\\tfrac{3}{4},\\, \\tfrac{1}{2},\\, 0\\right)^T$."
  },
  {
    id: "ps1_03", set: "PS1", num: "PS1 · Q3", unit: "U2", difficulty: "Medium",
    title: "Gauss–Jordan Matrix Inverse [A | I] → [I | A⁻¹]",
    nodes: ["gauss_elim", "ref_rref", "elem_matrices", "gauss_jordan_inv"],
    viz: { tab: "matrix", preset: "ps1_q3" },
    statement: "Compute $A^{-1}$ using the Gauss–Jordan elimination method on $[A\\mid I]$ for $A = \\begin{pmatrix} 2 & 2 & 3 \\\\ 1 & -1 & 0 \\\\ -1 & 2 & 1 \\end{pmatrix}$, showing every elementary row operation.",
    hint: "Swap $R_1 \\leftrightarrow R_2$ immediately so pivot 1 is $1$ — avoiding fractions completely (in fact $\\det(A) = -1$, so $A^{-1}$ is pure integers!).",
    steps: [
      "Start with $[A\\mid I]$ and swap $R_1 \\leftrightarrow R_2$ to place pivot $1$ at $(1,1)$: $\\begin{pmatrix} 1&-1&0&0&1&0\\\\2&2&3&1&0&0\\\\-1&2&1&0&0&1 \\end{pmatrix}$.",
      "Apply $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 + R_1$: $\\begin{pmatrix} 1&-1&0&0&1&0\\\\0&4&3&1&-2&0\\\\0&1&1&0&1&1 \\end{pmatrix}$.",
      "Swap $R_2 \\leftrightarrow R_3$ to get pivot $1$ at $(2,2)$, then apply $R_1 \\leftarrow R_1 + R_2$ and $R_3 \\leftarrow R_3 - 4R_2$: $\\begin{pmatrix} 1&0&1&0&2&1\\\\0&1&1&0&1&1\\\\0&0&-1&1&-6&-4 \\end{pmatrix}$.",
      "Scale $R_3 \\leftarrow -R_3$ so row 3 is $[0\\ 0\\ 1 \\mid -1\\ 6\\ 4]$.",
      "Eliminate above pivot 3 with $R_1 \\leftarrow R_1 - R_3$ and $R_2 \\leftarrow R_2 - R_3$ to reach $[I_3 \\mid A^{-1}]$. Verify $AA^{-1} = I_3$."
    ],
    answer: "$A^{-1} = \\begin{pmatrix} 1 & -4 & -3 \\\\ 1 & -5 & -3 \\\\ -1 & 6 & 4 \\end{pmatrix}$."
  },
  {
    id: "ps1_04", set: "PS1", num: "PS1 · Q4", unit: "U2", difficulty: "Medium",
    title: "Parameterized Invertibility (k) & Gauss–Jordan Inverse for k = 1",
    nodes: ["gauss_elim", "ref_rref", "elem_matrices", "gauss_jordan_inv"],
    viz: { tab: "matrix", preset: "ps1_q4" },
    statement: "For $B = \\begin{pmatrix} 1 & 2 & -1 \\\\ 2 & k & 1 \\\\ -1 & 1 & 2 \\end{pmatrix}$: (a) find all real $k$ for which $B$ is invertible; (b) set $k = 1$ and compute $B^{-1}$ via Gauss–Jordan.",
    hint: "Row-reduce $B$ with parameter $k$ to find the 3rd pivot as a linear expression in $k$ (invertible iff all 3 pivots are non-zero!).",
    steps: [
      "(a) Apply $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 + R_1$: $\\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & k-4 & 3 \\\\ 0 & 3 & 1 \\end{pmatrix}$.",
      "Swap $R_2 \\leftrightarrow R_3$ (pivot $3 \\neq 0$ in col 2), then apply $R_3 \\leftarrow R_3 - \\frac{k-4}{3}R_2$: the $(3,3)$ pivot is $3 - \\frac{k-4}{3} = \\frac{13 - k}{3}$.",
      "Since $B$ reduces to $I_3$ iff all 3 pivots are non-zero, $B$ is invertible $\\iff k \\neq 13$ (equivalently $\\det B = k - 13 \\neq 0$).",
      "(b) Set $k = 1$: $[B\\mid I]$ after $R_2 - 2R_1$ and $R_3 + R_1$ becomes $\\begin{pmatrix} 1&2&-1&1&0&0\\\\0&-3&3&-2&1&0\\\\0&3&1&1&0&1 \\end{pmatrix}$.",
      "Apply $R_3 \\leftarrow R_3 + R_2$ ($[0,0,4\\mid -1,1,1]$), scale $R_3 \\leftarrow \\frac{1}{4}R_3$ and $R_2 \\leftarrow -\\frac{1}{3}R_2$, then eliminate upward ($R_2 + R_3$, $R_1 + R_3 - 2R_2$) to isolate $B^{-1}$."
    ],
    answer: "(a) Invertible iff $k \\neq 13$.\\; (b) $B^{-1} = \\frac{1}{12}\\begin{pmatrix} -1 & 5 & -3 \\\\ 5 & -1 & 3 \\\\ -3 & 3 & 3 \\end{pmatrix}$."
  },
  {
    id: "ps1_05", set: "PS1", num: "PS1 · Q5", unit: "U2", difficulty: "Hard",
    title: "Symbolic Gauss–Jordan Inverse of a General 3×3 Upper Triangular Matrix",
    nodes: ["ref_rref", "elem_matrices", "gauss_jordan_inv"],
    statement: "Let $U = \\begin{pmatrix} a & b & c \\\\ 0 & d & e \\\\ 0 & 0 & f \\end{pmatrix}$ with $a,d,f \\neq 0$. Use Gauss–Jordan on $[U\\mid I]$ to prove $U$ is invertible and that $U^{-1}$ is also upper triangular.",
    hint: "Scale the 3 rows by $1/a, 1/d, 1/f$, then eliminate ONLY upward (all ops add multiples of lower rows to upper rows — keeping the strictly lower triangle permanently zero!).",
    steps: [
      "Since $a,d,f\\neq 0$, scale $R_1 \\leftarrow \\frac{1}{a}R_1$, $R_2 \\leftarrow \\frac{1}{d}R_2$, $R_3 \\leftarrow \\frac{1}{f}R_3$: $\\begin{pmatrix} 1 & b/a & c/a & 1/a & 0 & 0 \\\\ 0 & 1 & e/d & 0 & 1/d & 0 \\\\ 0 & 0 & 1 & 0 & 0 & 1/f \\end{pmatrix}$.",
      "Eliminate column 3 above $(3,3)$: $R_2 \\leftarrow R_2 - \\frac{e}{d}R_3$ gives $[0,1,0 \\mid 0,\\, \\frac{1}{d},\\, -\\frac{e}{df}]$; and $R_1 \\leftarrow R_1 - \\frac{c}{a}R_3$ gives $[1,\\frac{b}{a},0 \\mid \\frac{1}{a},\\, 0,\\, -\\frac{c}{af}]$.",
      "Eliminate column 2 above $(2,2)$: $R_1 \\leftarrow R_1 - \\frac{b}{a}R_2$ gives $[1,0,0 \\mid \\frac{1}{a},\\, -\\frac{b}{ad},\\, -\\frac{c}{af}+\\frac{be}{adf}]$.",
      "The left block is $I_3$, proving $U$ is invertible, and every entry below the main diagonal of $U^{-1}$ remained $0$ throughout — hence $U^{-1}$ is upper triangular."
    ],
    answer: "$U^{-1} = \\begin{pmatrix} 1/a & -b/(ad) & (be-cd)/(adf) \\\\ 0 & 1/d & -e/(df) \\\\ 0 & 0 & 1/f \\end{pmatrix}$ (upper triangular)."
  },
  {
    id: "ps1_06", set: "PS1", num: "PS1 · Q6", unit: "U1", difficulty: "Easy",
    title: "Five Subspace Classification Tests in ℝ³",
    nodes: ["vs_axioms", "subspace_test"],
    viz: { tab: "gram", preset: "subspaces" },
    statement: "Determine which subsets of $\\mathbb{R}^3$ are subspaces and justify rigorously: (a) $W_1=\\{2x-y+3z=0\\}$, (b) $W_2=\\{x+y=1\\}$, (c) $W_3=\\{x\\ge 0\\}$, (d) $W_4=\\{xy=xz\\}$, (e) $W_5=\\{x=y=z\\}$.",
    hint: "Run the 3-step Subspace Test: $0\\in W$, closure under $+$, closure under $\\alpha\\cdot$. For non-subspaces, give a 1-line numerical counterexample!",
    steps: [
      "(a) $W_1$: **YES**. $2(0)-0+3(0)=0 \\implies 0\\in W_1$. By linearity, if $2x_i-y_i+3z_i=0$ then $2(x_1+x_2)-(y_1+y_2)+3(z_1+z_2)=0$ and scaling by $\\alpha$ gives $\\alpha\\cdot 0 = 0$.",
      "(b) $W_2$: **NO**. $(0,0,0) \\notin W_2$ because $0 + 0 = 0 \\neq 1$.",
      "(c) $W_3$: **NO**. Closed under addition, but NOT scalar multiplication: $(1,0,0) \\in W_3$, yet $(-1)(1,0,0) = (-1,0,0) \\notin W_3$.",
      "(d) $W_4 = \\{x(y-z)=0\\}$: **NO**. Both $u=(1,0,0)$ and $v=(0,1,0)$ lie in $W_4$ (since $0=0$), yet $u+v = (1,1,0)$ gives $xy = 1 \\neq 0 = xz$.",
      "(e) $W_5$: **YES**. $W_5 = \\{t(1,1,1) : t\\in\\mathbb{R}\\} = L(\\{(1,1,1)\\})$, which contains $0$ and is closed under $+$ and $\\alpha\\cdot$."
    ],
    answer: "Subspaces: **(a) $W_1$** and **(e) $W_5$**.\\; Not subspaces: **(b), (c), (d)**."
  },
  {
    id: "ps1_07", set: "PS1", num: "PS1 · Q7", unit: "U1", difficulty: "Medium",
    title: "Linear Independence & Dependence Proofs for Vector Combinations",
    nodes: ["vs_axioms", "span_li"],
    statement: "(a) Prove if $v_1,v_2,v_3$ are L.I., then $v_1+v_2, v_2+v_3, v_3+v_1$ are L.I. (b) Is $\\{v_1+v_2, v_1-v_2\\}$ L.I. iff $\\{v_1,v_2\\}$ is L.I.? (c) Show $\\{v_1+v_2, v_2+v_3, v_3+v_4, v_4+v_1\\}$ is always L.D.",
    hint: "In (a) & (b), collect coefficients of $v_1, v_2, v_3$ to get a homogeneous linear system. In (c), notice 4 is EVEN so alternating signs $+1,-1,+1,-1$ cancel cyclically!",
    steps: [
      "(a) Suppose $a(v_1+v_2) + b(v_2+v_3) + c(v_3+v_1) = 0$. Regroup: $(a+c)v_1 + (a+b)v_2 + (b+c)v_3 = 0$. Since $v_1,v_2,v_3$ are L.I., $a+c=0,\\, a+b=0,\\, b+c=0$. Adding all three gives $2(a+b+c)=0 \\implies a=b=c=0$. Hence L.I.",
      "(b) **YES** (over $\\mathbb{R}$ or $\\mathbb{C}$). ($\\Leftarrow$) If $\\{v_1,v_2\\}$ is L.I. and $a(v_1+v_2)+b(v_1-v_2)=0$, then $(a+b)v_1+(a-b)v_2=0 \\implies a+b=a-b=0 \\implies a=b=0$.",
      "(b) ($\\Rightarrow$) Suppose $\\{v_1+v_2, v_1-v_2\\}$ is L.I. and $c_1v_1+c_2v_2=0$. Rewrite $v_1 = \\frac{1}{2}[(v_1+v_2)+(v_1-v_2)]$, $v_2 = \\frac{1}{2}[(v_1+v_2)-(v_1-v_2)]$, giving $\\frac{c_1+c_2}{2}(v_1+v_2) + \\frac{c_1-c_2}{2}(v_1-v_2)=0 \\implies c_1+c_2=c_1-c_2=0 \\implies c_1=c_2=0$.",
      "(c) Consider scalars $(1,-1,1,-1) \\neq (0,0,0,0)$: $1(v_1+v_2) - 1(v_2+v_3) + 1(v_3+v_4) - 1(v_4+v_1) = (v_1-v_1)+(v_2-v_2)+(v_3-v_3)+(v_4-v_4) = 0$. Hence ALWAYS linearly dependent!"
    ],
    answer: "(a) Proved L.I.; (b) **Yes** (iff holds over $\\mathbb{R},\\mathbb{C}$); (c) Alternating signs $(1,-1,1,-1)$ prove L.D."
  },
  {
    id: "ps1_08", set: "PS1", num: "PS1 · Q8", unit: "U1", difficulty: "Easy",
    title: "Basis and Dimension of a Subspace of ℝ⁴",
    nodes: ["subspace_test", "span_li", "basis_dim", "gauss_elim"],
    statement: "Find a basis and the dimension of $W = \\{(x,y,z,w) \\in \\mathbb{R}^4 : x+y+z+w = 0,\\; x - y = 0\\}$.",
    hint: "Solve the homogeneous system to express pivot variables $(y, z)$ in terms of free variables $(x, w)$, then split by free variable.",
    steps: [
      "From $x - y = 0$, we have $y = x$.",
      "Substituting into $x + y + z + w = 0$ gives $2x + z + w = 0 \\implies z = -2x - w$.",
      "Express any vector in $W$ using free parameters $x, w \\in \\mathbb{R}$: $(x, y, z, w) = (x, x, -2x-w, w) = x(1,1,-2,0) + w(0,0,-1,1)$.",
      "Thus $B = \\{(1,1,-2,0),\\, (0,0,-1,1)\\}$ spans $W$. Check L.I.: $a(1,1,-2,0)+b(0,0,-1,1)=(a,a,-2a-b,b)=(0,0,0,0) \\implies a=0, b=0$."
    ],
    answer: "Basis $= \\{(1, 1, -2, 0),\\, (0, 0, -1, 1)\\}$,\\; $\\dim(W) = 2$."
  },
  {
    id: "ps1_09", set: "PS1", num: "PS1 · Q9", unit: "U1", difficulty: "Medium",
    title: "Symmetric & Skew-Symmetric Matrix Subspaces in Mₙ(ℝ)",
    nodes: ["vs_axioms", "subspace_test", "basis_dim"],
    statement: "In $V = M_n(\\mathbb{R})$, let $S = \\{A : A = A^T\\}$ (symmetric) and $K = \\{A : A = -A^T\\}$ (skew-symmetric). (a) Prove $S, K$ are subspaces; (b) find $\\dim(S)$ and $\\dim(K)$.",
    hint: "Use transpose linearity $(A+B)^T = A^T+B^T$ and $(\\alpha A)^T = \\alpha A^T$. For dimensions, count independent entries in the upper triangle (including vs excluding diagonal!).",
    steps: [
      "(a) $0^T = 0 = -0$, so $0 \\in S$ and $0 \\in K$. If $A,B\\in S$ and $\\alpha\\in\\mathbb{R}$, then $(A+B)^T = A^T+B^T = A+B \\in S$ and $(\\alpha A)^T = \\alpha A^T = \\alpha A \\in S$.",
      "Similarly for $K$: $(A+B)^T = A^T+B^T = -A-B = -(A+B)\\in K$ and $(\\alpha A)^T = \\alpha(-A) = -(\\alpha A)\\in K$. Hence both are subspaces.",
      "(b) Basis of $S$: $n$ diagonal matrices $E_{ii}$ ($1\\le i\\le n$) plus $\\binom{n}{2}$ symmetric pairs $E_{ij}+E_{ji}$ ($1\\le i<j\\le n$). Total $= n + \\frac{n(n-1)}{2} = \\frac{n(n+1)}{2}$.",
      "Basis of $K$: every diagonal entry satisfies $a_{ii} = -a_{ii} \\implies a_{ii}=0$. Free entries are strictly upper-triangular ($1\\le i<j\\le n$), spanned by L.I. matrices $E_{ij}-E_{ji}$. Total $= \\frac{n(n-1)}{2}$."
    ],
    answer: "$S, K$ are subspaces;\\; $\\dim(S) = \\frac{n(n+1)}{2}$,\\; $\\dim(K) = \\frac{n(n-1)}{2}$."
  },
  {
    id: "ps1_10", set: "PS1", num: "PS1 · Q10", unit: "U1", difficulty: "Medium",
    title: "Polynomial Subspace W = {p ∈ P₃(ℝ) : p(1)=0, p'(1)=0}",
    nodes: ["vs_axioms", "subspace_test", "span_li", "basis_dim"],
    statement: "In $P_3(\\mathbb{R})$, let $W = \\{p(x) \\in P_3(\\mathbb{R}) : p(1) = 0 \\text{ and } p'(1) = 0\\}$. (a) Show $W$ is a subspace; (b) find a basis for $W$; (c) find $\\dim(W)$.",
    hint: "A polynomial vanishes along with its derivative at $x = 1$ if and only if $(x-1)^2$ divides $p(x)$!",
    steps: [
      "(a) Zero polynomial $0$ satisfies $0(1)=0$ and $0'(1)=0$. For $p,q\\in W$ and $\\alpha\\in\\mathbb{R}$, $(p+q)(1)=p(1)+q(1)=0$, $(p+q)'(1)=p'(1)+q'(1)=0$, and $(\\alpha p)(1) = (\\alpha p)'(1) = 0$. Thus $W$ is a subspace.",
      "(b) Write $p(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3$ — or expand cleanly around $x = 1$: $p(x) = c_0 + c_1(x-1) + c_2(x-1)^2 + c_3(x-1)^3$.",
      "Condition $p(1) = 0 \\implies c_0 = 0$. Condition $p'(1) = 0 \\implies c_1 = 0$.",
      "Therefore $p(x) = c_2(x-1)^2 + c_3(x-1)^3$ with $c_2, c_3 \\in \\mathbb{R}$ free! Since $(x-1)^2$ and $(x-1)^3$ have distinct degrees $2$ and $3$, they are L.I."
    ],
    answer: "Basis $= \\{(x-1)^2,\\, (x-1)^3\\}$ (equivalently $\\{(x-1)^2,\\, x(x-1)^2\\}$),\\; $\\dim(W) = 2$."
  },
  {
    id: "ps1_11", set: "PS1", num: "PS1 · Q11", unit: "U1", difficulty: "Medium",
    title: "Basis & Dimension of U, W, and U + W in ℝ⁴",
    nodes: ["subspace_ops", "span_li", "basis_dim", "ref_rref"],
    statement: "Let $U = \\text{span}\\{(1,2,0,1), (2,1,3,2)\\}$ and $W = \\text{span}\\{(1,-1,3,1), (0,3,-3,0)\\}$ in $\\mathbb{R}^4$. Find a basis and dimension for (a) $U$ and $W$, and (b) $U + W$.",
    hint: "Stack all 4 spanning vectors as rows of a $4\\times 4$ matrix and row-reduce — watch for a surprise: $W$ actually sits completely inside $U$!",
    steps: [
      "(a) In $U$, $(1,2,0,1)$ and $(2,1,3,2)$ are not scalar multiples (3rd coord $0$ vs $3$), so they are L.I. $\\implies \\dim U = 2$. Similarly $(1,-1,3,1)$ and $(0,3,-3,0)$ are non-proportional $\\implies \\dim W = 2$.",
      "(b) $U + W = \\text{span}\\{u_1, u_2, w_1, w_2\\}$. Place all 4 vectors as rows: $\\begin{pmatrix} 1&2&0&1\\\\2&1&3&2\\\\1&-1&3&1\\\\0&3&-3&0 \\end{pmatrix}$.",
      "Apply $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 - R_1$: $\\begin{pmatrix} 1&2&0&1\\\\0&-3&3&0\\\\0&-3&3&0\\\\0&3&-3&0 \\end{pmatrix}$.",
      "Eliminate rows 3 and 4 using $R_2$: rows 3 and 4 become ALL ZEROS! Indeed, $w_1 = u_2 - u_1 \\in U$ and $w_2 = 2u_1 - u_2 \\in U$, so $U = W = U + W$!"
    ],
    answer: "$\\dim U = \\dim W = 2$;\\; $U + W = U$ has basis $\\{(1,2,0,1),\\, (2,1,3,2)\\}$ and $\\dim(U+W) = 2$."
  },
  {
    id: "ps1_12", set: "PS1", num: "PS1 · Q12", unit: "U1", difficulty: "Easy",
    title: "Linear Independence Test in Polynomial Space P₂(ℝ)",
    nodes: ["span_li", "gauss_elim", "ref_rref"],
    statement: "Determine whether $S = \\{p_1, p_2, p_3\\} \\subset P_2(\\mathbb{R})$ is L.I. or L.D., where $p_1 = 1+2x-x^2$,\\; $p_2 = 2+5x+x^2$,\\; $p_3 = -1-3x-4x^2$.",
    hint: "Set $c_1 p_1 + c_2 p_2 + c_3 p_3 = 0$, equate coefficients of $1, x, x^2$, and row-reduce the $3\\times 3$ coordinate matrix.",
    steps: [
      "Equating coefficients of $1, x, x^2$ in $c_1 p_1 + c_2 p_2 + c_3 p_3 = 0$ yields the homogeneous system with matrix $A = \\begin{pmatrix} 1 & 2 & -1 \\\\ 2 & 5 & -3 \\\\ -1 & 1 & -4 \\end{pmatrix}$.",
      "Apply $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 + R_1$: $\\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & 1 & -1 \\\\ 0 & 3 & -5 \\end{pmatrix}$.",
      "Apply $R_3 \\leftarrow R_3 - 3R_2$: $\\begin{pmatrix} 1 & 2 & -1 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & -2 \\end{pmatrix}$.",
      "All 3 pivots ($1, 1, -2$) are non-zero ($\\det A = -2 \\neq 0$), so the ONLY solution is $c_1 = c_2 = c_3 = 0$."
    ],
    answer: "$S = \\{p_1, p_2, p_3\\}$ is **Linearly Independent** (and in fact forms a basis of $P_2(\\mathbb{R})$)."
  },
  {
    id: "ps1_13", set: "PS1", num: "PS1 · Q13", unit: "U1", difficulty: "Medium",
    title: "Commuting Matrix Subspace W = {A ∈ M₂(ℝ) : AB = BA}",
    nodes: ["vs_axioms", "subspace_test", "span_li", "basis_dim"],
    statement: "In $V = M_2(\\mathbb{R})$, let $B = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ and $W = \\{A \\in V : AB = BA\\}$. Determine whether $W$ is a subspace of $V$; if so, find a spanning set for $W$.",
    hint: "Write $A = \\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$, compute both $AB$ and $BA$ explicitly, and equate the four entries.",
    steps: [
      "Subspace check: $0\\cdot B = 0 = B\\cdot 0 \\implies 0\\in W$. If $A_1, A_2 \\in W$ and $\\alpha\\in\\mathbb{R}$, then $(A_1+A_2)B = A_1B+A_2B = BA_1+BA_2 = B(A_1+A_2)$ and $(\\alpha A_1)B = \\alpha(A_1B) = \\alpha(BA_1) = B(\\alpha A_1)$. Hence $W$ IS a subspace.",
      "Let $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$. Compute $AB = \\begin{pmatrix} a & a+b \\\\ c & c+d \\end{pmatrix}$ and $BA = \\begin{pmatrix} a+c & b+d \\\\ c & d \\end{pmatrix}$.",
      "Equating $AB = BA$ entrywise: $a = a+c \\implies c = 0$, and $a+b = b+d \\implies a = d$.",
      "Hence $A = \\begin{pmatrix} a & b \\\\ 0 & a \\end{pmatrix} = a\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} + b\\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}$ with $a,b\\in\\mathbb{R}$."
    ],
    answer: "$W$ is a subspace with spanning set (and basis) $\\left\\{\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix},\\, \\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\right\\}$,\\; $\\dim W = 2$."
  },
  {
    id: "ps1_14", set: "PS1", num: "PS1 · Q14", unit: "U1", difficulty: "Easy",
    title: "Bases for W₁ ∩ W₂ and W₁ + W₂ in ℝ³",
    nodes: ["subspace_ops", "span_li", "basis_dim"],
    viz: { tab: "gram", preset: "subspaces" },
    statement: "Let $W_1 = \\{(a,a,b) : a,b\\in\\mathbb{R}\\}$ and $W_2 = \\{(c,d,d) : c,d\\in\\mathbb{R}\\}$. Find bases for $W_1 \\cap W_2$ and $W_1 + W_2$.",
    hint: "A vector $(x,y,z)$ lies in $W_1\\cap W_2$ iff $x=y$ AND $y=z$. Then check $\\dim(W_1+W_2) = \\dim W_1 + \\dim W_2 - \\dim(W_1\\cap W_2)$!",
    steps: [
      "$W_1 = \\text{span}\\{(1,1,0), (0,0,1)\\}$ ($\\dim W_1 = 2$) and $W_2 = \\text{span}\\{(1,0,0), (0,1,1)\\}$ ($\\dim W_2 = 2$).",
      "Intersection: $(x,y,z) \\in W_1 \\cap W_2 \\iff x = y$ and $y = z \\iff x = y = z = t$. Thus $W_1 \\cap W_2 = \\text{span}\\{(1,1,1)\\}$, so basis $= \\{(1,1,1)\\}$ ($\\dim = 1$).",
      "Sum: $W_1 + W_2$ is spanned by $\\{(1,1,0), (0,0,1), (1,0,0), (0,1,1)\\}$. By the dimension formula, $\\dim(W_1+W_2) = 2 + 2 - 1 = 3 = \\dim(\\mathbb{R}^3)$.",
      "Indeed, $\\{(1,1,0), (0,0,1), (1,0,0)\\}$ are L.I. (3 L.I. vectors in $\\mathbb{R}^3$ form a basis), so $W_1 + W_2 = \\mathbb{R}^3$."
    ],
    answer: "Basis($W_1\\cap W_2$) $= \\{(1,1,1)\\}$;\\; Basis($W_1+W_2$) $= \\{(1,1,0), (0,0,1), (1,0,0)\\}$ (so $W_1+W_2 = \\mathbb{R}^3$)."
  },
  {
    id: "ps1_15", set: "PS1", num: "PS1 · Q15", unit: "U1", difficulty: "Medium",
    title: "Intersection & Sum of Two Spanned Planes in ℝ³",
    nodes: ["subspace_ops", "span_li", "basis_dim", "gauss_elim"],
    viz: { tab: "gram", preset: "subspaces" },
    statement: "Let $W_1 = \\text{span}\\{(1,1,0),(0,1,1)\\}$ and $W_2 = \\text{span}\\{(1,0,1),(0,1,-1)\\}$. Find a basis for $W_1 \\cap W_2$ and $W_1 + W_2$. Is $W_1 + W_2 = \\mathbb{R}^3$?",
    hint: "Equate linear combinations $a(1,1,0)+b(0,1,1) = c(1,0,1)+d(0,1,-1)$ (or take plane normal equations $x-y+z=0$ and $-x+y+z=0$!).",
    steps: [
      "Equate $a(1,1,0) + b(0,1,1) = c(1,0,1) + d(0,1,-1)$: componentwise $a = c$,\\; $a + b = d$,\\; $b = c - d$.",
      "Substitute $c = a$ and $d = a + b$ into the 3rd equation: $b = a - (a + b) = -b \\implies 2b = 0 \\implies b = 0$.",
      "Thus $c = d = a$, so every vector in $W_1\\cap W_2$ is $a(1,1,0)$! Check: $(1,1,0) = (1,0,1)+(0,1,-1) \\in W_2$. Hence Basis($W_1\\cap W_2$) $= \\{(1,1,0)\\}$ ($\\dim = 1$).",
      "By the dimension formula, $\\dim(W_1+W_2) = 2 + 2 - 1 = 3 = \\dim(\\mathbb{R}^3)$, so **YES**, $W_1 + W_2 = \\mathbb{R}^3$! Since $(1,1,0),(0,1,1),(1,0,1)$ are L.I., they form a basis of $W_1+W_2$."
    ],
    answer: "Basis($W_1\\cap W_2$) $= \\{(1,1,0)\\}$;\\; Basis($W_1+W_2$) $= \\{(1,1,0),(0,1,1),(1,0,1)\\}$;\\; **Yes**, $W_1+W_2 = \\mathbb{R}^3$."
  },

  // =========================================================================
  // PROBLEM SET 2 — REAL ANALYSIS (23 PROBLEMS)
  // =========================================================================
  {
    id: "ps2_01", set: "PS2", num: "PS2 · Q1", unit: "U3", difficulty: "Medium",
    title: "Infinite Intersection of Open Sets & Union of Closed Sets",
    nodes: ["open_closed", "archimedean"],
    viz: { tab: "topology", preset: "ps2_q1" },
    statement: "For $n \\ge 2$, let $A_n = (-\\frac{1}{n}, 1+\\frac{1}{n})$ and $B_n = [\\frac{1}{n}, 1-\\frac{1}{n}]$. Define $X = \\bigcap_{n=2}^\\infty A_n$ and $Y = \\bigcup_{n=2}^\\infty B_n$. (a) Explicitly determine $X$ and $Y$; (b) classify each as open, closed, both, or neither.",
    hint: "Use the Archimedean property to prove no point outside $[0,1]$ can remain inside ALL $A_n$, and every point strictly inside $(0,1)$ eventually falls inside some $B_n$.",
    steps: [
      "(a) Claim $X = [0,1]$. Clearly $0 \\le x \\le 1 \\implies -\\frac{1}{n} < x < 1+\\frac{1}{n}$ for all $n\\ge 2$, so $[0,1] \\subseteq X$.",
      "Conversely, if $x < 0$, by the Archimedean property $\\exists n\\ge 2$ with $\\frac{1}{n} < -x \\implies x < -\\frac{1}{n} \\implies x\\notin A_n$. Similarly if $x > 1$, $\\exists n$ with $1+\\frac{1}{n} < x \\implies x\\notin A_n$. Hence $X = [0,1]$.",
      "Claim $Y = (0,1)$. Every $B_n \\subseteq (0,1)$, so $Y \\subseteq (0,1)$. Conversely, for any $y \\in (0,1)$, choose $n\\ge 2$ with $\\frac{1}{n} < \\min\\{y, 1-y\\}$; then $\\frac{1}{n} \\le y \\le 1-\\frac{1}{n} \\implies y\\in B_n \\subseteq Y$. Hence $Y = (0,1)$.",
      "(b) $X = [0,1]$ is **CLOSED** (its complement $(-\\infty,0)\\cup(1,\\infty)$ is open) and NOT open ($0$ has no $(-\\varepsilon,\\varepsilon)\\subseteq [0,1]$).",
      "$Y = (0,1)$ is **OPEN** (for any $y\\in(0,1)$, $\\varepsilon=\\frac{1}{2}\\min\\{y,1-y\\}$ works) and NOT closed (complement $(-\\infty,0]\\cup[1,\\infty)$ is not open at $0,1$)."
    ],
    answer: "$X = [0,1]$ (**closed only**);\\; $Y = (0,1)$ (**open only**)."
  },
  {
    id: "ps2_02", set: "PS2", num: "PS2 · Q2", unit: "U3", difficulty: "Easy",
    title: "Non-Negative Sequence Has Non-Negative Limit",
    nodes: ["seq_conv"],
    statement: "Let $\\{x_n\\}$ be a sequence of non-negative real numbers ($x_n \\ge 0\\ \\forall n$) with $x = \\lim_{n\\to\\infty} x_n$. Prove that $x \\ge 0$.",
    hint: "Proof by contradiction: assume $x < 0$ and pick $\\varepsilon = -x/2 > 0$ (or $\\varepsilon = |x|$) in the $\\varepsilon$-$M$ definition!",
    steps: [
      "Suppose for contradiction that $x < 0$. Then $\\varepsilon := -x/2 > 0$.",
      "Since $x_n \\to x$, there exists $M \\in \\mathbb{N}$ such that $|x_n - x| < \\varepsilon$ for all $n \\ge M$.",
      "In particular, for $n = M$: $x_M < x + \\varepsilon = x + (-x/2) = \\frac{x}{2} < 0$.",
      "This contradicts $x_M \\ge 0$. Therefore $x \\ge 0$. $\\blacksquare$"
    ],
    answer: "Proved by contradiction with $\\varepsilon = -x/2 > 0$: $x_M < x/2 < 0$ contradicts $x_n \\ge 0$."
  },
  {
    id: "ps2_03", set: "PS2", num: "PS2 · Q3", unit: "U3", difficulty: "Medium",
    title: "Three Sequence Limits: Rationalization, Dominance & Squeeze",
    nodes: ["archimedean", "seq_conv", "squeeze"],
    viz: { tab: "seq", preset: "ps2_q3" },
    statement: "Determine convergence and compute limits for: (a) $a_n = \\sqrt{n^2+5n} - n$;\\; (b) $b_n = \\frac{4^n + (-3)^n}{4^{n+1} + 3^n}$;\\; (c) $c_n = \\frac{n!}{n^n}$.",
    hint: "(a) Multiply by conjugate; (b) divide top & bottom by $4^n$ and use $|a|<1 \\implies a^n\\to 0$; (c) expand $n!/n^n = (1/n)(2/n)\\cdots(n/n) \\le 1/n$!",
    steps: [
      "(a) Rationalize: $a_n = \\frac{(\\sqrt{n^2+5n}-n)(\\sqrt{n^2+5n}+n)}{\\sqrt{n^2+5n}+n} = \\frac{5n}{n\\sqrt{1+5/n}+n} = \\frac{5}{\\sqrt{1+5/n}+1} \\xrightarrow{n\\to\\infty} \\frac{5}{1+1} = \\frac{5}{2}$.",
      "(b) Divide numerator & denominator by $4^n$: $b_n = \\frac{1 + (-3/4)^n}{4 + (3/4)^n}$. Since $|-3/4| = |3/4| = \\frac{3}{4} < 1$, both $(-3/4)^n \\to 0$ and $(3/4)^n \\to 0$.",
      "By limit quotient law, $\\lim b_n = \\frac{1 + 0}{4 + 0} = \\frac{1}{4}$.",
      "(c) Rewrite $c_n = \\frac{1}{n}\\cdot\\frac{2}{n}\\cdot\\frac{3}{n}\\cdots\\frac{n}{n}$. Since every factor $\\frac{k}{n} \\le 1$ ($2\\le k\\le n$), we have $0 < c_n \\le \\frac{1}{n}$.",
      "Since $\\lim 0 = 0$ and $\\lim \\frac{1}{n} = 0$, by the Squeeze Theorem, $\\lim c_n = 0$."
    ],
    answer: "(a) Converges to $\\frac{5}{2}$;\\; (b) Converges to $\\frac{1}{4}$;\\; (c) Converges to $0$."
  },
  {
    id: "ps2_04", set: "PS2", num: "PS2 · Q4", unit: "U3", difficulty: "Medium",
    title: "Proof of the Monotone Convergence Theorem (MCT)",
    nodes: ["seq_conv", "mct_bw"],
    statement: "Prove that a monotone sequence of real numbers $\\{x_n\\}$ is convergent if and only if it is bounded.",
    hint: "($\\Rightarrow$) Every convergent sequence is bounded (take $\\varepsilon=1$). ($\\Leftarrow$) For increasing & bounded above, use Completeness Axiom $L = \\sup\\{x_n\\}$!",
    steps: [
      "($\\Rightarrow$) Suppose $x_n \\to L$. Taking $\\varepsilon = 1$, $\\exists N$ such that $|x_n - L| < 1$ for all $n \\ge N \\implies |x_n| \\le |L| + 1$. Let $M = \\max\\{|x_1|,\\dots,|x_N|, |L|+1\\}$; then $|x_n| \\le M\\ \\forall n$, so $\\{x_n\\}$ is bounded.",
      "($\\Leftarrow$) Suppose $\\{x_n\\}$ is monotone increasing ($x_1 \\le x_2 \\le \\cdots$) and bounded. Then $S = \\{x_n : n\\in\\mathbb{N}\\}$ is non-empty and bounded above.",
      "By the Completeness Axiom of $\\mathbb{R}$, $L = \\sup S$ exists in $\\mathbb{R}$. Let $\\varepsilon > 0$. Since $L - \\varepsilon < L$ is NOT an upper bound of $S$, $\\exists M\\in\\mathbb{N}$ such that $L - \\varepsilon < x_M$.",
      "Since $\\{x_n\\}$ is increasing and $L$ is an upper bound: for all $n \\ge M$, $L - \\varepsilon < x_M \\le x_n \\le L < L + \\varepsilon \\implies |x_n - L| < \\varepsilon$. Hence $x_n \\to L$.",
      "If $\\{x_n\\}$ is monotone decreasing and bounded below, apply the same argument to $\\{-x_n\\}$ (or use $L = \\inf S$). $\\blacksquare$"
    ],
    answer: "Proved both directions via $\\varepsilon=1$ boundedness and Completeness Axiom ($L = \\sup$/$\\inf$)."
  },
  {
    id: "ps2_05", set: "PS2", num: "PS2 · Q5", unit: "U3", difficulty: "Medium",
    title: "Convergence and Limit of (1 + 1/n)ⁿ = e",
    nodes: ["seq_conv", "mct_bw", "cft_cst"],
    viz: { tab: "seq", preset: "euler_e" },
    statement: "Find $\\lim_{n\\to\\infty} \\left(1 + \\frac{1}{n}\\right)^n$ rigorously.",
    hint: "Expand with the Binomial Theorem to show $x_n = \\sum_{k=0}^n \\frac{1}{k!}(1-\\frac{1}{n})\\cdots(1-\\frac{k-1}{n})$ is increasing, bounded above by $3$, and converges to $\\sum_{k=0}^\\infty \\frac{1}{k!} = e$.",
    steps: [
      "By the Binomial Theorem: $x_n = \\left(1+\\frac{1}{n}\\right)^n = \\sum_{k=0}^n \\binom{n}{k}\\frac{1}{n^k} = \\sum_{k=0}^n \\frac{1}{k!}\\cdot 1\\cdot\\left(1-\\frac{1}{n}\\right)\\left(1-\\frac{2}{n}\\right)\\cdots\\left(1-\\frac{k-1}{n}\\right)$.",
      "Monotonicity: Passing from $n$ to $n+1$ increases every factor $(1 - \\frac{j}{n}) < (1 - \\frac{j}{n+1})$ AND adds a positive $(n+1)$-th term, so $x_n < x_{n+1}$.",
      "Boundedness: Dropping factors $< 1$ gives $x_n \\le 1 + 1 + \\frac{1}{2!} + \\frac{1}{3!} + \\cdots + \\frac{1}{n!} < 1 + 1 + \\frac{1}{2} + \\frac{1}{4} + \\cdots + \\frac{1}{2^{n-1}} < 3$. By MCT, $\\lim x_n$ exists!",
      "Taking $n\\to\\infty$ termwise (each bracket $\\to 1$ as in Lecture Notes p. 21) yields $\\sum_{k=0}^\\infty \\frac{1}{k!} = e$."
    ],
    answer: "$\\lim_{n\\to\\infty} \\left(1 + \\frac{1}{n}\\right)^n = e \\approx 2.71828$."
  },
  {
    id: "ps2_06", set: "PS2", num: "PS2 · Q6", unit: "U3", difficulty: "Hard",
    title: "Combined CFT + CST Limit of Cesàro Mean of (kᵏ/k!)^(1/k)",
    nodes: ["cft_cst"],
    statement: "Find $\\lim_{n\\to\\infty} \\frac{1}{n} \\sum_{k=1}^n \\left(\\frac{k^k}{k!}\\right)^{1/k}$.",
    hint: "Two-stage Cauchy combo! First find $\\lim_{k\\to\\infty} (k^k/k!)^{1/k}$ via Cauchy's 2nd Limit Theorem (CST), then average it via Cauchy's 1st Limit Theorem (CFT)!",
    steps: [
      "Define $a_k = \\frac{k^k}{k!} > 0$ and $x_k = a_k^{1/k} = \\left(\\frac{k^k}{k!}\\right)^{1/k} = \\frac{k}{(k!)^{1/k}}$.",
      "Compute the ratio: $\\frac{a_{k+1}}{a_k} = \\frac{(k+1)^{k+1}}{(k+1)!} \\cdot \\frac{k!}{k^k} = \\frac{(k+1)^k}{k^k} = \\left(1 + \\frac{1}{k}\\right)^k \\xrightarrow{k\\to\\infty} e$.",
      "By Cauchy's Second Limit Theorem (CST Corollary): since $\\lim \\frac{a_{k+1}}{a_k} = e$, we have $\\lim_{k\\to\\infty} x_k = \\lim_{k\\to\\infty} a_k^{1/k} = e$.",
      "Now apply Cauchy's First Limit Theorem (CFT Corollary): since $x_k \\to e$, the arithmetic mean $\\frac{1}{n}\\sum_{k=1}^n x_k \\xrightarrow{n\\to\\infty} e$."
    ],
    answer: "$\\lim_{n\\to\\infty} \\frac{1}{n} \\sum_{k=1}^n \\left(\\frac{k^k}{k!}\\right)^{1/k} = e$."
  },
  {
    id: "ps2_07", set: "PS2", num: "PS2 · Q7", unit: "U3", difficulty: "Hard",
    title: "Proof of the Bolzano–Weierstrass Theorem",
    nodes: ["seq_conv", "mct_bw", "squeeze"],
    statement: "Prove that every bounded sequence of real numbers $\\{x_n\\}$ has a convergent subsequence.",
    hint: "Use the Nested Interval Bisection method: start with $I_1 = [-M, M]$ containing all $x_n$, repeatedly bisect and pick a half with infinitely many indices!",
    steps: [
      "Since $\\{x_n\\}$ is bounded, $\\exists M > 0$ such that $x_n \\in I_1 = [a_1, b_1] := [-M, M]$ for all $n \\in \\mathbb{N}$. Pick $n_1 = 1$, so $x_{n_1} \\in I_1$.",
      "Bisect $I_1$ at midpoint $m_1 = \\frac{a_1+b_1}{2}$ into $[a_1, m_1]$ and $[m_1, b_1]$. At least one half contains $x_n$ for INFINITELY MANY indices $n$; call that half $I_2 = [a_2, b_2]$ and pick $n_2 > n_1$ with $x_{n_2} \\in I_2$.",
      "Continue inductively to obtain nested closed intervals $I_1 \\supseteq I_2 \\supseteq \\cdots$ of length $b_k - a_k = \\frac{2M}{2^{k-1}} \\to 0$ and strictly increasing indices $n_1 < n_2 < \\cdots$ with $a_k \\le x_{n_k} \\le b_k$.",
      "The left endpoints $\\{a_k\\}$ are increasing and bounded above by $b_1$, so by MCT $a_k \\to c$ for some $c\\in\\mathbb{R}$. Then $b_k = a_k + \\frac{2M}{2^{k-1}} \\to c + 0 = c$.",
      "Since $a_k \\le x_{n_k} \\le b_k$ and both outer sequences converge to $c$, by the Squeeze Theorem $\\lim_{k\\to\\infty} x_{n_k} = c$. $\\blacksquare$"
    ],
    answer: "Proved via Nested Interval Bisection + MCT + Squeeze Theorem."
  },
  {
    id: "ps2_08", set: "PS2", num: "PS2 · Q8", unit: "U4", difficulty: "Medium",
    title: "Three Infinite Series Tests (Ratio, Root & Limit e)",
    nodes: ["cft_cst", "abs_alt", "ratio_root"],
    viz: { tab: "seq", preset: "ps2_q8" },
    statement: "Determine convergence or divergence (stating the test used): (a) $\\sum_{n=1}^\\infty \\frac{n^3 3^n}{n!}$;\\; (b) $\\sum_{n=1}^\\infty \\left(\\frac{n}{n+1}\\right)^{n^2}$;\\; (c) $\\sum_{n=1}^\\infty \\frac{2^n n!}{n^n}$.",
    hint: "(a) & (c) scream **Ratio Test** because of $n!$; (b) screams **Root Test** because of the exponent $n^2$!",
    steps: [
      "(a) **Ratio Test**: $\\frac{a_{n+1}}{a_n} = \\frac{(n+1)^3 3^{n+1}}{(n+1)!} \\cdot \\frac{n!}{n^3 3^n} = \\frac{3}{n+1}\\left(1+\\frac{1}{n}\\right)^3 \\xrightarrow{n\\to\\infty} 0\\cdot 1 = 0 < 1$. Converges!",
      "(b) **Root Test**: $a_n^{1/n} = \\left(\\left(\\frac{n}{n+1}\\right)^{n^2}\\right)^{1/n} = \\left(\\frac{n}{n+1}\\right)^n = \\frac{1}{(1+1/n)^n} \\xrightarrow{n\\to\\infty} \\frac{1}{e} \\approx 0.368 < 1$. Converges!",
      "(c) **Ratio Test**: $\\frac{a_{n+1}}{a_n} = \\frac{2^{n+1}(n+1)!}{(n+1)^{n+1}} \\cdot \\frac{n^n}{2^n n!} = 2 \\cdot \\frac{n^n}{(n+1)^n} = \\frac{2}{(1+1/n)^n} \\xrightarrow{n\\to\\infty} \\frac{2}{e}$.",
      "Since $e \\approx 2.718 > 2$, we have $\\rho = \\frac{2}{e} < 1$. Therefore (c) ALSO **Converges**!"
    ],
    answer: "(a) **Converges** (Ratio, $\\rho=0$);\\; (b) **Converges** (Root, $\\rho=1/e$);\\; (c) **Converges** (Ratio, $\\rho=2/e < 1$)."
  },
  {
    id: "ps2_09", set: "PS2", num: "PS2 · Q9", unit: "U4", difficulty: "Medium",
    title: "Complete 3-Case Proof of the p-Series Theorem",
    nodes: ["series_def", "nth_term_cauchy", "comp_lct", "p_series", "mct_bw"],
    viz: { tab: "seq", preset: "p_series" },
    statement: "Prove that the $p$-series $\\sum_{n=1}^\\infty \\frac{1}{n^p}$ converges if $p > 1$ and diverges if $p \\le 1$.",
    hint: "Split into 3 clean cases: $p < 0$ ($n$-th term test), $0 \\le p \\le 1$ (Comparison with harmonic series), and $p > 1$ (dyadic grouping bounded by geometric series with ratio $2^{1-p} < 1$).",
    steps: [
      "Case 1 ($p < 0$): $x_n = \\frac{1}{n^p} = n^{-p}$ with $-p > 0$, so $\\lim x_n = \\infty \\neq 0$. Diverges by the $n$-th term test.",
      "Case 2 ($0 \\le p \\le 1$): For all $n \\ge 1$, $n^p \\le n \\implies \\frac{1}{n^p} \\ge \\frac{1}{n}$. Since the harmonic series $\\sum \\frac{1}{n}$ diverges, $\\sum \\frac{1}{n^p}$ diverges by the Comparison Test.",
      "Case 3 ($p > 1$): Group partial sums $S_{2^m - 1} = 1 + (\\frac{1}{2^p}+\\frac{1}{3^p}) + (\\frac{1}{4^p}+\\frac{1}{5^p}+\\frac{1}{6^p}+\\frac{1}{7^p}) + \\cdots$ into blocks of $2^k$ terms, each bounded above by $2^k \\cdot \\frac{1}{(2^k)^p} = \\left(\\frac{1}{2^{p-1}}\\right)^k$.",
      "Thus $S_{2^m - 1} \\le \\sum_{k=0}^{m-1} \\left(\\frac{1}{2^{p-1}}\\right)^k < \\sum_{k=0}^\\infty r^k = \\frac{1}{1-r}$ where $r = \\frac{1}{2^{p-1}} < 1$ (since $p > 1$).",
      "Since all terms are positive, $\\{S_n\\}$ is monotone increasing and bounded above by $\\frac{1}{1-r}$. By MCT, $\\sum \\frac{1}{n^p}$ converges! $\\blacksquare$"
    ],
    answer: "Converges for $p > 1$ (dyadic geometric bound + MCT); diverges for $p \\le 1$ ($n$-th term + harmonic comparison)."
  },
  {
    id: "ps2_10", set: "PS2", num: "PS2 · Q10", unit: "U4", difficulty: "Hard",
    title: "Classify 3 Alternating Series (Absolute, Conditional, Divergent)",
    nodes: ["nth_term_cauchy", "comp_lct", "p_series", "abs_alt"],
    statement: "Classify as absolutely convergent, conditionally convergent, or divergent: (a) $\\sum \\frac{(-1)^n\\cos(n\\pi/3)}{n^{3/2}}$;\\; (b) $\\sum (-1)^n (e^{1/n}-1)$;\\; (c) $\\sum (-1)^n(\\sqrt{n^2+n}-n)$.",
    hint: "(a) Bound $|\\cos|\\le 1$; (b) LCT $|a_n|$ with $1/n$ + Leibniz test; (c) check $\\lim a_n$ first!",
    steps: [
      "(a) $|a_n| = \\frac{|\\cos(n\\pi/3)|}{n^{3/2}} \\le \\frac{1}{n^{3/2}}$. Since $\\sum \\frac{1}{n^{3/2}}$ converges ($p = 3/2 > 1$), $\\sum |a_n|$ converges by Comparison $\\implies$ **Absolutely Convergent**.",
      "(b) Test absolute convergence: $b_n = e^{1/n} - 1 > 0$. By LCT with $y_n = \\frac{1}{n}$: $\\lim_{n\\to\\infty} \\frac{e^{1/n}-1}{1/n} = \\lim_{t\\to 0^+} \\frac{e^t-1}{t} = 1 \\neq 0$. Since $\\sum \\frac{1}{n}$ diverges, $\\sum |a_n|$ diverges.",
      "(b) Test ordinary convergence: $b_n = e^{1/n}-1$ is positive, strictly decreasing ($\\frac{1}{n+1} < \\frac{1}{n} \\implies b_{n+1} < b_n$), and $\\lim b_n = e^0 - 1 = 0$. By the Alternating Series (Leibniz) Test, $\\sum (-1)^n b_n$ converges $\\implies$ **Conditionally Convergent**.",
      "(c) Rationalize: $\\sqrt{n^2+n}-n = \\frac{n}{\\sqrt{n^2+n}+n} = \\frac{1}{\\sqrt{1+1/n}+1} \\to \\frac{1}{2} \\neq 0$. Thus $|a_n| \\to \\frac{1}{2} \\neq 0$, so $\\lim a_n \\neq 0$ $\\implies$ **Divergent** ($n$-th term test)."
    ],
    answer: "(a) **Absolutely Convergent**;\\; (b) **Conditionally Convergent**;\\; (c) **Divergent**."
  },
  {
    id: "ps2_11", set: "PS2", num: "PS2 · Q11", unit: "U4", difficulty: "Medium",
    title: "Prove ∑ aₙ Converges (aₙ > 0) ⇒ ∑ √aₙ / n Converges",
    nodes: ["comp_lct", "p_series"],
    statement: "Let $\\sum a_n$ be a convergent series with $a_n > 0$ for all $n$. Prove that $\\sum \\frac{\\sqrt{a_n}}{n}$ also converges.",
    hint: "Use the elementary AM–GM inequality $\\left(\\sqrt{a_n} - \\frac{1}{n}\\right)^2 \\ge 0$ to dominate $\\frac{\\sqrt{a_n}}{n}$ by a sum of TWO known convergent series!",
    steps: [
      "For every $n \\ge 1$, since $a_n > 0$, we have $\\left(\\sqrt{a_n} - \\frac{1}{n}\\right)^2 \\ge 0$.",
      "Expanding gives $a_n - 2\\frac{\\sqrt{a_n}}{n} + \\frac{1}{n^2} \\ge 0 \\implies 0 < \\frac{\\sqrt{a_n}}{n} \\le \\frac{1}{2}\\left(a_n + \\frac{1}{n^2}\\right)$.",
      "Both $\\sum a_n$ (given) and $\\sum \\frac{1}{n^2}$ ($p$-series with $p = 2 > 1$) converge, so $\\sum \\frac{1}{2}\\left(a_n + \\frac{1}{n^2}\\right)$ converges.",
      "By the Comparison Test, $\\sum \\frac{\\sqrt{a_n}}{n}$ converges. $\\blacksquare$"
    ],
    answer: "AM–GM gives $\\frac{\\sqrt{a_n}}{n} \\le \\frac{1}{2}(a_n + \\frac{1}{n^2})$; converges by Comparison Test with $\\sum a_n$ and $p=2$ series."
  },
  {
    id: "ps2_12", set: "PS2", num: "PS2 · Q12", unit: "U4", difficulty: "Medium",
    title: "Prove ∑ aₙ Diverges (aₙ > 0) ⇒ ∑ aₙ/(1 + aₙ) Diverges",
    nodes: ["nth_term_cauchy", "comp_lct"],
    statement: "Let $(a_n)$ be a sequence of positive real numbers such that $\\sum a_n$ diverges. Prove that $\\sum \\frac{a_n}{1+a_n}$ also diverges.",
    hint: "Split into two exhaustive cases: whether $a_n \\to 0$ or $a_n \\not\\to 0$!",
    steps: [
      "Case 1: $a_n \\not\\to 0$. Then $\\exists \\varepsilon_0 > 0$ such that $a_n \\ge \\varepsilon_0$ for infinitely many $n$. Since $f(t)=\\frac{t}{1+t}$ is increasing on $(0,\\infty)$, $\\frac{a_n}{1+a_n} \\ge \\frac{\\varepsilon_0}{1+\\varepsilon_0} > 0$ infinitely often, so $\\frac{a_n}{1+a_n} \\not\\to 0$. Diverges by $n$-th term test!",
      "Case 2: $a_n \\to 0$. Apply the Limit Comparison Test between $x_n = \\frac{a_n}{1+a_n} > 0$ and $y_n = a_n > 0$:",
      "$r = \\lim_{n\\to\\infty} \\frac{a_n/(1+a_n)}{a_n} = \\lim_{n\\to\\infty} \\frac{1}{1+a_n} = \\frac{1}{1+0} = 1 \\neq 0$.",
      "Since $\\sum a_n$ diverges and $r = 1 \\in (0,\\infty)$, by LCT $\\sum \\frac{a_n}{1+a_n}$ diverges! $\\blacksquare$"
    ],
    answer: "Proved via 2 cases: $a_n\\not\\to 0$ ($n$-th term test) and $a_n\\to 0$ (Limit Comparison Test with $r=1$)."
  },
  {
    id: "ps2_13", set: "PS2", num: "PS2 · Q13", unit: "U5", difficulty: "Medium",
    title: "Continuity Points of Rational/Irrational Split f(x) = x² (ℚ), x (ℝ\\ℚ)",
    nodes: ["cont_eps_delta", "seq_criterion"],
    statement: "Let $f:\\mathbb{R}\\to\\mathbb{R}$ be $f(x) = x^2$ for $x\\in\\mathbb{Q}$ and $f(x) = x$ for $x\\notin\\mathbb{Q}$. Determine all points of continuity and rigorously justify.",
    hint: "The two branches $x^2$ and $x$ agree ONLY when $x^2 = x \\iff x \\in \\{0, 1\\}$. Use Sequential Criterion elsewhere and $\\varepsilon$-$\\delta$ (or Squeeze) at $0$ and $1$!",
    steps: [
      "Suppose $c \\notin \\{0, 1\\}$, so $c^2 \\neq c$. By density of $\\mathbb{Q}$ and $\\mathbb{R}\\setminus\\mathbb{Q}$, choose sequences $q_n \\in \\mathbb{Q}$ and $r_n \\notin \\mathbb{Q}$ both converging to $c$.",
      "Then $\\lim f(q_n) = \\lim q_n^2 = c^2$, whereas $\\lim f(r_n) = \\lim r_n = c \\neq c^2$. By the Sequential Criterion, $f$ is NOT continuous at $c$.",
      "Now let $c \\in \\{0, 1\\}$, so $c^2 = c = f(c)$. For ANY sequence $x_n \\to c$, note $|f(x_n) - f(c)|$ equals either $|x_n^2 - c^2|$ or $|x_n - c|$, hence $0 \\le |f(x_n) - f(c)| \\le |x_n^2 - c^2| + |x_n - c| \\to 0$.",
      "Thus $f(x_n) \\to f(c)$ for every $x_n \\to c$, so $f$ IS continuous at $x = 0$ and $x = 1$!"
    ],
    answer: "$f$ is continuous **ONLY at $x = 0$ and $x = 1$**, and discontinuous at every $x \\in \\mathbb{R}\\setminus\\{0, 1\\}$."
  },
  {
    id: "ps2_14", set: "PS2", num: "PS2 · Q14", unit: "U5", difficulty: "Medium",
    title: "Pointwise Limit Function lim (x²ⁿ − 1)/(x²ⁿ + 1) & Discontinuities",
    nodes: ["squeeze", "cont_eps_delta"],
    viz: { tab: "cont", preset: "ps2_q14" },
    statement: "Find the explicit piecewise form of $f(x) = \\lim_{n\\to\\infty} \\frac{x^{2n}-1}{x^{2n}+1}$ for all $x\\in\\mathbb{R}$, and determine exactly where $f$ is continuous and discontinuous.",
    hint: "Consider the 3 regimes of $a = x^2 \\ge 0$: $x^2 < 1$, $x^2 = 1$, and $x^2 > 1$!",
    steps: [
      "Case 1 ($|x| < 1$): $0 \\le x^2 < 1 \\implies x^{2n} = (x^2)^n \\to 0$. Thus $f(x) = \\frac{0-1}{0+1} = -1$.",
      "Case 2 ($|x| = 1$, i.e. $x = \\pm 1$): $x^{2n} = 1$ for all $n$. Thus $f(\\pm 1) = \\frac{1-1}{1+1} = 0$.",
      "Case 3 ($|x| > 1$): $x^{-2} < 1 \\implies x^{-2n} \\to 0$. Divide top & bottom by $x^{2n}$: $f(x) = \\lim \\frac{1 - x^{-2n}}{1 + x^{-2n}} = \\frac{1-0}{1+0} = 1$.",
      "Continuity: On $(-\\infty,-1)$, $(-1,1)$, and $(1,\\infty)$, $f$ is constant, hence continuous. At $x = 1$: LHL $= -1 \\neq 1 =$ RHL (and $f(1)=0$). At $x = -1$: LHL $= 1 \\neq -1 =$ RHL. Discontinuous at $x = \\pm 1$."
    ],
    answer: "$f(x) = -1$ ($|x|<1$), $0$ ($|x|=1$), $1$ ($|x|>1$). Continuous on $\\mathbb{R}\\setminus\\{-1,1\\}$; discontinuous at $x = -1, 1$."
  },
  {
    id: "ps2_15", set: "PS2", num: "PS2 · Q15", unit: "U5", difficulty: "Medium",
    title: "Continuity of f(x) = x ⌊1/x⌋ at x = 0 via Squeeze Theorem",
    nodes: ["squeeze", "cont_eps_delta"],
    viz: { tab: "cont", preset: "ps2_q15" },
    statement: "Verify whether $f(x) = x\\lfloor 1/x \\rfloor$ ($x \\neq 0$), $f(0) = 1$ is continuous at $x = 0$.",
    hint: "Start from the fundamental floor inequality $u - 1 < \\lfloor u \\rfloor \\le u$ with $u = 1/x$, and handle $x > 0$ vs $x < 0$ carefully!",
    steps: [
      "For any real $u$, the greatest integer function satisfies $u - 1 < \\lfloor u \\rfloor \\le u$. Put $u = 1/x$ ($x\\neq 0$): $\\frac{1}{x} - 1 < \\lfloor \\frac{1}{x} \\rfloor \\le \\frac{1}{x}$.",
      "If $x > 0$, multiplying by $x$ preserves inequalities: $1 - x < x\\lfloor \\frac{1}{x} \\rfloor \\le 1 \\implies |f(x) - 1| < x = |x|$.",
      "If $x < 0$, multiplying by $x$ reverses inequalities: $1 \\le x\\lfloor \\frac{1}{x} \\rfloor < 1 - x = 1 + |x| \\implies |f(x) - 1| < |x|$.",
      "Thus for ALL $x \\neq 0$, $|f(x) - f(0)| < |x|$. Given $\\varepsilon > 0$, choose $\\delta = \\varepsilon$: $|x| < \\delta \\implies |f(x) - 1| < \\varepsilon$. (Equivalently $\\lim_{x\\to 0} f(x) = 1 = f(0)$ by Squeeze!)"
    ],
    answer: "**Yes**, $f$ is continuous at $x = 0$ (since $|f(x) - 1| < |x| \\to 0$)."
  },
  {
    id: "ps2_16", set: "PS2", num: "PS2 · Q16", unit: "U5", difficulty: "Medium",
    title: "Continuity of f(x) = ⌊x⌋ + √(x − ⌊x⌋) Everywhere on ℝ",
    nodes: ["cont_eps_delta"],
    viz: { tab: "cont", preset: "ps2_q16" },
    statement: "Prove that $f(x) = \\lfloor x \\rfloor + \\sqrt{x - \\lfloor x \\rfloor}$ is continuous on ALL of $\\mathbb{R}$, despite the discontinuous floor function.",
    hint: "Check open intervals $(k, k+1)$ first, then prove LHL $=$ RHL $= f(k) = k$ at every integer $k \\in \\mathbb{Z}$!",
    steps: [
      "Non-integers: For any $c \\notin \\mathbb{Z}$, let $k = \\lfloor c \\rfloor$. On the open interval $(k, k+1)$ containing $c$, $\\lfloor x \\rfloor = k$ is constant, so $f(x) = k + \\sqrt{x-k}$ — clearly continuous at $c$.",
      "Integers $k \\in \\mathbb{Z}$: Value at $k$ is $f(k) = k + \\sqrt{k - k} = k$.",
      "Right-Hand Limit ($x \\to k^+$, $x \\in (k, k+1)$): $\\lfloor x \\rfloor = k$, so $\\lim_{x\\to k^+} f(x) = \\lim_{x\\to k^+} (k + \\sqrt{x - k}) = k + 0 = k$.",
      "Left-Hand Limit ($x \\to k^-$, $x \\in (k-1, k)$): $\\lfloor x \\rfloor = k - 1$, so $\\lim_{x\\to k^-} f(x) = \\lim_{x\\to k^-} ((k-1) + \\sqrt{x - (k-1)}) = (k-1) + \\sqrt{1} = k$!",
      "Since $\\text{LHL} = \\text{RHL} = f(k) = k$ at every $k\\in\\mathbb{Z}$, $f$ is continuous on all of $\\mathbb{R}$. $\\blacksquare$"
    ],
    answer: "Continuous everywhere on $\\mathbb{R}$: the jump $+1$ of $\\lfloor x\\rfloor$ at each integer $k$ cancels the drop $-1$ of $\\sqrt{x-\\lfloor x\\rfloor}$!"
  },
  {
    id: "ps2_17", set: "PS2", num: "PS2 · Q17", unit: "U5", difficulty: "Easy",
    title: "Piecewise Differentiability at x = 1: Find p + q",
    nodes: ["cont_eps_delta", "diff_thm"],
    statement: "Let $f(x) = x^2 + 3x + p$ ($x \\le 1$) and $qx + 2$ ($x > 1$). If $f$ is differentiable at $x = 1$, find $p + q$.",
    hint: "Two equations for $p, q$: (1) Differentiability $\\implies$ Continuity at $x=1$; (2) LHD $=$ RHD at $x=1$!",
    steps: [
      "By Theorem (Differentiability $\\implies$ Continuity), $f$ must be continuous at $x = 1$: $\\text{LHL} = f(1) = 1^2 + 3(1) + p = 4 + p$, and $\\text{RHL} = q(1) + 2 = q + 2$.",
      "Equating gives $4 + p = q + 2 \\implies q - p = 2$.",
      "Equate derivatives at $x = 1$: $\\text{LHD} = \\lim_{h\\to 0^-} \\frac{(1+h)^2+3(1+h)+p - (4+p)}{h} = \\lim_{h\\to 0^-}(5 + h) = 5$;\\; $\\text{RHD} = \\lim_{h\\to 0^+} \\frac{q(1+h)+2 - (q+2)}{h} = q$.",
      "Thus $q = 5$, and from $q - p = 2$, $p = 3$. Hence $p + q = 3 + 5 = 8$."
    ],
    answer: "$p = 3,\\; q = 5 \\implies p + q = 8$."
  },
  {
    id: "ps2_18", set: "PS2", num: "PS2 · Q18", unit: "U5", difficulty: "Easy",
    title: "Left-Hand Derivative of f(x) = ⌊x⌋ sin(πx) at x = 1",
    nodes: ["diff_thm"],
    statement: "Let $f(x) = \\lfloor x \\rfloor \\sin(\\pi x)$. Find the left-hand derivative $f'_{-}(1)$.",
    hint: "What is the exact value of $\\lfloor x \\rfloor$ for EVERY $x$ in the open interval $(0, 1)$?",
    steps: [
      "Evaluate at $x = 1$: $f(1) = \\lfloor 1 \\rfloor \\sin(\\pi) = 1 \\cdot 0 = 0$.",
      "For $h \\in (-1, 0)$, we have $1 + h \\in (0, 1)$, so $\\lfloor 1 + h \\rfloor = 0$ identically!",
      "Therefore $f(1 + h) = 0 \\cdot \\sin(\\pi(1+h)) = 0$ for all $h \\in (-1, 0)$.",
      "Compute LHD: $f'_{-}(1) = \\lim_{h\\to 0^-} \\frac{f(1+h) - f(1)}{h} = \\lim_{h\\to 0^-} \\frac{0 - 0}{h} = 0$."
    ],
    answer: "Left-hand derivative $f'_{-}(1) = 0$."
  },
  {
    id: "ps2_19", set: "PS2", num: "PS2 · Q19", unit: "U5", difficulty: "Medium",
    title: "Differentiability Threshold of f(x) = xⁿ sin(1/x) at x = 0",
    nodes: ["squeeze", "seq_criterion", "diff_thm"],
    viz: { tab: "cont", preset: "ps2_q19" },
    statement: "For what real values of $n$ is $f(x) = x^n \\sin(1/x)$ ($x\\neq 0$), $f(0) = 0$ differentiable at $x = 0$?",
    hint: "Form the difference quotient $\\frac{f(h)-f(0)}{h} = h^{n-1}\\sin(1/h)$ — when does $h^{n-1}$ crush the $[-1,1]$ oscillation of $\\sin(1/h)$ to $0$?",
    steps: [
      "Form the derivative limit at $0$: $f'(0) = \\lim_{h\\to 0} \\frac{h^n \\sin(1/h) - 0}{h} = \\lim_{h\\to 0} h^{n-1}\\sin\\left(\\frac{1}{h}\\right)$ (assuming $x^n$ is defined near $0$, e.g. $|x|^n$ or $n$ integer / odd-denominator rational; on $[0,\\infty)$ any real $n$ works).",
      "Case $n > 1$ (so $n - 1 > 0$): $0 \\le |h^{n-1}\\sin(1/h)| \\le |h|^{n-1} \\xrightarrow{h\\to 0} 0$. By Squeeze Theorem, $f'(0) = 0$ exists!",
      "Case $n = 1$: quotient is $\\sin(1/h)$, which oscillates between $-1$ and $1$ along $h_k = \\frac{1}{2k\\pi \\pm \\pi/2} \\to 0$ (Notes p. 34) $\\implies$ limit does NOT exist.",
      "Case $n < 1$ (so $n - 1 < 0$): along $h_k = \\frac{1}{2k\\pi + \\pi/2} \\to 0$, $h_k^{n-1}\\sin(1/h_k) = (2k\\pi + \\pi/2)^{1-n} \\to +\\infty$ $\\implies$ limit does NOT exist."
    ],
    answer: "Differentiable at $x = 0$ **if and only if $n > 1$** (with $f'(0) = 0$; for $x < 0$ real $x^n$ requires $|x|^n$ or rational $n$ with odd denominator / integer $n \\ge 2$)."
  },
  {
    id: "ps2_20", set: "PS2", num: "PS2 · Q20", unit: "U5", difficulty: "Easy",
    title: "Non-Differentiability Corners of f(x) = max{x, x²}",
    nodes: ["diff_thm"],
    viz: { tab: "cont", preset: "ps2_q20" },
    statement: "Let $f(x) = \\max\\{x, x^2\\}$. Find all points where $f$ is NOT differentiable.",
    hint: "Solve $x^2 \\ge x \\iff x(x-1) \\ge 0$ to write $f(x)$ piecewise, then compare slopes on both sides of $x = 0$ and $x = 1$.",
    steps: [
      "Solve $x^2 - x = x(x-1) \\ge 0$: $f(x) = x^2$ for $x \\le 0$ or $x \\ge 1$, and $f(x) = x$ for $0 < x < 1$.",
      "On each open piece $(-\\infty,0)$, $(0,1)$, and $(1,\\infty)$, $f$ is a polynomial, hence differentiable.",
      "At $x = 0$: $\\text{LHD} = \\left.\\frac{d}{dx}(x^2)\\right|_0 = 0$, while $\\text{RHD} = \\left.\\frac{d}{dx}(x)\\right|_0 = 1 \\neq 0 \\implies$ NOT differentiable at $x = 0$.",
      "At $x = 1$: $\\text{LHD} = 1$, while $\\text{RHD} = \\left.\\frac{d}{dx}(x^2)\\right|_1 = 2 \\neq 1 \\implies$ NOT differentiable at $x = 1$."
    ],
    answer: "$f(x) = \\max\\{x, x^2\\}$ is NOT differentiable at **$x = 0$ and $x = 1$** (and differentiable everywhere else)."
  },
  {
    id: "ps2_21", set: "PS2", num: "PS2 · Q21", unit: "U5", difficulty: "Easy",
    title: "Differentiability of f(x) = x|x| at x = 0",
    nodes: ["diff_thm"],
    viz: { tab: "cont", preset: "ps2_q21" },
    statement: "Let $f(x) = x|x|$. What can be said about the differentiability of $f$ at $x = 0$?",
    hint: "Plug directly into $\\lim_{h\\to 0} \\frac{f(h)-f(0)}{h}$ — notice $h$ cancels cleanly leaving $|h| \\to 0$!",
    steps: [
      "Note $f(0) = 0\\cdot|0| = 0$ (and $f(x) = x^2$ for $x \\ge 0$, $-x^2$ for $x < 0$).",
      "Compute the difference quotient: $\\lim_{h\\to 0} \\frac{f(0+h) - f(0)}{h} = \\lim_{h\\to 0} \\frac{h|h|}{h} = \\lim_{h\\to 0} |h| = 0$.",
      "Hence $f$ **IS differentiable at $x = 0$** with $f'(0) = 0$! (Bonus insight: $f'(x) = 2|x|$ is continuous everywhere, so $f\\in C^1(\\mathbb{R})$, though $f''(0)$ does NOT exist!)"
    ],
    answer: "$f(x) = x|x|$ is **differentiable at $x = 0$ with $f'(0) = 0$** (it is $C^1$, though not twice differentiable at $0$)."
  },
  {
    id: "ps2_22", set: "PS2", num: "PS2 · Q22", unit: "U5", difficulty: "Medium",
    title: "Example of Differentiable f Whose Derivative f' Is Discontinuous",
    nodes: ["squeeze", "seq_criterion", "diff_thm"],
    viz: { tab: "cont", preset: "ps2_q19" },
    statement: "Give an explicit example of a function $f$ that is differentiable at $x_0$, yet whose derivative $f'(x)$ is NOT continuous at $x = x_0$.",
    hint: "Take $n = 2$ in PS2-Q19: $f(x) = x^2 \\sin(1/x)$ ($x\\neq 0$), $f(0)=0$ — check $f'(0)$ vs $\\lim_{x\\to 0} f'(x)$!",
    steps: [
      "Define $f(x) = x^2 \\sin(1/x)$ for $x \\neq 0$, and $f(0) = 0$, at $x_0 = 0$.",
      "Differentiability at $0$: $f'(0) = \\lim_{h\\to 0} \\frac{h^2\\sin(1/h) - 0}{h} = \\lim_{h\\to 0} h\\sin(1/h) = 0$ (by Squeeze: $|h\\sin(1/h)| \\le |h| \\to 0$).",
      "Derivative for $x \\neq 0$ (Product + Chain Rule): $f'(x) = 2x\\sin\\left(\\frac{1}{x}\\right) + x^2\\cos\\left(\\frac{1}{x}\\right)\\left(-\\frac{1}{x^2}\\right) = 2x\\sin\\left(\\frac{1}{x}\\right) - \\cos\\left(\\frac{1}{x}\\right)$.",
      "Discontinuity of $f'$ at $0$: as $x\\to 0$, $2x\\sin(1/x) \\to 0$, but $-\\cos(1/x)$ oscillates endlessly between $-1$ and $+1$ (take $x_k = \\frac{1}{k\\pi} \\to 0 \\implies f'(x_k) = -(-1)^k$ has no limit). Hence $f'$ is discontinuous at $0$!"
    ],
    answer: "$f(x) = x^2\\sin(1/x)$ ($x\\neq 0$), $f(0)=0$ at $x_0 = 0$: $f'(0) = 0$ exists, but $f'(x) = 2x\\sin(1/x) - \\cos(1/x)$ has no limit at $0$."
  },
  {
    id: "ps2_23", set: "PS2", num: "PS2 · Q23", unit: "U5", difficulty: "Easy",
    title: "Derivative from Functional Equation f(x+y) = f(x) + f(y) + xy",
    nodes: ["diff_thm"],
    statement: "If $f:\\mathbb{R}\\to\\mathbb{R}$ satisfies $f(x+y) = f(x) + f(y) + xy$ for all $x,y\\in\\mathbb{R}$ and $\\lim_{h\\to 0} \\frac{f(h)}{h} = 3$, find $f'(x)$.",
    hint: "Plug $y = h$ directly into the definition of derivative $f'(x) = \\lim_{h\\to 0} \\frac{f(x+h)-f(x)}{h}$!",
    steps: [
      "First note setting $x = y = 0$ yields $f(0) = f(0) + f(0) + 0 \\implies f(0) = 0$ (so $\\lim_{h\\to 0} f(h)/h = 3$ says $f'(0) = 3$).",
      "For any $x \\in \\mathbb{R}$, apply the functional equation with $y = h$: $f(x + h) - f(x) = f(h) + xh$.",
      "Divide by $h \\neq 0$ and take $h \\to 0$: $f'(x) = \\lim_{h\\to 0} \\frac{f(h) + xh}{h} = \\lim_{h\\to 0} \\frac{f(h)}{h} + x = 3 + x$."
    ],
    answer: "$f'(x) = x + 3$ (which integrates to $f(x) = \\frac{x^2}{2} + 3x$ since $f(0)=0$)."
  },

  // =========================================================================
  // BONUS: 3 UNSOLVED LECTURE NOTES HOMEWORK EXERCISES
  // =========================================================================
  {
    id: "hw_01", set: "HW", num: "Notes · p.15", unit: "U3", difficulty: "Easy",
    title: "Notes Exercise (p.15): Convergence of {1/2ⁿ}",
    nodes: ["archimedean", "seq_conv", "squeeze"],
    viz: { tab: "seq", preset: "inv_2n" },
    statement: "From Lecture Notes p. 15: Check the convergence and limit of the sequence $\\{x_n = \\frac{1}{2^n}\\}$ rigorously.",
    hint: "By induction (or Binomial Theorem $2^n = (1+1)^n > n$), squeeze $0 < \\frac{1}{2^n} < \\frac{1}{n}$!",
    steps: [
      "By the Binomial Theorem, $2^n = (1 + 1)^n = 1 + n + \\binom{n}{2} + \\cdots \\ge n + 1 > n$ for all $n \\in \\mathbb{N}$.",
      "Taking reciprocals yields $0 < \\frac{1}{2^n} < \\frac{1}{n}$ for all $n \\ge 1$.",
      "Since $\\lim 0 = 0$ and $\\lim \\frac{1}{n} = 0$ (Archimedean property), by the Squeeze Theorem $\\lim_{n\\to\\infty} \\frac{1}{2^n} = 0$."
    ],
    answer: "Converges to $0$ (by Squeeze Theorem via $0 < 1/2^n < 1/n$)."
  },
  {
    id: "hw_02", set: "HW", num: "Notes · p.32", unit: "U5", difficulty: "Medium",
    title: "Notes H.W. (p.32): Dirichlet Function Discontinuity Everywhere",
    nodes: ["cont_eps_delta", "seq_criterion"],
    statement: "From Lecture Notes p. 32: For Dirichlet's function $f(x) = 1$ ($x\\in\\mathbb{Q}$), $0$ ($x\\in\\mathbb{R}\\setminus\\mathbb{Q}$), find all points of continuity and discontinuity.",
    hint: "At EVERY point $c \\in \\mathbb{R}$, both rational and irrational sequences converge to $c$ — apply the Sequential Criterion!",
    steps: [
      "Let $c \\in \\mathbb{R}$ be ANY real number.",
      "Case 1 ($c \\in \\mathbb{Q}$, so $f(c) = 1$): Choose a sequence of irrational numbers $r_n = c + \\frac{\\sqrt{2}}{n} \\notin \\mathbb{Q}$. Then $r_n \\to c$, but $f(r_n) = 0 \\to 0 \\neq 1 = f(c)$.",
      "Case 2 ($c \\notin \\mathbb{Q}$, so $f(c) = 0$): By density of $\\mathbb{Q}$ in $\\mathbb{R}$, choose rationals $q_n \\in (c - \\frac{1}{n}, c + \\frac{1}{n})$. Then $q_n \\to c$, yet $f(q_n) = 1 \\to 1 \\neq 0 = f(c)$.",
      "By the Sequential Criterion, $f$ is discontinuous at EVERY $c \\in \\mathbb{R}$!"
    ],
    answer: "Points of continuity: **None ($\\emptyset$)**;\\; Points of discontinuity: **all of $\\mathbb{R}$**."
  },
  {
    id: "hw_03", set: "HW", num: "Notes · p.33", unit: "U5", difficulty: "Hard",
    title: "Notes Q (p.33): Thomae's (Popcorn) Function on (0, ∞)",
    nodes: ["open_closed", "archimedean", "cont_eps_delta", "seq_criterion"],
    statement: "From Lecture Notes p. 33: Construct a function $f:(0,\\infty)\\to\\mathbb{R}$ that is continuous at EVERY irrational point and discontinuous at EVERY rational point.",
    hint: "Define $f(p/q) = 1/q$ for reduced rationals and $f(x) = 0$ for irrationals! Why are there only FINITELY MANY rationals with $q \\le N$ near any irrational $c$?",
    steps: [
      "Define Thomae's (Popcorn) function $f:(0,\\infty)\\to\\mathbb{R}$ by $f(x) = \\frac{1}{q}$ if $x = \\frac{p}{q} \\in \\mathbb{Q}$ in lowest terms ($p,q\\in\\mathbb{N},\\, \\gcd(p,q)=1$), and $f(x) = 0$ if $x \\notin \\mathbb{Q}$.",
      "Discontinuous at every rational $c = p/q$: Take irrationals $r_n = c + \\frac{\\sqrt{2}}{n} \\to c$; then $f(r_n) = 0 \\not\\to \\frac{1}{q} = f(c)$ (Sequential Criterion).",
      "Continuous at every irrational $c > 0$ (where $f(c)=0$): Given $\\varepsilon > 0$, choose $N\\in\\mathbb{N}$ with $\\frac{1}{N} < \\varepsilon$ (Archimedean property).",
      "In the bounded interval $(c-1, c+1)$, there are only FINITELY MANY reduced rationals $\\frac{p}{q}$ with denominator $q \\le N$ (and none equals irrational $c$!). Let $\\delta > 0$ be smaller than the minimum distance from $c$ to all of them.",
      "Then for every $x$ with $|x - c| < \\delta$: either $x\\notin\\mathbb{Q}$ ($|f(x)-0|=0<\\varepsilon$) or $x=p/q$ has $q > N$, so $|f(x)-0| = \\frac{1}{q} < \\frac{1}{N} < \\varepsilon$. Hence continuous at $c$! $\\blacksquare$"
    ],
    answer: "**Thomae's function**: $f(p/q) = 1/q$ (reduced rational), $f(x) = 0$ (irrational)."
  }
];
