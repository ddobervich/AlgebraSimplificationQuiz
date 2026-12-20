import { Expr } from "./Expr.js";

function insertRandom(array, element) {
  const randomIndex = Math.floor(Math.random() * (array.length + 1));
  array.splice(randomIndex, 0, element);
  return array;
}

function exponentialTerm(base = "x", min = -10, max = 10) {
  let out = new Expr(base);
  out.pow(randomInt(min, max));
  return out;
}

function randomInt(min, max) {
  for (;;) {
    const val = Math.floor(Math.random() * (max - min + 1)) + min;
    if (val !== 0) return val;
    if (min === 0 && max === 0) return 0; // only possible value; avoid infinite loop
  }
}

// (a^b * c^d)^e
function multiplyInTrue() {
  const numTerms = randomInt(2, 3);
  const vars = Expr.randomVarNames(numTerms);
  const exponents = Array.from({ length: numTerms }, () => randomInt(-4, 4));
  const pow = Math.random() < 0.5 ? -randomInt(2, 5) : randomInt(2, 5);

  const out = [];
  const out2 = [];
  for (let i = 0; i < vars.length; i++) {
    let term = new Expr(vars[i]);
    term = term.pow(exponents[i]);
    out.push(term.toString());

    let term2 = new Expr(vars[i]);
    term2 = term2.pow(exponents[i]*pow);
    out2.push(term2.toString());
  }

  const expr1 = new Expr(out.join(" \\cdot ")).paren().pow(pow);
  const expr2 = new Expr(out2.join(" \\cdot "));

  const result =
    expr1.toString() +
    "\\quad \\longrightarrow \\quad " +
    expr2.toString();

  return { latex: result, explanation: explainPowerOfProduct(vars, exponents, pow) };
}

// root of (a^b * c^d)
function multiplyInRootTrue() {
  const numTerms = randomInt(2, 3);
  const vars = Expr.randomVarNames(numTerms);
  const exponents = Array.from({ length: numTerms }, () => randomInt(-4, 4));
  const pow = randomInt(2, 5);

  const out = [];
  const out2 = [];
  for (let i = 0; i < vars.length; i++) {
    let term = new Expr(vars[i]);
    term = term.pow(exponents[i]);
    out.push(term.toString());

    let term2 = new Expr(vars[i]);
    term2 = term2.pow(exponents[i]).root(pow);
    out2.push(term2.toString());
  }

  const expr1 = new Expr(out.join(" \\cdot ")).root(pow);
  const expr2 = out2.join(" \\cdot ");

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainRootOfProduct(vars, exponents, pow),
  };
}

// root of (a^b * c^d)
function multiplyInRootFalse() {
  const numTerms = randomInt(2, 3);
  const vars = Expr.randomVarNames(numTerms);
  const exponents = Array.from({ length: numTerms }, () => randomInt(-4, 4));
  const pow = randomInt(2, 5);

  const out = [];
  const out2 = [];
  for (let i = 0; i < vars.length; i++) {
    let term = new Expr(vars[i]);
    term = term.pow(exponents[i]);
    out.push(term.toString());

    let term2 = new Expr(vars[i]);
    term2 = term2.pow(exponents[i]).root(pow);
    out2.push(term2.toString());
  }

  const expr1 = new Expr(out.join(" + ")).root(pow);
  const expr2 = out2.join(" + ");

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainRootOfSum(pow),
  };
}

// (a^b / c^d)^e
function multiplyIn2True() {
  const numTerms = randomInt(1, 2);
  const vars = Expr.randomVarNames(numTerms);
  const exponents = Array.from({ length: numTerms }, () => randomInt(-4, 4));

  const numerTerms = vars.map((base, i) => new Expr(base).pow(exponents[i]));

  const numTerms2 = randomInt(1, 2);
  const vars2 = Expr.randomVarNames(numTerms2);
  const exponents2 = Array.from({ length: numTerms2 }, () => randomInt(-4, 4));

  const denomTerms = vars2.map((base, i) => new Expr(base).pow(exponents2[i]));

  const expon = Math.random() < 0.5 ? -randomInt(2, 5) : randomInt(2, 5);

  const expr1 = Expr.frac(
    numerTerms.join("\\cdot "),
    denomTerms.join("\\cdot ")
  )
    .paren()
    .pow(expon);

  const numerTerms2 = vars.map((base, i) =>
    new Expr(base).pow(exponents[i] * expon)
  );
  const denomTerms2 = vars2.map((base, i) =>
    new Expr(base).pow(exponents2[i] * expon)
  );

  const expr2 = Expr.frac(
    numerTerms2.join("\\cdot "),
    denomTerms2.join("\\cdot ")
  );

  return (
    expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString()
  );
}

// (a / b )^Q --> a^Q / b^Q
function multiplyIn3True(joinBy = "*") {
  if (joinBy === "*") joinBy = "\\cdot ";

  const numTerms = randomInt(2, 3);
  const vars = Expr.randomVarNames(numTerms);
  const exponents = Array.from({ length: numTerms }, () => randomInt(-4, 4));

  const numerTerms = vars.map((base, i) => new Expr(base).pow(exponents[i]));

  const numTerms2 = randomInt(1, 2);
  const vars2 = Expr.randomVarNames(numTerms2);
  const exponents2 = Array.from({ length: numTerms2 }, () => randomInt(-4, 4));

  const denomTerms = vars2.map((base, i) => new Expr(base).pow(exponents2[i]));

  const expon = Math.random() < 0.5 ? -randomInt(2, 5) : randomInt(2, 5);

  const expr1 = Expr.frac(numerTerms.join(joinBy), denomTerms.join(joinBy))
    .paren()
    .pow(expon);

  const expr2 = Expr.frac(
    new Expr(numerTerms.join(joinBy)).paren().pow(expon),
    new Expr(denomTerms.join(joinBy)).paren().pow(expon)
  );

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString(),
    explanation: explainPowerOfFraction(numerTerms.join(joinBy), denomTerms.join(joinBy), expon),
  };
}

function multiplyInRoot3True(joinBy = "*") {
  if (joinBy === "*") joinBy = "\\cdot ";

  const numTerms = randomInt(2, 3);
  const vars = Expr.randomVarNames(numTerms);
  const exponents = Array.from({ length: numTerms }, () => randomInt(-4, 4));

  const numerTerms = vars.map((base, i) => new Expr(base).pow(exponents[i]));

  const numTerms2 = randomInt(1, 2);
  const vars2 = Expr.randomVarNames(numTerms2);
  const exponents2 = Array.from({ length: numTerms2 }, () => randomInt(-4, 4));

  const denomTerms = vars2.map((base, i) => new Expr(base).pow(exponents2[i]));

  const expon = randomInt(2, 5);

  const expr1 = Expr.frac(
    numerTerms.join(joinBy),
    denomTerms.join(joinBy)
  ).root(expon);

  const expr2 = Expr.frac(
    new Expr(numerTerms.join(joinBy)).root(expon),
    new Expr(denomTerms.join(joinBy)).root(expon)
  );

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString(),
    explanation: explainRootOfFraction(numerTerms.join(joinBy), denomTerms.join(joinBy), expon),
  };
}

function multiplyIn2False() {
  const numTerms = randomInt(2, 3);
  const vars = Expr.randomVarNames(numTerms);
  const exponents = Array.from({ length: numTerms }, () => randomInt(-4, 4));

  const numerTerms = vars.map((base, i) => new Expr(base).pow(exponents[i]));

  const numTerms2 = randomInt(1, 2);
  const vars2 = Expr.randomVarNames(numTerms2);
  const exponents2 = Array.from({ length: numTerms2 }, () => randomInt(-4, 4));

  const denomTerms = vars2.map((base, i) => new Expr(base).pow(exponents2[i]));

  const expon = Math.random() < 0.5 ? -randomInt(2, 5) : randomInt(2, 5);

  const expr1 = Expr.frac(numerTerms.join("+"), denomTerms.join("+"))
    .paren()
    .pow(expon);

  const numerTerms2 = vars.map((base, i) =>
    new Expr(base).pow(exponents[i] * expon)
  );
  const denomTerms2 = vars2.map((base, i) =>
    new Expr(base).pow(exponents2[i] * expon)
  );

  const expr2 = Expr.frac(numerTerms2.join(" + "), denomTerms2.join(" + "));

  return (
    expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString()
  );
}

function multiplyInRoot2False() {
  const numTerms = randomInt(2, 3);
  const vars = Expr.randomVarNames(numTerms);
  const exponents = Array.from({ length: numTerms }, () => randomInt(-4, 4));

  const numerTerms = vars.map((base, i) => new Expr(base).pow(exponents[i]));

  const numTerms2 = randomInt(1, 2);
  const vars2 = Expr.randomVarNames(numTerms2);
  const exponents2 = Array.from({ length: numTerms2 }, () => randomInt(-4, 4));

  const denomTerms = vars2.map((base, i) => new Expr(base).pow(exponents2[i]));

  const expon = randomInt(2, 5);

  const expr1 = Expr.frac(numerTerms.join("+"), denomTerms.join("+")).root(
    expon
  );

  const numerTerms2 = vars.map((base, i) =>
    new Expr(base).pow(exponents[i]).root(expon)
  );
  const denomTerms2 = vars2.map((base, i) =>
    new Expr(base).pow(exponents2[i]).root(expon)
  );

  const expr2 = Expr.frac(numerTerms2.join(" + "), denomTerms2.join(" + "));

  return (
    expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString()
  );
}

function multiplyInFalse() {
  const numTerms = randomInt(2, 3);
  const vars = Expr.randomVarNames(numTerms);
  const exponents = Array.from({ length: numTerms }, () => randomInt(-4, 4));
  const pow = Math.random() < 0.5 ? -randomInt(2, 5) : randomInt(2, 5);

  const out = [];
  const out2 = [];
  for (let i = 0; i < vars.length; i++) {
    let term = new Expr(vars[i]);
    term = term.pow(exponents[i]);
    out.push(term.toString());

    let term2 = new Expr(vars[i]);
    term2 = term2.pow(exponents[i] * pow);
    out2.push(term2.toString());
  }

  const expr1 = new Expr(out.join(" + ")).paren().pow(pow);
  const expr2 = out2.join(" + ");

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainPowerOfSum(pow),
  };
}

// ----- "multiply in" explanations -----

// Exponent factor in a product like -3 · (-2): negatives after the first get parentheses.
const expFactor = (n) => (n < 0 ? `\\left(${n}\\right)` : `${n}`);
// The root symbol for an n-th root: \sqrt{...} for n = 2, \sqrt[n]{...} otherwise.
const rootOf = (n, s) => (n === 2 ? `\\sqrt{${s}}` : `\\sqrt[${n}]{${s}}`);

// Each variable's power x^a in its own color.
function coloredPowers(vars, exponents) {
  return vars.map((v, i) => `\\textcolor{${BLOCK_COLORS[i]}}{${new Expr(v).pow(exponents[i])}}`);
}

// (x^a · y^b)^p = (x^a)^p · (y^b)^p = x^{a·p} · y^{b·p}
function explainPowerOfProduct(vars, exponents, p) {
  const terms = coloredPowers(vars, exponents);
  const multiplied = vars.map((v, i) => `\\textcolor{${BLOCK_COLORS[i]}}{{${v}}^{${exponents[i]} \\cdot ${expFactor(p)}}}`);
  const results = vars.map((v, i) => `\\textcolor{${BLOCK_COLORS[i]}}{${new Expr(v).pow(exponents[i] * p)}}`);
  return [
    "A power applies to every factor of a product, and a power of a power multiplies the exponents:",
    `$$${group(times(...terms))}^{${p}} = ${times(...terms.map((t) => `${group(t)}^{${p}}`))} = ${times(...multiplied)} = ${times(...results)}$$`,
  ];
}

// ⁿ√(x^a · y^b) = (x^a · y^b)^{1/n} = (x^a)^{1/n} · (y^b)^{1/n} = ⁿ√(x^a) · ⁿ√(y^b)
function explainRootOfProduct(vars, exponents, n) {
  const terms = coloredPowers(vars, exponents);
  const oneOverN = frac(1, n);
  return [
    `A root is a power, $${rootOf(n, "X")} = X^{${oneOverN}}$, so it applies to every factor of a product:`,
    `$$${rootOf(n, times(...terms))} = ${group(times(...terms))}^{${oneOverN}} = ${times(...terms.map((t) => `${group(t)}^{${oneOverN}}`))} = ${times(...terms.map((t) => rootOf(n, t)))}$$`,
  ];
}

// (x^a + y^b)^p: a power does not apply to each term of a sum.
function explainPowerOfSum(p) {
  const value = p > 0 ? `${2 ** p}` : frac(1, 2 ** -p);
  return [
    "A power applies to every factor of a product, but not to each term of a sum.",
    `For example, $${group("1 + 1")}^{${p}} = 2^{${p}} = ${value}$, but $1^{${p}} + 1^{${p}} = 2$.`,
  ];
}

// ⁿ√(x^a + y^b): a root does not apply to each term of a sum.
function explainRootOfSum(n) {
  const example =
    n === 2
      ? `$\\sqrt{9 + 16} = \\sqrt{25} = 5$, but $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$`
      : `$${rootOf(n, "1 + 1")} = ${rootOf(n, "2")}$, but $${rootOf(n, "1")} + ${rootOf(n, "1")} = 2$`;
  return [
    "A root applies to every factor of a product, but not to each term of a sum.",
    `For example, ${example}.`,
  ];
}

// Spaces around "+" so colorBlocks recognizes a sum and groups it.
const spacedSum = (s) => s.replace(/\s*\+\s*/g, " + ");

// A colored block raised to a power, with parentheses so the power clearly covers the whole block.
function powerOfBlock(colored, p) {
  const grouped = colored.includes("\\left(") || !colored.includes("^") ? colored : group(colored);
  return `${grouped}^{${p}}`;
}

// (N/D)^p = (N · 1/D)^p = N^p · (1/D)^p = N^p / D^p
function explainPowerOfFraction(numer, denom, p) {
  const [n, d] = colorBlocks(spacedSum(numer), spacedSum(denom));
  const note = /\+/.test(numer)
    ? " This works even when the top or bottom is a sum, because each one stays together as a single group."
    : "";
  return [
    `A fraction is a product (the top times 1 over the bottom), so the power applies to the whole top and the whole bottom.${note}`,
    `$$${group(frac(n, d))}^{${p}} = ${group(times(n, frac(1, d)))}^{${p}} = ${times(powerOfBlock(n, p), `${group(frac(1, d))}^{${p}}`)} = ${frac(powerOfBlock(n, p), powerOfBlock(d, p))}$$`,
  ];
}

// ⁿ√(N/D) = ⁿ√(N · 1/D) = ⁿ√N · 1/ⁿ√D = ⁿ√N / ⁿ√D
function explainRootOfFraction(numer, denom, root) {
  const [n, d] = colorBlocks(spacedSum(numer), spacedSum(denom));
  const note = /\+/.test(numer)
    ? " This works even when the top or bottom is a sum, because each one stays together as a single group."
    : "";
  return [
    `A fraction is a product (the top times 1 over the bottom), so the root applies to the whole top and the whole bottom.${note}`,
    `$$${rootOf(root, frac(n, d))} = ${rootOf(root, times(n, frac(1, d)))} = ${times(rootOf(root, n), frac(1, rootOf(root, d)))} = ${frac(rootOf(root, n), rootOf(root, d))}$$`,
  ];
}

function moveDownTrue(joinBy = "*") {
  if (joinBy === "*") joinBy = "\\cdot ";

  const numTerms = 2;

  const numerVars = Expr.randomVarNames(numTerms);
  const numerExponents = Array.from({ length: numTerms }, () => randomInt(-9, 9));
  const numerator= numerVars.map((base, i) => new Expr(base).pow(numerExponents[i]));

  const denomVars = Expr.randomVarNames(numTerms);
  const denomExponents = Array.from({ length: numTerms }, () => randomInt(-9, 9));
  const denominator= denomVars.map((base, i) => new Expr(base).pow(denomExponents[i]));

  //create a single list from numerVars and denomVars
  const allVars = [...numerVars, ...denomVars];

  const A = new Expr(Expr.randomVarName(allVars));  // exclude used variables
  let B = randomInt(-9, 9);
  const toMove = A.pow(B)
  const moved = A.pow(-B)

  // insert toMove into a copy of numerator at randomIndex
  const numeratorCopy = [...numerator];
  const randomIndex = randomInt(0, numerator.length - 1);
  numerator.splice(randomIndex, 0, toMove);

  // insert moved into a copy of denominator at randomIndex2
  const denominatorCopy = [...denominator];
  const randomIndex2 = randomInt(0, denominator.length - 1);
  denominator.splice(randomIndex2, 0, moved);

  const expr2 = Expr.frac(numeratorCopy.join(joinBy), denominator.join(joinBy));
  const expr1 = Expr.frac(numerator.join(joinBy), denominatorCopy.join(joinBy));

  const isProduct = joinBy !== "+";
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString(),
    explanation: (isProduct ? explainMoveFactor : explainMoveTermOfSum)(
      numeratorCopy.map(String), denominatorCopy.map(String), A.toString(), B, randomIndex, randomIndex2
    ),
  };
}

// ----- "move up or down" explanations -----

// x^B in the "moving" color.
const movingPower = (base, exponent) =>
  `\\textcolor{${BLOCK_COLORS[0]}}{${new Expr(base).pow(exponent)}}`;

// Copy of `items` with `item` inserted at `index`.
const insertAt = (items, index, item) => [...items.slice(0, index), item, ...items.slice(index)];

// (n0 · x^B · n1) / (d0 · d1) = (n0·n1)/(d0·d1) · 1/x^{-B} = (n0·n1)/(d0 · x^{-B} · d1)
function explainMoveFactor(topTerms, bottomTerms, base, B, topIndex, bottomIndex) {
  const up = movingPower(base, B);
  const down = movingPower(base, -B);
  const topWith = times(...insertAt(topTerms, topIndex, up));
  const bottomWith = times(...insertAt(bottomTerms, bottomIndex, down));
  const rest = group(frac(times(...topTerms), times(...bottomTerms)));
  return [
    `A factor can move between the top and bottom of a fraction by changing the sign of its exponent, because $${up} = ${frac(1, down)}$:`,
    `$$${frac(topWith, times(...bottomTerms))} = ${times(rest, up)} = ${times(rest, group(frac(1, down)))} = ${frac(times(...topTerms), bottomWith)}$$`,
  ];
}

// (n0 + x^B + n1) / (d0 + d1): x^B is a term, so it can only move once it's in its own fraction.
function explainMoveTermOfSum(topTerms, bottomTerms, base, B, topIndex) {
  const up = movingPower(base, B);
  const down = movingPower(base, -B);
  const bottom = bottomTerms.join(" + ");
  const topWith = insertAt(topTerms, topIndex, up).join(" + ");
  const rest = frac(topTerms.join(" + "), bottom);
  return [
    "Changing the sign of an exponent to move it only works for a factor of the whole top or bottom. Here it is one term of a sum, so it can only move after it is split into its own fraction:",
    `$$${frac(topWith, bottom)} = ${rest} + ${frac(up, bottom)} = ${rest} + ${frac(1, times(down, group(bottom)))}$$`,
  ];
}

// a^{-k} / (a^{-k} · b^{-m} · c^{-n}) = a^{-k} · a^k · b^m · c^n = (a^k · b^m · c^n) / a^k
function explainSwapAllFactors(vars, exponents) {
  const power = (i, sign) => `\\textcolor{${BLOCK_COLORS[i]}}{${new Expr(vars[i]).pow(sign * exponents[i])}}`;
  const bottom = times(power(0, 1), power(1, 1), power(2, 1));
  const flipped = times(power(0, -1), power(1, -1), power(2, -1));
  return [
    "Each factor can move to the other level of the fraction by changing the sign of its exponent. Move the bottom factors up, then the top factor down:",
    `$$${frac(power(0, 1), bottom)} = ${times(power(0, 1), flipped)} = ${frac(flipped, power(0, -1))}$$`,
  ];
}

// a^{-k} / (a^{-k} + b^{-m} + c^{-n}): the bottom is a sum, so it moves only as one whole group.
function explainSwapSum(vars, exponents) {
  const power = (i, sign) => `\\textcolor{${BLOCK_COLORS[i]}}{${new Expr(vars[i]).pow(sign * exponents[i])}}`;
  const bottom = `${power(0, 1)} + ${power(1, 1)} + ${power(2, 1)}`;
  return [
    "Only factors can switch levels by changing the sign of an exponent. The bottom is a sum, so it can only move as one whole group, with an exponent of $-1$ on the whole group:",
    `$$${frac(power(0, 1), bottom)} = ${frac(`${group(bottom)}^{-1}`, power(0, -1))}$$`,
  ];
}

function cancelThingsFalse() {
  const expressions = [
    Expr.smallExpr(randomInt(1, 2)),
    Expr.smallExpr(randomInt(1, 2)),
  ];
  const aFirst = Math.random() < 0.5;
  const sum = aFirst ? expressions : [expressions[1], expressions[0]];
  const expr1 = expressions[0].over(sum.join(" + "));
  const expr2 = new Expr("1").over(expressions.slice(1, expressions.length));
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString(),
    explanation: explainTermOverSumWithIt(expressions[0], expressions[1], aFirst),
  };
}

function cancelThingsFalse2() {
  const expressions = [
    Expr.smallExpr(randomInt(1, 2)),
    Expr.smallExpr(randomInt(1, 2)),
  ];
  const aFirst = Math.random() < 0.5;
  const sum = aFirst ? expressions : [expressions[1], expressions[0]];
  const expr1 = expressions[0].over(sum.join(" + "));
  const expr2 = expressions.slice(1, expressions.length);

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainTermOverSumWithIt(expressions[0], expressions[1], aFirst),
  };
}

// `count` monomials like x^3y^2 that share no variables with each other.
function distinctMonomials(count, minVars = 1, maxVars = 2) {
  const names = Expr.randomVarNames(Expr.varNames.length);
  let next = 0;
  return Array.from({ length: count }, () => {
    const numVars = randomInt(minVars, maxVars);
    const vars = names.slice(next, next + numVars);
    next += numVars;
    return new Expr(vars.map((v) => new Expr(v).pow(randomInt(1, 5))).join(""));
  });
}

const coinFlip = () => Math.random() < 0.5;

// A / (A·B) --> 1 / B
function cancelWholeNumeratorTrue() {
  const [A, B] = distinctMonomials(2);
  const aFirst = coinFlip();
  const expr1 = A.over(aFirst ? A.times(B) : B.times(A));
  const expr2 = new Expr("1").over(B);
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString(),
    explanation: explainCancelWholeNumerator(A, B, aFirst),
  };
}

// (A·B) / (A·C) --> B / C
function cancelCommonFactorTrue() {
  const [A, B, C] = distinctMonomials(3);
  const aFirstTop = coinFlip();
  const aFirstBottom = coinFlip();
  const top = aFirstTop ? A.times(B) : B.times(A);
  const bottom = aFirstBottom ? A.times(C) : C.times(A);
  return {
    latex: top.over(bottom).toString() + "\\quad \\longrightarrow \\quad" + B.over(C).toString(),
    explanation: explainCancelCommonFactor(A, B, C, aFirstTop, aFirstBottom),
  };
}

// (A + B)·C / ((A + B)·D) --> C / D
function cancelCommonSumFactorTrue() {
  const [A, B, C, D] = distinctMonomials(4);
  const S = A.plus(B);
  const sFirstTop = coinFlip();
  const sFirstBottom = coinFlip();
  const top = sFirstTop ? S.times(C) : C.times(S);
  const bottom = sFirstBottom ? S.times(D) : D.times(S);
  return {
    latex: top.over(bottom).toString() + "\\quad \\longrightarrow \\quad" + C.over(D).toString(),
    explanation: explainCancelCommonFactor(S, C, D, sFirstTop, sFirstBottom),
  };
}

// (A·B + A·C) / A --> B + C
function cancelFactorFromEveryTermTrue() {
  const [A, B, C] = distinctMonomials(3);
  const expr1 = A.times(B).plus(A.times(C)).over(A);
  const expr2 = B.plus(C);
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainCancelFactorFromEveryTerm(A, B, C),
  };
}

// x^5 y^2 / (x^3 y^4) --> x^2 / y^2
function cancelPowersTrue() {
  const vars = Expr.randomVarNames(randomInt(2, 3));
  const numerExps = vars.map(() => randomInt(1, 9));
  const denomExps = numerExps.map((m) => {
    for (;;) {
      const n = randomInt(1, 9);
      if (n !== m) return n;
    }
  });

  const numer = vars.map((v, i) => new Expr(v).pow(numerExps[i])).join("");
  const denom = vars.map((v, i) => new Expr(v).pow(denomExps[i])).join("");
  const expr1 = Expr.frac(numer, denom);

  const topLeft = [];
  const bottomLeft = [];
  vars.forEach((v, i) => {
    const diff = numerExps[i] - denomExps[i];
    if (diff > 0) topLeft.push(new Expr(v).pow(diff));
    else bottomLeft.push(new Expr(v).pow(-diff));
  });
  const top = topLeft.length ? topLeft.join("") : "1";
  const expr2 = bottomLeft.length ? Expr.frac(top, bottomLeft.join("")) : new Expr(top);

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainCancelPowers(vars, numerExps, denomExps),
  };
}

// (A·B + C) / A --> B + C  (A is only a factor of one term)
function cancelFromOneTermFalse() {
  const [A, B, C] = distinctMonomials(3);
  const AB = A.times(B);
  const abFirst = Math.random() < 0.5;
  const expr1 = (abFirst ? AB.plus(C) : C.plus(AB)).over(A);
  const expr2 = abFirst ? B.plus(C) : C.plus(B);
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainCancelFromOneTerm(A, B, C, abFirst),
  };
}

// (A + B) / (A + C) --> B / C
function cancelMatchingTermsFalse() {
  const [A, B, C] = distinctMonomials(3);
  const aFirstTop = coinFlip();
  const aFirstBottom = coinFlip();
  const numer = aFirstTop ? A.plus(B) : B.plus(A);
  const denom = aFirstBottom ? A.plus(C) : C.plus(A);
  const expr1 = numer.over(denom);
  const expr2 = B.over(C);
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString(),
    explanation: explainCancelMatchingTerms(A, B, C, aFirstTop, aFirstBottom),
  };
}

// (A + B) / A --> B
function cancelTermOverItselfFalse() {
  const [A, B] = distinctMonomials(2);
  const aFirst = coinFlip();
  const numer = aFirst ? A.plus(B) : B.plus(A);
  const expr1 = numer.over(A);
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + B.toString(),
    explanation: explainCancelTermOverItself(A, B, aFirst),
  };
}

// ----- "cancel things" explanations -----
// Blocks are colored with colorBlocks/frac/times/group, defined with the other explanation helpers below.

const FACTORS_NOT_TERMS =
  "You can only cancel factors (things multiplied), not terms (things added).";

// Writes x and y in the given order.
const ordered = (xFirst, x, y, join) => (xFirst ? `${x} ${join} ${y}` : `${y} ${join} ${x}`);

// A / (A + B): A is a term on the bottom, so dividing it out leaves 1 + B/A, not B.
function explainTermOverSumWithIt(A, B, aFirst) {
  const [a, b] = colorBlocks(A, B);
  return [
    FACTORS_NOT_TERMS,
    `Dividing top and bottom by $${a}$ leaves a 1 where each $${a}$ was:`,
    `$$${frac(a, ordered(aFirst, a, b, "+"))} = ${frac(frac(a, a), ordered(aFirst, frac(a, a), frac(b, a), "+"))} = ${frac(1, ordered(aFirst, 1, frac(b, a), "+"))}$$`,
  ];
}

// A / (A·B) --> 1 / B
function explainCancelWholeNumerator(A, B, aFirst) {
  const [a, b] = colorBlocks(A, B);
  return [
    `A factor on both top and bottom cancels, because it divides to 1:`,
    `$$${frac(a, ordered(aFirst, a, b, "\\cdot"))} = ${times(group(frac(a, a)), group(frac(1, b)))} = ${times(1, frac(1, b))} = ${frac(1, b)}$$`,
  ];
}

// (A·B)/(A·C) --> B/C ; also used for ((A + B)·C)/((A + B)·D) with A + B as one block.
function explainCancelCommonFactor(A, B, C, aFirstTop, aFirstBottom) {
  const [a, b, c] = colorBlocks(A, B, C);
  return [
    `A factor on both top and bottom cancels, because it divides to 1:`,
    `$$${frac(ordered(aFirstTop, a, b, "\\cdot"), ordered(aFirstBottom, a, c, "\\cdot"))} = ${times(group(frac(a, a)), group(frac(b, c)))} = ${frac(b, c)}$$`,
  ];
}

// (A·B + A·C) / A --> B + C
function explainCancelFactorFromEveryTerm(A, B, C) {
  const [a, b, c] = colorBlocks(A, B, C);
  return [
    `$${a}$ is a factor of every term on top, so factor it out; then it cancels:`,
    `$$${frac(`${times(a, b)} + ${times(a, c)}`, a)} = ${frac(times(a, group(`${b} + ${c}`)), a)} = ${b} + ${c}$$`,
  ];
}

// x^5 y^2 / (x^3 y^4): matching bases cancel; subtract exponents, and what's left stays on the bigger side.
function explainCancelPowers(vars, numerExps, denomExps) {
  const colored = (v, i, e) => `\\textcolor{${BLOCK_COLORS[i]}}{${new Expr(v).pow(e)}}`;
  const top = vars.map((v, i) => colored(v, i, numerExps[i])).join("");
  const bottom = vars.map((v, i) => colored(v, i, denomExps[i])).join("");
  const pieces = vars.map((v, i) => group(frac(colored(v, i, numerExps[i]), colored(v, i, denomExps[i]))));
  const leftovers = vars.map((v, i) => {
    const m = numerExps[i], n = denomExps[i];
    return m > n ? colored(v, i, `${m}-${n}`) : frac(1, colored(v, i, `${n}-${m}`));
  });
  // The simplified answer, built the same way as in cancelPowersTrue but colored.
  const answerTop = [];
  const answerBottom = [];
  vars.forEach((v, i) => {
    const diff = numerExps[i] - denomExps[i];
    if (diff > 0) answerTop.push(colored(v, i, diff));
    else answerBottom.push(colored(v, i, -diff));
  });
  const aTop = answerTop.length ? answerTop.join("") : "1";
  const answer = answerBottom.length ? frac(aTop, answerBottom.join("")) : aTop;
  return [
    `Each base on top cancels with the same base on the bottom. Subtract the exponents, and whatever is left stays on the side that had more:`,
    `$$${frac(top, bottom)} = ${times(...pieces)} = ${times(...leftovers)} = ${answer}$$`,
  ];
}

// (A·B + C) / A --> B + C/A (only the first term has A as a factor)
function explainCancelFromOneTerm(A, B, C, abFirst) {
  const [a, b, c] = colorBlocks(A, B, C);
  const ab = times(a, b);
  return [
    `To cancel $${a}$, it has to be a factor of the whole top, but it is only a factor of one term. Split the fraction to see what really happens:`,
    `$$${frac(ordered(abFirst, ab, c, "+"), a)} = ${ordered(abFirst, frac(ab, a), frac(c, a), "+")} = ${ordered(abFirst, b, frac(c, a), "+")}$$`,
  ];
}

// (A + B) / (A + C): nothing cancels.
function explainCancelMatchingTerms(A, B, C, aFirstTop, aFirstBottom) {
  const [a, b, c] = colorBlocks(A, B, C);
  return [
    FACTORS_NOT_TERMS,
    `$${a}$ is added on the top and on the bottom, so it is a term, not a factor. Nothing cancels: $${frac(ordered(aFirstTop, a, b, "+"), ordered(aFirstBottom, a, c, "+"))}$ is already fully simplified.`,
  ];
}

// (A + B) / A --> 1 + B/A
function explainCancelTermOverItself(A, B, aFirst) {
  const [a, b] = colorBlocks(A, B);
  return [
    FACTORS_NOT_TERMS,
    `Split the fraction instead. $${a}$ over $${a}$ leaves 1, not 0:`,
    `$$${frac(ordered(aFirst, a, b, "+"), a)} = ${ordered(aFirst, frac(a, a), frac(b, a), "+")} = ${ordered(aFirst, 1, frac(b, a), "+")}$$`,
  ];
}

// C / (A + B) --> C/A + C/B
function splitApartFalse() {
  const expressions = [
    Expr.smallExpr(randomInt(1, 1)),
    Expr.smallExpr(randomInt(1, 1)),
  ];

  const numer = Expr.smallExpr(randomInt(1, 1));

  const expr1 = numer.copy().over(expressions[0] + "+" + expressions[1]);
  const expr2 = numer
    .copy()
    .over(expressions[0])
    .plus(numer.copy().over(expressions[1]));

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString(),
    explanation: explainSumOnBottom(expressions[0], expressions[1], numer),
  };
}

// C / (A·B) --> C/A · C/B
function splitApartFalse2() {
  const expressions = [
    Expr.smallExpr(randomInt(1, 1)),
    Expr.smallExpr(randomInt(1, 1)),
  ];

  const numer = Expr.smallExpr(randomInt(1, 1));

  const expr1 = numer.copy().over(expressions[0] + "\\cdot " + expressions[1]);
  const expr2 = numer
    .copy()
    .over(expressions[0])
    .times(numer.copy().over(expressions[1]));

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString(),
    explanation: explainSplitProductDenominator(expressions[0], expressions[1], numer, true, true),
  };
}

// (A + B) / C --> A/C + B/C
function splitApartTrue() {
  const expressions = [Expr.smallExpr(1), Expr.smallExpr(1)];

  const denom = Expr.smallExpr(1);

  const expr1 = expressions[0]
    .copy()
    .plus(expressions[1].copy())
    .over(denom.copy());
  const expr2 = expressions[0]
    .over(denom.copy())
    .plus(expressions[1].over(denom.copy()));

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad" + expr2.toString(),
    explanation: explainSplitSumOnTop(expressions[0], expressions[1], denom),
  };
}

// Sum of two terms in random order.
function shuffledSum(a, b) {
  return Math.random() < 0.5 ? a.plus(b) : b.plus(a);
}

// (A·B) / (C·D) --> A/C · B/D  (any pairing of top and bottom factors)
function splitProductFractionTrue() {
  const [A, B, C, D] = distinctMonomials(4, 1, 1);
  const aFirstTop = coinFlip();
  const cFirstBottom = coinFlip();
  const aWithC = coinFlip(); // which bottom factor goes under A
  const aPieceFirst = coinFlip(); // order of the two fractions in the answer
  const top = aFirstTop ? A.times(B) : B.times(A);
  const bottom = cFirstBottom ? C.times(D) : D.times(C);
  const [underA, underB] = aWithC ? [C, D] : [D, C];
  const pieceA = A.over(underA);
  const pieceB = B.over(underB);
  const expr2 = aPieceFirst ? pieceA.times(pieceB) : pieceB.times(pieceA);
  return {
    latex: top.over(bottom).toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainSplitProductFraction(A, B, C, D, { aFirstTop, cFirstBottom, aWithC, aPieceFirst }),
  };
}

// C / (A·B) --> C/A · 1/B
function splitProductDenominatorTrue() {
  const [A, B, C] = distinctMonomials(3, 1, 1);
  const aFirstBottom = coinFlip();
  const cPieceFirst = coinFlip();
  const expr1 = C.over(aFirstBottom ? A.times(B) : B.times(A));
  const pieceC = C.over(A);
  const pieceOne = new Expr("1").over(B);
  const expr2 = cPieceFirst ? pieceC.times(pieceOne) : pieceOne.times(pieceC);
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainSplitProductDenominator(A, B, C, aFirstBottom, cPieceFirst),
  };
}

// (A·B) / C --> A · B/C
function pullFactorOutTrue() {
  const [A, B, C] = distinctMonomials(3, 1, 1);
  const aFirstTop = coinFlip();
  const expr1 = (aFirstTop ? A.times(B) : B.times(A)).over(C);
  const expr2 = A.times(B.over(C));
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainPullFactorOut(A, B, C, aFirstTop),
  };
}

// A/C + B/C --> (A + B) / C
function combineSameDenominatorTrue() {
  const [A, B, C] = distinctMonomials(3, 1, 1);
  const expr1 = A.over(C).plus(B.over(C));
  const expr2 = A.plus(B).over(C);
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainCombineSameDenominator(A, B, C),
  };
}

// (A + B) / (C + D) --> A/C + B/D
function splitSumDenominatorFalse() {
  const [A, B, C, D] = distinctMonomials(4, 1, 1);
  const expr1 = A.plus(B).over(C.plus(D));
  const expr2 = A.over(C).plus(B.over(D));
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainSplitSumOverSum(A, B, C, D),
  };
}

// (A·B) / C --> A/C · B/C
function splitProductNumeratorFalse() {
  const [A, B, C] = distinctMonomials(3, 1, 1);
  const expr1 = A.times(B).over(C);
  const expr2 = A.over(C).times(B.over(C));
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainSplitProductNumerator(A, B, C),
  };
}

// (A + B) / C --> A/C + B  (only one term divided)
function splitOneTermFalse() {
  const [A, B, C] = distinctMonomials(3, 1, 1);
  const expr1 = A.plus(B).over(C);
  const expr2 = shuffledSum(A.over(C), B);
  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: explainSplitSumOnTop(A, B, C),
  };
}

// ----- "split apart" explanations -----

const SUM_ON_TOP_SPLITS =
  "A sum on top can be split: every term gets divided by the whole bottom.";
const SUM_ON_BOTTOM_DOES_NOT =
  "A sum on the bottom can't be split into separate fractions.";
const EACH_FACTOR_ONCE =
  "A fraction of products splits into a product of fractions, using each factor exactly once, on the level it started on.";
const OTHER_WAY =
  "Because the order of multiplication doesn't matter, you could also split it the other way:";

// C / (A + B): nothing to split.
function explainSumOnBottom(A, B, C) {
  const [a, b, c] = colorBlocks(A, B, C);
  return [
    SUM_ON_BOTTOM_DOES_NOT,
    `$${frac(c, `${a} + ${b}`)}$ is already fully simplified.`,
  ];
}

// (A + B) / C = (A + B)·(1/C) = A/C + B/C
function explainSplitSumOnTop(A, B, C) {
  const [a, b, c] = colorBlocks(A, B, C);
  const oneOverC = group(frac(1, c));
  return [
    SUM_ON_TOP_SPLITS,
    `$$${frac(`${a} + ${b}`, c)} = ${times(group(`${a} + ${b}`), oneOverC)} = ${times(a, oneOverC)} + ${times(b, oneOverC)} = ${frac(a, c)} + ${frac(b, c)}$$`,
  ];
}

// (A + B) / (C + D) = A/(C + D) + B/(C + D)
function explainSplitSumOverSum(A, B, C, D) {
  const [a, b, c, d] = colorBlocks(A, B, C, D);
  const bottom = `${c} + ${d}`;
  return [
    `${SUM_ON_TOP_SPLITS} ${SUM_ON_BOTTOM_DOES_NOT}`,
    `$$${frac(`${a} + ${b}`, bottom)} = ${frac(a, bottom)} + ${frac(b, bottom)}$$`,
  ];
}

// (A·B) / (C·D) = A/C · B/D in the pairing and order shown.
function explainSplitProductFraction(A, B, C, D, { aFirstTop, cFirstBottom, aWithC, aPieceFirst }) {
  const [a, b, c, d] = colorBlocks(A, B, C, D);
  const [underA, underB] = aWithC ? [c, d] : [d, c];
  const pieceA = group(frac(a, underA));
  const pieceB = group(frac(b, underB));
  const start = frac(ordered(aFirstTop, a, b, "\\cdot"), ordered(cFirstBottom, c, d, "\\cdot"));
  return [
    EACH_FACTOR_ONCE,
    `$$${start} = ${aPieceFirst ? times(pieceA, pieceB) : times(pieceB, pieceA)}$$`,
    OTHER_WAY,
    `$$${start} = ${times(group(frac(a, underB)), group(frac(b, underA)))}$$`,
  ];
}

// C / (A·B) = C/A · 1/B: C is used once, so the other piece gets a 1 on top.
function explainSplitProductDenominator(A, B, C, aFirstBottom, cPieceFirst) {
  const [a, b, c] = colorBlocks(A, B, C);
  const pieceC = group(frac(c, a));
  const pieceOne = group(frac(1, b));
  const start = frac(c, ordered(aFirstBottom, a, b, "\\cdot"));
  return [
    `${EACH_FACTOR_ONCE} $${c}$ appears once, so the other piece gets a 1 on top:`,
    `$$${start} = ${cPieceFirst ? times(pieceC, pieceOne) : times(pieceOne, pieceC)}$$`,
    OTHER_WAY,
    `$$${start} = ${times(group(frac(1, a)), group(frac(c, b)))}$$`,
  ];
}

// (A·B) / C = A/1 · B/C = A · B/C
function explainPullFactorOut(A, B, C, aFirstTop) {
  const [a, b, c] = colorBlocks(A, B, C);
  const start = frac(ordered(aFirstTop, a, b, "\\cdot"), c);
  return [
    `${EACH_FACTOR_ONCE} A factor with nothing under it can be written over 1:`,
    `$$${start} = ${times(group(frac(a, 1)), group(frac(b, c)))} = ${times(a, group(frac(b, c)))}$$`,
    OTHER_WAY,
    `$$${start} = ${times(group(frac(a, c)), group(frac(b, 1)))} = ${times(group(frac(a, c)), b)}$$`,
  ];
}

// (A·B) / C: C divides only one factor.
function explainSplitProductNumerator(A, B, C) {
  const [a, b, c] = colorBlocks(A, B, C);
  const start = frac(times(a, b), c);
  return [
    `${EACH_FACTOR_ONCE} $${c}$ appears once, so only one factor gets divided by it:`,
    `$$${start} = ${times(a, group(frac(b, c)))}$$`,
    OTHER_WAY,
    `$$${start} = ${times(group(frac(a, c)), b)}$$`,
  ];
}

// A/C + B/C = A·(1/C) + B·(1/C) = (A + B)·(1/C) = (A + B)/C
function explainCombineSameDenominator(A, B, C) {
  const [a, b, c] = colorBlocks(A, B, C);
  const oneOverC = group(frac(1, c));
  return [
    "Fractions with the same bottom can be combined by adding their tops:",
    `$$${frac(a, c)} + ${frac(b, c)} = ${times(a, oneOverC)} + ${times(b, oneOverC)} = ${times(group(`${a} + ${b}`), oneOverC)} = ${frac(`${a} + ${b}`, c)}$$`,
  ];
}

// ---------- fractions in fractions ----------

// Returns a function that makes blocks with no variables in common.
// Each block is a single term (x^3), a product (x^2 · y) or a sum (x^2 + y).
// Sums get parentheses automatically when multiplied (see Expr.times).
function blockMaker() {
  const names = Expr.randomVarNames(Expr.varNames.length);
  let next = 0;
  const term = () => new Expr(names[next++]).pow(randomInt(1, 4));
  return () => {
    const r = Math.random();
    if (r < 0.5) return term();
    if (r < 0.75) return term().times(term());
    return term().plus(term());
  };
}

// Product shown with a dot, without wrapping fractions that contain sums in parentheses.
function fracTimesFrac(f1, f2) {
  return new Expr(`${f1} \\cdot ${f2}`);
}

function arrow(expr1, expr2) {
  return expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString();
}

// ----- Explanations -----
// A generator may return { latex, explanation } instead of a plain LaTeX string.
// `explanation` is an array of paragraphs. Inside a paragraph, $...$ is inline math;
// a paragraph that is entirely $$...$$ is shown as a displayed equation.

// Explanations are written as LaTeX strings rather than with Expr, so each block can be
// colored and grouped once without Expr.times adding a second set of parentheses.

// One color per block (A, B, C, D), used the same way in the text and the equations.
const BLOCK_COLORS = ["#6a1b9a", "#2e7d32", "#e65100", "#0277bd"];

// Colors each block; blocks with more than one term (a product or a sum) also get parentheses
// so a student can see where each one starts and ends.
function colorBlocks(...blocks) {
  return blocks.map((block, i) => {
    const s = block.toString();
    const grouped = /\\cdot|\s\+\s/.test(s) ? `\\left(${s}\\right)` : s;
    return `\\textcolor{${BLOCK_COLORS[i]}}{${grouped}}`;
  });
}

const frac = (top, bottom) => `\\frac{${top}}{${bottom}}`;
const times = (...factors) => factors.join(" \\cdot ");
const group = (s) => `\\left(${s}\\right)`;

// (A/B) / C = (A/B)·(1/C) = A / (B·C)
function explainFracOverTerm(A, B, C) {
  const [a, b, c] = colorBlocks(A, B, C);
  return [
    `Dividing by $${c}$ is the same as multiplying by $${frac(1, c)}$:`,
    `$$${frac(frac(a, b), c)} = ${times(group(frac(a, b)), group(frac(1, c)))} = ${frac(a, times(b, c))}$$`,
    `So $${c}$ goes in the denominator.`,
  ];
}

// A / (B/C) = A·(C/B) = (A·C) / B
function explainTermOverFrac(A, B, C) {
  const [a, b, c] = colorBlocks(A, B, C);
  return [
    `Dividing by a fraction is the same as multiplying by its reciprocal (flip it):`,
    `$$${frac(a, frac(b, c))} = ${times(a, group(frac(c, b)))} = ${frac(times(a, c), b)}$$`,
    `So $${c}$ moves up to the numerator.`,
  ];
}

// (A/B) / (C/D) = (A/B)·(D/C) = (A·D) / (B·C)
function explainFracOverFrac(A, B, C, D) {
  const [a, b, c, d] = colorBlocks(A, B, C, D);
  return [
    `Dividing by a fraction is the same as multiplying by its reciprocal (flip it):`,
    `$$${frac(frac(a, b), frac(c, d))} = ${times(group(frac(a, b)), group(frac(d, c)))} = ${frac(times(a, d), times(b, c))}$$`,
  ];
}

// (A/B) / C --> A / (B·C)
function fracOverTermTrue() {
  const block = blockMaker();
  const [A, B, C] = [block(), block(), block()];
  return {
    latex: arrow(A.over(B).over(C), A.over(B.times(C))),
    explanation: explainFracOverTerm(A, B, C),
  };
}

// (A/B) / C --> (A·C) / B
function fracOverTermFalse() {
  const block = blockMaker();
  const [A, B, C] = [block(), block(), block()];
  return {
    latex: arrow(A.over(B).over(C), A.times(C).over(B)),
    explanation: explainFracOverTerm(A, B, C),
  };
}

// A / (B/C) --> (A·C) / B
function termOverFracTrue() {
  const block = blockMaker();
  const [A, B, C] = [block(), block(), block()];
  return {
    latex: arrow(A.over(B.over(C)), A.times(C).over(B)),
    explanation: explainTermOverFrac(A, B, C),
  };
}

// A / (B/C) --> A / (B·C)
function termOverFracFalse() {
  const block = blockMaker();
  const [A, B, C] = [block(), block(), block()];
  return {
    latex: arrow(A.over(B.over(C)), A.over(B.times(C))),
    explanation: explainTermOverFrac(A, B, C),
  };
}

// (A/B) / (C/D) --> (A·D) / (B·C)
function fracOverFracTrue() {
  const block = blockMaker();
  const [A, B, C, D] = [block(), block(), block(), block()];
  return {
    latex: arrow(A.over(B).over(C.over(D)), A.times(D).over(B.times(C))),
    explanation: explainFracOverFrac(A, B, C, D),
  };
}

// (A/B) / (C/D) --> A/B · D/C
function fracOverFracReciprocalTrue() {
  const block = blockMaker();
  const [A, B, C, D] = [block(), block(), block(), block()];
  return {
    latex: arrow(A.over(B).over(C.over(D)), fracTimesFrac(A.over(B), D.over(C))),
    explanation: explainFracOverFrac(A, B, C, D),
  };
}

// (A/B) / (C/D) --> (A·C) / (B·D)
function fracOverFracStraightAcrossFalse() {
  const block = blockMaker();
  const [A, B, C, D] = [block(), block(), block(), block()];
  return {
    latex: arrow(A.over(B).over(C.over(D)), A.times(C).over(B.times(D))),
    explanation: explainFracOverFrac(A, B, C, D),
  };
}

// (A + B/C) / D --> (A·C + B) / (C·D)   (term order in the sum is random)
function sumWithFracOverTermTrue() {
  const [A, B, C, D] = distinctMonomials(4, 1, 1);
  const fracFirst = Math.random() < 0.5;
  const top1 = fracFirst ? B.over(C).plus(A) : A.plus(B.over(C));
  const top2 = fracFirst ? B.plus(A.times(C)) : A.times(C).plus(B);
  return arrow(top1.over(D), top2.over(C.times(D)));
}

// (A + B/C) / D --> (A + B) / (C·D)
function sumWithFracOverTermFalse() {
  const [A, B, C, D] = distinctMonomials(4, 1, 1);
  const fracFirst = Math.random() < 0.5;
  const top1 = fracFirst ? B.over(C).plus(A) : A.plus(B.over(C));
  const top2 = fracFirst ? B.plus(A) : A.plus(B);
  return arrow(top1.over(D), top2.over(C.times(D)));
}

// A / (B/C + D): combine the bottom over C, then flip.  `fracFirst`: whether B/C comes first in the sum.
function explainTermOverSumWithFrac(A, B, C, D, fracFirst) {
  const [a, b, c, d] = colorBlocks(A, B, C, D);
  const sum = (x, y) => (fracFirst ? `${x} + ${y}` : `${y} + ${x}`);
  const cd = times(c, d);
  return [
    `First combine the bottom into one fraction, using the common denominator $${c}$:`,
    `$$${sum(frac(b, c), d)} = ${sum(frac(b, c), frac(cd, c))} = ${frac(sum(b, cd), c)}$$`,
    `Then multiply by the reciprocal of that fraction (flip it):`,
    `$$${frac(a, sum(frac(b, c), d))} = ${frac(a, frac(sum(b, cd), c))} = ${times(a, group(frac(c, sum(b, cd))))} = ${frac(times(a, c), sum(b, cd))}$$`,
    `So every term on the bottom gets multiplied by $${c}$, including $${d}$.`,
  ];
}

// 1 / (1/A + 1/B): combine the bottom over A·B, then flip.
function explainReciprocalOfSum(A, B) {
  const [a, b] = colorBlocks(A, B);
  const ab = times(a, b);
  return [
    `First combine the bottom into one fraction, using the common denominator $${ab}$:`,
    `$$${frac(1, a)} + ${frac(1, b)} = ${frac(b, ab)} + ${frac(a, ab)} = ${frac(`${a} + ${b}`, ab)}$$`,
    `Then flip it:`,
    `$$${frac(1, `${frac(1, a)} + ${frac(1, b)}`)} = ${frac(1, frac(`${a} + ${b}`, ab))} = ${frac(ab, `${a} + ${b}`)}$$`,
    `You can't flip each piece of a sum separately; combine into one fraction first.`,
  ];
}

// A / (B/C + D) --> (A·C) / (B + C·D)
function termOverSumWithFracTrue() {
  const [A, B, C, D] = distinctMonomials(4, 1, 1);
  const fracFirst = Math.random() < 0.5;
  const bottom1 = fracFirst ? B.over(C).plus(D) : D.plus(B.over(C));
  const bottom2 = fracFirst ? B.plus(C.times(D)) : C.times(D).plus(B);
  return {
    latex: arrow(A.over(bottom1), A.times(C).over(bottom2)),
    explanation: explainTermOverSumWithFrac(A, B, C, D, fracFirst),
  };
}

// A / (B/C + D) --> (A·C) / (B + D)
function termOverSumWithFracFalse() {
  const [A, B, C, D] = distinctMonomials(4, 1, 1);
  const fracFirst = Math.random() < 0.5;
  const bottom1 = fracFirst ? B.over(C).plus(D) : D.plus(B.over(C));
  const bottom2 = fracFirst ? B.plus(D) : D.plus(B);
  return {
    latex: arrow(A.over(bottom1), A.times(C).over(bottom2)),
    explanation: explainTermOverSumWithFrac(A, B, C, D, fracFirst),
  };
}

// 1 / (1/A + 1/B) --> (A·B) / (A + B)
function reciprocalOfSumTrue() {
  const [A, B] = distinctMonomials(2, 1, 1);
  const one = new Expr("1");
  return {
    latex: arrow(one.over(one.over(A).plus(one.over(B))), A.times(B).over(A.plus(B))),
    explanation: explainReciprocalOfSum(A, B),
  };
}

// 1 / (1/A + 1/B) --> A + B
function reciprocalOfSumFalse() {
  const [A, B] = distinctMonomials(2, 1, 1);
  const one = new Expr("1");
  return {
    latex: arrow(one.over(one.over(A).plus(one.over(B))), A.plus(B)),
    explanation: explainReciprocalOfSum(A, B),
  };
}

function moveItSwap(joinBy = "*") {
  //if (joinBy === "*") joinBy = "\\cdot ";

  const vars = Expr.randomVarNames(3);
  const exponents = Array.from({ length: 3 }, () => randomInt(-9, -1));
  const A1 = new Expr(vars[0]).pow(exponents[0]);
  const B1 = new Expr(vars[1]).pow(exponents[1]);
  const C1 = new Expr(vars[2]).pow(exponents[2]);

  const A2 = new Expr(vars[0]).pow(exponents[0] * -1);
  const B2 = new Expr(vars[1]).pow(exponents[1] * -1);
  const C2 = new Expr(vars[2]).pow(exponents[2] * -1);

  const numerator1 = Expr.makeExpression("A1", { A1 });
  const denominator1 = Expr.makeExpression("A1" + joinBy + "B1" + joinBy + "C1", { A1, B1, C1 });

  const numerator2 = Expr.makeExpression("A2", { A2 });
  const denominator2 = Expr.makeExpression("A2" + joinBy + "B2" + joinBy + "C2", { A2, B2, C2 });

  const expr1 = numerator1.over(denominator1);
  const expr2 = denominator2.over(numerator2);

  return {
    latex: expr1.toString() + "\\quad \\longrightarrow \\quad " + expr2.toString(),
    explanation: joinBy === "+" ? explainSwapSum(vars, exponents) : explainSwapAllFactors(vars, exponents),
  };
}

const allProblems = [
  {
    problem: () => multiplyInTrue(),
    answer: true,
    displayName: "multiply in"
  },
  {
    problem: () => multiplyInRootTrue(),
    answer: true,
    displayName: "multiply in"
  },
  {
    problem: () => multiplyInRootFalse(),
    answer: false,
    displayName: "multiply in"
  },
  {
    problem: () => multiplyIn3True(),
    answer: true,
    displayName: "multiply in"
  },
  {
    problem: () => multiplyIn3True("+"),
    answer: true,
    displayName: "multiply in"
  },
  {
    problem: () => multiplyInRoot3True(),
    answer: true,
    displayName: "multiply in"
  },
  {
    problem: () => multiplyInRoot3True("+"),
    answer: true,
    displayName: "multiply in"
  },
  {
    problem: () => multiplyInFalse(),
    answer: false,
    displayName: "multiply in"
  },
  {
    problem: () => cancelThingsFalse(),
    answer: false,
    displayName: "cancel things"
  },
  {
    problem: () => cancelThingsFalse2(),
    answer: false,
    displayName: "cancel things"
  },
  {
    problem: () => cancelWholeNumeratorTrue(),
    answer: true,
    displayName: "cancel things"
  },
  {
    problem: () => cancelCommonFactorTrue(),
    answer: true,
    displayName: "cancel things"
  },
  {
    problem: () => cancelCommonSumFactorTrue(),
    answer: true,
    displayName: "cancel things"
  },
  {
    problem: () => cancelFactorFromEveryTermTrue(),
    answer: true,
    displayName: "cancel things"
  },
  {
    problem: () => cancelPowersTrue(),
    answer: true,
    displayName: "cancel things"
  },
  {
    problem: () => cancelFromOneTermFalse(),
    answer: false,
    displayName: "cancel things"
  },
  {
    problem: () => cancelMatchingTermsFalse(),
    answer: false,
    displayName: "cancel things"
  },
  {
    problem: () => cancelTermOverItselfFalse(),
    answer: false,
    displayName: "cancel things"
  },
  {
    problem: () => splitApartFalse(),
    answer: false,
    displayName: "split apart"
  },
  {
    problem: () => splitApartFalse2(),
    answer: false,
    displayName: "split apart"
  },
  {
    problem: () => splitApartTrue(),
    answer: true,
    displayName: "split apart"
  },
  {
    problem: () => splitProductFractionTrue(),
    answer: true,
    displayName: "split apart"
  },
  {
    problem: () => splitProductDenominatorTrue(),
    answer: true,
    displayName: "split apart"
  },
  {
    problem: () => pullFactorOutTrue(),
    answer: true,
    displayName: "split apart"
  },
  {
    problem: () => combineSameDenominatorTrue(),
    answer: true,
    displayName: "split apart"
  },
  {
    problem: () => splitSumDenominatorFalse(),
    answer: false,
    displayName: "split apart"
  },
  {
    problem: () => splitProductNumeratorFalse(),
    answer: false,
    displayName: "split apart"
  },
  {
    problem: () => splitOneTermFalse(),
    answer: false,
    displayName: "split apart"
  },
  { problem: () => fracOverTermTrue(), answer: true, displayName: "fractions in fractions" },
  { problem: () => fracOverTermFalse(), answer: false, displayName: "fractions in fractions" },
  { problem: () => termOverFracTrue(), answer: true, displayName: "fractions in fractions" },
  { problem: () => termOverFracFalse(), answer: false, displayName: "fractions in fractions" },
  { problem: () => fracOverFracTrue(), answer: true, displayName: "fractions in fractions" },
  { problem: () => fracOverFracReciprocalTrue(), answer: true, displayName: "fractions in fractions" },
  { problem: () => fracOverFracStraightAcrossFalse(), answer: false, displayName: "fractions in fractions" },
  { problem: () => termOverSumWithFracFalse(), answer: false, displayName: "fractions in fractions" },
  { problem: () => reciprocalOfSumFalse(), answer: false, displayName: "fractions in fractions" },
  {
    problem: () => moveDownTrue(),
    answer: true,
    displayName: "move up or down"
  },
  {
    problem: () => moveDownTrue("+"),
    answer: false,
    displayName: "move up or down"
  },
  {
    problem: () => moveItSwap(),
    answer: true,
    displayName: "move up or down"
  },
  {
    problem: () => moveItSwap("+"),
    answer: false,
    displayName: "move up or down"
  },
];

function shuffle(arr) {
  let copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]]; // Swap elements
  }
  return copy;
}

/** Runs a problem generator; returns { latex, explanation } (explanation is null if the type has none). */
function runProblem(item) {
  const out = item.problem();
  if (typeof out === "string") return { latex: out, explanation: null };
  return { latex: out.latex, explanation: out.explanation ?? null };
}

function randomProblem() {
  const item = allProblems[Math.floor(Math.random() * allProblems.length)];
  return () => runProblem(item).latex;
}

//export function generateProblems(arraySize) {
  //return Array.from({ length: arraySize }, testNewLib);
//  return shuffle(allProblems).map((prob) => prob());
//}

 export function generateProblems(arraySize) {
   return Array.from({ length: arraySize }, randomProblem).map((prob) => prob());
 }

 /** Returns one problem from each problem type (the full set you were choosing from). */
 export function getAllProblems() {
   return allProblems.map((item) => runProblem(item).latex);
 }

 /**
  * One row per entry in allProblems: fixed LaTeX for this attempt, display label, and correct true/false.
  */
 export function getAllProblemQuizData() {
   return allProblems.map((item) => ({
     displayName: item.displayName,
     answer: item.answer,
     ...runProblem(item),
   }));
 }

 /** Sorted unique `displayName` values from `allProblems` (for filter UI). */
 export function getUniqueQuizDisplayNames() {
   const names = [...new Set(allProblems.map((p) => p.displayName))];
   names.sort((a, b) => a.localeCompare(b));
   return names;
 }

 /**
  * Quiz rows only for entries whose `displayName` is in `allowedDisplayNames` (Set or iterable).
  */
 export function getFilteredProblemQuizData(allowedDisplayNames) {
   const allowed =
     allowedDisplayNames instanceof Set
       ? allowedDisplayNames
       : new Set(allowedDisplayNames);
   return allProblems
     .filter((item) => allowed.has(item.displayName))
     .map((item) => ({
       displayName: item.displayName,
       answer: item.answer,
       ...runProblem(item),
     }));
 }

 /**
  * Up to `count` quiz rows from types matching `allowedDisplayNames`.
  * If count ≤ pool size: sample without replacement (random subset). If count > pool size: sample with replacement.
  */
 export function getSampledProblemQuizData(count, allowedDisplayNames) {
   const allowed =
     allowedDisplayNames instanceof Set
       ? allowedDisplayNames
       : new Set(allowedDisplayNames);
   const pool = allProblems.filter((item) => allowed.has(item.displayName));
   const n = Math.max(0, Math.floor(Number(count)));
   if (n === 0 || pool.length === 0) return [];

   const rows = [];
   if (n <= pool.length) {
     const shuffled = shuffle([...pool]);
     for (let i = 0; i < n; i++) {
       const item = shuffled[i];
       rows.push({
         displayName: item.displayName,
         answer: item.answer,
         ...runProblem(item),
       });
     }
   } else {
     for (let i = 0; i < n; i++) {
       const item = pool[Math.floor(Math.random() * pool.length)];
       rows.push({
         displayName: item.displayName,
         answer: item.answer,
         ...runProblem(item),
       });
     }
   }
   return shuffle(rows);
 }

 /** For quiz: each item has a problem generator and whether the simplification is correct (true) or not (false). */
 const quizProblems = [
   { problem: () => multiplyInTrue(), answer: true },
   { problem: () => multiplyInRootTrue(), answer: true },
   { problem: () => multiplyInRootFalse(), answer: false },
   { problem: () => multiplyIn2True(), answer: true },
   { problem: () => multiplyIn3True(), answer: true },
   { problem: () => multiplyIn3True("+"), answer: true },
   { problem: () => multiplyInRoot3True(), answer: true },
   { problem: () => multiplyInRoot3True("+"), answer: true },
   { problem: () => multiplyIn2False(), answer: false },
   { problem: () => multiplyInRoot2False(), answer: false },
   { problem: () => multiplyInFalse(), answer: false },
   { problem: () => cancelThingsFalse(), answer: false },
   { problem: () => cancelThingsFalse2(), answer: false },
   { problem: () => splitApartFalse(), answer: false },
   { problem: () => splitApartFalse2(), answer: false },
   { problem: () => splitApartTrue(), answer: true },
 ];

 /** Returns one random quiz problem: { latex: string, answer: boolean }. */
 export function getRandomQuizProblem() {
   const item = quizProblems[Math.floor(Math.random() * quizProblems.length)];
   return { ...runProblem(item), answer: item.answer };
 }

 /** Number of problem types (for initializing per-type stats). */
 export function getQuizProblemCount() {
   return quizProblems.length;
 }

 /**
  * Returns one quiz problem only from types you haven't gotten right yet.
  * Once you get a type right, it won't appear again until every other type has been
  * gotten right (then stats are effectively reset for a new round).
  * stats: array of length getQuizProblemCount(), each { correct, wrong }.
  * Among types with correct === 0, weights by (wrong + 1) so missed types appear more.
  * Returns { latex, answer, problemTypeIndex } or null if all types cleared (caller should reset stats).
  */
 export function getWeightedRandomQuizProblem(stats) {
   const eligible = quizProblems
     .map((_, i) => i)
     .filter((i) => stats[i] && stats[i].correct === 0);
   if (eligible.length === 0) return null;
   const weights = eligible.map((i) => (stats[i].wrong + 1));
   const total = weights.reduce((a, b) => a + b, 0);
   let r = Math.random() * total;
   let chosen = 0;
   for (; chosen < eligible.length; chosen++) {
     r -= weights[chosen];
     if (r <= 0) break;
   }
   chosen = Math.min(chosen, eligible.length - 1);
   const idx = eligible[chosen];
   const item = quizProblems[idx];
   return {
     ...runProblem(item),
     answer: item.answer,
     problemTypeIndex: idx,
   };
 }
