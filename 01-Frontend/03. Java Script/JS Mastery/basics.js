
//^ 1. VARIABLES & DECLARATIONS
// Variable = Named storage for data.
// Declaration = Creating a variable; Initialization = Assigning its first value.
var oldWay = 10;
let age = 20;
const PI = 3.14;

// 2. var, let & const
var x = 10;
var x = 20;       // Redeclaration + reassignment allowed
let y = 10;
y = 20;           // Reassignment allowed, redeclaration not allowed
const z = 10;     // No reassignment or redeclaration
// const must be initialized during declaration.

// 3. SCOPE
// Scope = Accessibility of variables; Lexical scope depends on code placement.
{
    var a = 1;    // Function-scoped, ignores block boundaries
    let b = 2;    // Block-scoped: accessible only inside {}
    const c = 3;  // Block-scoped
}
console.log(a);  // 1
// console.log(b); // ReferenceError: outside block scope

// Function Scope = var is accessible throughout its containing function.
function demo() {
    var score = 50;
}
// console.log(score); // ReferenceError: outside function

// 4. HOISTING
// Hoisting = JS processes declarations before executing code.
// var is initialized with undefined during the creation phase.
console.log(points); // undefined
var points = 100;

// let & const are hoisted but remain uninitialized in the TDZ.
// TDZ (Temporal Dead Zone) = Period before declaration initialization.
// console.log(marks); // ReferenceError: TDZ
let marks = 80;

// 5. CONST WITH OBJECTS & ARRAYS
// const prevents reassignment of the binding, not internal mutation.
const student = { name: "Riya" };
student.name = "Priya"; // Allowed: Object mutation
// student = {};        // TypeError: Reassignment not allowed

const nums = [10, 20];
nums.push(30);           // Allowed: Array mutation

// 6. JAVASCRIPT EXECUTION WORKFLOW
// Parsing: Engine reads code and checks syntax.
// Creation Phase: Execution Context and variable bindings are prepared.
// Hoisting: Declarations get their initial memory state.
// Execution Phase: Statements execute in order.
// Execution Context: Environment containing code's execution state.
// Global Execution Context: Created for top-level code.
// Function Execution Context: Created when a function is called.
// Call Stack: Tracks execution contexts using LIFO (Last In, First Out).

// 7. INTERVIEW QUICK RULE
// Prefer const by default; use let when reassignment is required.
// Avoid var because its function scope and redeclaration behavior
// often lead to unexpected bugs.
