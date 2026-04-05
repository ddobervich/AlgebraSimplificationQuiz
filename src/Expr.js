export class Expr {
  static varNames = ["x", "y", "a", "b", "c", "w", "p", "q", "d", "k", "m", "n"];

  constructor(value) {
    this.value = value;
  }

  static shuffle(arr) {
    let copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]]; // Swap elements
    }
    return copy;
  }

  static randomVarName(exclude = []) {
    const available = this.varNames.filter((name) => !exclude.includes(name));
    const idx = Math.floor(Math.random() * available.length);
    const chosen = available[idx];
       
    return chosen;
  }

  static randomVarNames(num) {
    let names = Expr.shuffle(this.varNames);
    return names.slice(0, Math.min(num, names.length));
  }

  // Use toString() for explicit string conversion
  toString() {
    return this.value;
  }

  pow(exponent) {
    if (exponent === 1) return this;
    const expStr = exponent instanceof Expr ? exponent.toString() : exponent;
    const v = this.value;
    // LaTeX: \left(...\right)^{n} is standard. Wrapping as {\left(...\right)}^{n} breaks MathQuill's
    // parser (superscripts and delimiter heights end up wrong).
    if (/^\\left\(.*\\right\)$/.test(v)) {
      return new Expr(`${v}^{${expStr}}`);
    }
    return new Expr(`{${v}}^{${expStr}}`);
  }

  plus(other) {
    const otherStr = other instanceof Expr ? other.toString() : other;
    return new Expr(`${this.value} + ${otherStr}`);
  }

  // A specific method for unary minus
  negative() {
    // Check if the expression is already a complex object that might need parens
    if (/\s|\+|\-|\cdot|\//.test(this.value)) {
      return new Expr(`-\\left(${this.value}\\right)`);
    }
    return new Expr(`-${this.value}`);
  }

  times(other) {
    const otherStr = other instanceof Expr ? other.toString() : other;
    // Only wrap sums/differences at the top level. /(\+|-)/ also matches '-' in
    // exponents (e.g. {x}^{-3}), which wrongly produced \left({x}^{-3}\right) \cdot ...
    const needsParenForTimes = (s) => /\s\+\s/.test(s);
    const thisStr = needsParenForTimes(this.value)
      ? `\\left(${this.value}\\right)`
      : this.value;
    const otherFinalStr = needsParenForTimes(otherStr)
      ? `\\left(${otherStr}\\right)`
      : otherStr;

    return new Expr(`${thisStr} \\cdot ${otherFinalStr}`);
  }

  paren() {
    return new Expr(`\\left(${this.value}\\right)`);
  }

  reciprocal() {
    return new Expr(`\\frac{1}{${this.value}}`);
  }

  over(denominator) {
    const denomStr =
      denominator instanceof Expr ? denominator.toString() : denominator;
    return new Expr(`\\frac{${this.value}}{${denomStr}}`);
  }

  sqrt() {
    return new Expr(`\\sqrt{${this.value}}`);
  }

  root(n) {
    if (n == 2) return this.sqrt();
    return new Expr(`\\sqrt[${n}]{${this.value}}`);
  }

  copy() {
    return new Expr(this.value);
  }

  static frac(numerator, denominator) {
    const numer = numerator instanceof Expr ? numerator : new Expr(numerator);
    return numer.over(denominator);
  }

  static smallExpr(num, min = 1, max = 6) {
    const bases = Expr.randomVarNames(num);
    return new Expr(
      bases.map((base) => new Expr(base).pow(Expr.randomInt(min, max))).join("")
    );
  }

  static randomInt(min, max) {
    let val = Math.floor(Math.random() * (max - min + 1)) + min;
    if (val === 0) return Expr.randomInt(min, max);
    return val;
  }

  // --- New `makeExpression` Functionality ---

  static makeExpression(format, replacements = {}) {
    // --- 1. Tokenizer ---
    // Splits the format string into numbers, identifiers, and operators.
    function tokenize(expression) {
      const regex = /([a-zA-Z_]\w*|\d+(\.\d+)?|[\+\-\*\/\^()])/g;
      return expression.match(regex) || [];
    } 

    // --- 2. Shunting-Yard Algorithm ---
    // Converts token stream from infix to Reverse Polish Notation (RPN).
    // Handles operator precedence and associativity.
    function shuntingYard(tokens) {
      const outputQueue = [];
      const operatorStack = [];
      const precedence = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3, neg: 4 };
      const associativity = {
        "^": "Right",
        "+": "Left",
        "-": "Left",
        "*": "Left",
        "/": "Left",
      };

      let lastTokenWasOperator = true; // Start true to handle leading unary minus

      for (const token of tokens) {
        if (!isNaN(parseFloat(token)) && isFinite(token)) {
          // Is a number
          outputQueue.push(new Expr(token));
          lastTokenWasOperator = false;
        } else if (token in replacements) {
          // Is a replacement symbol
          outputQueue.push(replacements[token]);
          lastTokenWasOperator = false;
        } else if (token === "-" && lastTokenWasOperator) {
          // Unary minus
          operatorStack.push("neg");
        } else if ("+-*/^".includes(token)) {
          // Is an operator
          const op1 = token;
          while (operatorStack.length > 0) {
            const op2 = operatorStack[operatorStack.length - 1];
            if (op2 === "(") break;
            if (
              precedence[op1] < precedence[op2] ||
              (precedence[op1] === precedence[op2] &&
                associativity[op1] === "Left")
            ) {
              outputQueue.push(operatorStack.pop());
            } else {
              break;
            }
          }
          operatorStack.push(op1);
          lastTokenWasOperator = true;
        } else if (token === "(") {
          operatorStack.push(token);
          lastTokenWasOperator = true;
        } else if (token === ")") {
          while (
            operatorStack.length > 0 &&
            operatorStack[operatorStack.length - 1] !== "("
          ) {
            outputQueue.push(operatorStack.pop());
          }
          if (operatorStack[operatorStack.length - 1] === "(") {
            operatorStack.pop(); // Discard ')'
          }
          lastTokenWasOperator = false;
        } else {
          throw new Error(`Unknown token: ${token}`);
        }
      }

      while (operatorStack.length > 0) {
        const op = operatorStack.pop();
        if (op === "(") throw new Error("Mismatched parentheses!");
        outputQueue.push(op);
      }

      return outputQueue;
    }

    // --- 3. RPN Evaluation ---
    // Builds the final expression from the RPN queue.
    function evaluateRPN(rpnQueue) {
      const stack = [];

      for (const token of rpnQueue) {
        if (token instanceof Expr) {
          stack.push(token);
        } else {
          // Is an operator
          if (token === "neg") {
            // Unary negation
            const operand = stack.pop();
            stack.push(operand.negative());
          } else {
            // Binary operators
            const op2 = stack.pop();
            const op1 = stack.pop();
            switch (token) {
              case "+":
                stack.push(op1.plus(op2));
                break;
              case "-":
                stack.push(op1.plus(op2.negative()));
                break; // a - b -> a + (-b)
              case "*":
                stack.push(op1.times(op2));
                break;
              case "/":
                stack.push(op1.over(op2));
                break;
              case "^":
                stack.push(op1.pow(op2));
                break;
            }
          }
        }
      }
      return stack[0];
    }

    const tokens = tokenize(format);
    const rpn = shuntingYard(tokens);
    return evaluateRPN(rpn);
  }
}
