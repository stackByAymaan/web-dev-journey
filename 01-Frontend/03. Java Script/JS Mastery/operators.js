
// 1. OPERATORS
// Operators perform operations on operands (values).
// Expression = Combination of operands and operators.

// 2. ARITHMETIC OPERATORS (Binary: two operands)
let a = 10, b = 3;
a + b;  // Addition: 13
a - b;  // Subtraction: 7
a * b;  // Multiplication: 30
a / b;  // Division: 3.33
a % b;  // Modulus: Returns remainder (1)
a ** b; // Exponentiation: 10 raised to 3 = 1000

// 3. ASSIGNMENT OPERATORS
// Assign or update a variable's value (compound assignment).
let score = 10;
score += 5; // Addition assignment: score = score + 5
score -= 2; // Subtraction assignment
score *= 2; // Multiplication assignment
score /= 2; // Division assignment
score %= 3; // Remainder assignment

// 4. COMPARISON OPERATORS
// Compare values and return a Boolean (true / false).
5 == "5";  // Loose equality: Performs type coercion → true
5 === "5"; // Strict equality: No type coercion → false
5 != "6";  // Loose inequality → true
5 !== "5"; // Strict inequality → true
5 > 3; 5 < 3; 5 >= 5; 5 <= 5;
// Prefer === and !== to avoid unexpected type conversion.

// 5. LOGICAL OPERATORS
// Combine conditions; use short-circuit evaluation.
let age = 20, hasID = true;
age >= 18 && hasID; // AND: Both conditions must be truthy
age < 18 || hasID;  // OR: At least one condition must be truthy
!hasID;             // NOT: Reverses Boolean result
!!"Hello";          // Double NOT: Explicit Boolean conversion
// && and || return operands, not necessarily Boolean values.

// 6. UNARY OPERATORS
// Unary operators work on a single operand.
let x = "5";
+x;       // Unary plus: Converts to number → 5
-x;       // Unary minus: Negates value → -5

// Increment / Decrement: Change value by 1.
let i = 5;
let pre = ++i;  // Pre-increment: Update first, return 6
let post = i++; // Post-increment: Return 6, then update to 7
--i;            // Pre-decrement: Update first
i--;            // Post-decrement: Return first, then update

// 7. TERNARY OPERATOR
// Conditional operator: Evaluates condition and selects one expression.
let marks = 80;
let result = marks >= 40 ? "Pass" : "Fail";
// Syntax: condition ? expressionIfTrue : expressionIfFalse

// 8. TYPEOF OPERATOR
// Returns the data type as a string.
typeof 123;      // "number"
typeof "Hello";  // "string"
typeof true;     // "boolean"
typeof null;     // "object" (historical JS behaviour)
typeof [];       // "object"

// 9. OPERATOR PRECEDENCE
// Determines which operator executes first in an expression.
let output = 10 + 5 * 2;    // 20: Multiplication first
let output2 = (10 + 5) * 2; // 30: Parentheses first
// Use parentheses to make evaluation order explicit.

// 10. INTERVIEW QUICK RULE
// == performs type coercion; === compares without coercion.
// && and || use short-circuit evaluation.
// Pre-increment updates before returning; post-increment updates after.
// + can concatenate strings; - performs numeric subtraction.
"5" + 1; // "51"
"5" - 1; // 4
