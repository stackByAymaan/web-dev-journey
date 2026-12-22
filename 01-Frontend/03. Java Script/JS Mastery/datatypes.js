
//^ 1. DATA TYPES
// JS is dynamically typed: variables can hold different types of values.
// Primitive = immutable values; Reference = objects accessed through references.

// 2. PRIMITIVE DATA TYPES (7)
// Stored and copied as independent values.
let str = "Hello";               // String: Text
let num = 99.5;                  // Number: Integers and decimals
let isActive = true;             // Boolean: true / false
let value;                       // Undefined: Declared, not assigned
let empty = null;                // Null: Intentional absence of value
let id = Symbol("id");           // Symbol: Unique identifier
let big = 12345678901234567890n; // BigInt: Large integers

// 3. REFERENCE DATA TYPES
// Objects are accessed through references to their memory identity.
let obj = { name: "Riya", age: 20 }; // Object: Key-value pairs
let arr = [10, 20, 30];              // Array: Ordered collection
let greet = function() {};           // Function: Callable object

// Assignment copies the reference, not the object itself.
let copy = obj;
copy.name = "Priya";
console.log(obj.name); // "Priya" (same object)

// 4. TYPEOF OPERATOR
// Returns a string representing the type of a value.
typeof "Hello";    // "string"
typeof 99;         // "number"
typeof true;       // "boolean"
typeof undefined;  // "undefined"
typeof null;       // "object" (historical JS bug)
typeof [];         // "object"
typeof greet;      // "function"
Array.isArray(arr); // true (array type check)

// 5. TYPE COERCION (IMPLICIT CONVERSION)
// JS automatically converts types during certain operations.
"5" + 1;        // "51" (string concatenation)
"5" - 1;        // 4 (numeric conversion)
true + 1;       // 2 (true → 1)
null + 1;       // 1 (null → 0)
undefined + 1;  // NaN (undefined → NaN)

// 6. LOOSE vs STRICT EQUALITY
// == performs type coercion; === compares without type coercion.
5 == "5";       // true
5 === "5";      // false (different types)
// Prefer strict equality (===) to avoid unexpected conversions.

// 7. NaN (NOT A NUMBER)
// Represents an invalid numeric result; its type is still number.
0 / 0;                   // NaN
typeof NaN;              // "number"
Number.isNaN(NaN);       // true (checks actual NaN value)

// 8. TRUTHY & FALSY VALUES
// Falsy: false, 0, -0, 0n, "", null, undefined, NaN.
// Every other value is truthy, including "0", [], {}.
if ("0") console.log("Runs"); // Non-empty string = truthy

// 9. NULL vs UNDEFINED
// undefined = value not assigned; null = intentional empty value.
let a;              // undefined
let b = null;       // null
