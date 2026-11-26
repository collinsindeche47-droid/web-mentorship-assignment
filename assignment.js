PART C — VARIABLES AND DATA TYPES (15 POINTS)

1. DECLARE VARIABLES USING let AND const
// C1: Variables and data types

const firstName = "Collins"; // const because my first name does not change.
let age = 20; // let because my age changes over time.
const daysInWeek = 7; // const because the number of days in a week is fixed.
let isLoggedIn = true; // let because my login status can change.
const favouriteColour = "Blue"; // const because my favourite colour is fixed.
const pi = 3.142; // const because the value of Pi does not change.

2. THE OTHER TWO PRIMITIVE DATA TYPES

const largeNumber = 12345678901234567890n; // BigInt
const uniqueId = Symbol("studentId"); // Symbol

BigInt represents integers larger than the range safely represented by the Number type. 
Symbol creates a unique value that is often used as an object property key.

3. PREDICT WHAT "TYPEOF" RETURNS AND LOG IT

// C3: typeof predictions

/*Expected Output:
C3 string: string
C3 number: number
C3 decimal: number
C3 boolean: boolean
C3 null: object
C3 undefined: undefined*/

console.log("C3 string:", typeof "hello");
console.log("C3 number:", typeof 42);
console.log("C3 decimal:", typeof 3.14);
console.log("C3 boolean:", typeof true);
console.log("C3 null:", typeof null);
console.log("C3 undefined:", typeof undefined);


Output:
C3 string: string
C3 number: number
C3 decimal: number
C3 boolean: boolean
C3 null: object
C3 undefined: undefined


The surprising result is typeof null, which returns "object" instead of "null". This is a long-standing JavaScript behavior that was retained for compatibility with existing programs.

C4. DIFFERENCE BETWEEN NULL AND UNDEFINED AND WHEN WOULD USE EACH ONE

null represents an intentional absence of a value. For example, a program can use null to show that a shopping cart is currently empty.

undefined usually means that a variable has not been assigned a value or that a property does not exist. For example, let cart; creates a variable whose value is undefined.

C5. VALUE OF someVariable AFTER let someVariable
//Expected output: undefined
let someVariable;

console.log("C5:", someVariable);


Output:
C5: undefined

The variable exists, but no value has been assigned to it.

PART D — STRINGS (20 POINTS)

D1. JOINING MY NAMES
const firstName = "Collins";
const lastName = "Indeche";

// Method 1: Using +
//Expected output: Collins Indeche
const fullName1 = firstName + " " + lastName;
console.log("D1 +:", fullName1);

// Method 2: Using concat()
//Expected output: Collins Indeche
const fullName2 = firstName.concat(" ", lastName);
console.log("D1 concat:", fullName2);

// Method 3: Using a template literal
//Expected output: Collins Indeche
const fullName3 = `${firstName} ${lastName}`;
console.log("D1 template:", fullName3);


Output:
D1 +: Collins Indeche
D1 concat: Collins Indeche
D1 template: Collins Indeche


D2. CHANGING CASE

/*Expected output:
D2 uppercase: OUR SESSION STARTS AT 9PM.
D2 lowercase: our session starts at 9pm.
D2 original: .OUR SESSION STARTS AT 9PM.*/

const message = "our session starts at 9pm.";

console.log("D2 uppercase:", message.toUpperCase());
console.log("D2 lowercase:", message.toLowerCase());
console.log("D2 original:", message);


Output:
D2 uppercase: OUR SESSION STARTS AT 9PM.
D2 lowercase: our session starts at 9pm.
D2 original: our session starts at 9pm.


The original string does not change because JavaScript strings are immutable. The methods return new strings rather than modifying the existing string.

D3. CUTTING STRINGS

/*Expected output:
D3 Hello: Hello
D3 world: world
D3 substring: Hello world
let greeting = "Hello world";*/

console.log("D3 Hello:", greeting.slice(0, 5));
console.log("D3 world:", greeting.slice(-5));
console.log("D3 substring:", greeting.substring(-5));


Output:
D3 Hello: Hello
D3 world: world
D3 substring: Hello world

slice(-5) starts five characters from the end of the string and returns "world".
substring(-5) treats the negative number as zero, so it returns the entire string.

D4. SEARCHING AND REPLACING

/*Expected output:
D4 first a: 24
D4 last a: 25
D4 replace: Introduction to TypeScript
D4 replace: bonana
D4 replaceAll: bonono*/

let meetingName = "Introduction to Javascript";

console.log("D4 first a:", meetingName.indexOf("a"));
console.log("D4 last a:", meetingName.lastIndexOf("a"));

console.log(
    "D4 replace:",
    meetingName.replace("Javascript", "TypeScript")
);

console.log("D4 replace:", "banana".replace("a", "o"));
console.log("D4 replaceAll:", "banana".replaceAll("a", "o"));


Output:
D4 first a: 24
D4 last a: 25
D4 replace: Introduction to TypeScript
D4 replace: bonana
D4 replaceAll: bonono

replace() replaces only the first matching occurrence when given a string as its search argument. replaceAll() replaces every matching occurrence.

D5. CLEANING INPUT

/*Expected output:
D5 before trim: 19
D5 after trim: 17
D5 trimStart: hello@example.com 
D5 trimEnd:  hello@example.com*/

const userInput = " hello@example.com ";

console.log("D5 before trim:", userInput.length);
console.log("D5 after trim:", userInput.trim().length);

console.log("D5 trimStart:", userInput.trimStart());
console.log("D5 trimEnd:", userInput.trimEnd());


Output:
D5 before trim: 21
D5 after trim: 17
D5 trimStart: hello@example.com 
D5 trimEnd:  hello@example.com

trimStart() is useful when only leading whitespace should be removed. 
trimEnd() is useful when only trailing whitespace should be removed.

D6. SPLITTING STRINGS

/*Expected output:
D6 letters: [ 'A', 'E', 'I', 'O', 'U' ]
D6 words: [ 'HTML', 'CSS', 'JavaScript' ]*/

console.log("D6 letters:", "AEIOU".split(""));
console.log("D6 words:", "HTML,CSS,JavaScript".split(","));


Output:
D6 letters: [ 'A', 'E', 'I', 'O', 'U' ]
D6 words: [ 'HTML', 'CSS', 'JavaScript' ]

D7. PADDING STRINGS

/*Expected output:
D7 end: My Project Proposal-----------
D7 start: -----------My Project Proposal*/

const title = "My Project Proposal";

console.log("D7 end:", title.padEnd(30, "-"));
console.log("D7 start:", title.padStart(30, "-"));


Output:
D7 end: My Project Proposal-----------
D7 start: -----------My Project Proposal


Both methods extend the string to a total length of 30 characters. 
padEnd() adds characters at the end, while padStart() adds characters at the beginning.

D8. MINI TASK — RECEIPT

// D8: Receipt

/*Expected output:
D8 receipt:
Bread...............     60.00
Milk................     55.00
Sugar...............    120.00*/

const items = [
    { name: "Bread", price: "60.00" },
    { name: "Milk", price: "55.00" },
    { name: "Sugar", price: "120.00" }
];

console.log("D8 receipt:");

items.forEach(item => {
    console.log(item.name.padEnd(20, ".") + item.price.padStart(10));
});


Output:
D8 receipt:
Bread...............     60.00
Milk................     55.00
Sugar...............    120.00

PART E — OPERATORS (20 POINTS)

E1. ARITHMETIC OPERATORS

let a = 7;
let b = 3;

Expression	Result
a + b	    10
a - b	    4
a * b	    21
a / b	    2.3333333333333335
a % b	    1
a ** b  	343

Code:

/*Expected output:
E1 addition: 10
E1 subtraction: 4
E1 multiplication: 21
E1 division: 2.3333333333333335
E1 remainder: unsure
E1 exponent: unsure
E1 a is even: unsure
E1 a is odd: unsure*/

let a = 7;
let b = 3;

console.log("E1 addition:", a + b);
console.log("E1 subtraction:", a - b);
console.log("E1 multiplication:", a * b);
console.log("E1 division:", a / b);
console.log("E1 remainder:", a % b);
console.log("E1 exponent:", a ** b);

console.log("E1 a is even:", a % 2 === 0);
console.log("E1 a is odd:", a % 2 !== 0);

Output:
E1 addition: 10
E1 subtraction: 4
E1 multiplication: 21
E1 division: 2.3333333333333335
E1 remainder: 1
E1 exponent: 343
E1 a is even: false
E1 a is odd: true

E2. INCREMENT AND DECREMENT

/*Expected output:
E2 post-increment: 5
E2 count: 6
E2 pre-increment: 7
E2 post-decrement: 7
E2 pre-decrement: 5*/

let count = 5;

console.log("E2 post-increment:", count++);
console.log("E2 count:", count);
console.log("E2 pre-increment:", ++count);
console.log("E2 post-decrement:", count--);
console.log("E2 pre-decrement:", --count);

Output:
E2 post-increment: 5
E2 count: 6
E2 pre-increment: 7
E2 post-decrement: 7
E2 pre-decrement: 5

count++ returns the current value before increasing it. ++count increases the value first and then returns the updated value.

The same principle applies to count-- and --count, except that they decrease the value.

E3. ASSIGNMENT OPERATORS

/*Expected output:
E3 after +=: 30
E3 after -=: 25
E3 after *=: 100*/

Start with score = 10 and use +=, -=, and *= to reach 100.
let score = 10;

score += 20;
console.log("E3 after +=:", score);

score -= 5;
console.log("E3 after -=:", score);

score *= 4;
console.log("E3 after *=:", score);

Output:
E3 after +=: 30
E3 after -=: 25
E3 after *=: 100

E4. COMPARISON OPERATORS

Expression	           Result
"5" == 5	           true
"5" === 5  	           false
0 == false             true
0 === false	           false
null == undefined	   true
null === undefined	   false
10 >= 10	           true
"b" > "a"	           true

Code:
console.log("E4 1:", "5" == 5);
console.log("E4 2:", "5" === 5);
console.log("E4 3:", 0 == false);
console.log("E4 4:", 0 === false);
console.log("E4 5:", null == undefined);
console.log("E4 6:", null === undefined);
console.log("E4 7:", 10 >= 10);
console.log("E4 8:", "b" > "a");

Developers usually prefer === because it compares both value and type without automatically converting one type into another. This makes comparisons more predictable.

E5. LOGICAL OPERATORS — THE PARTY RULES

let boy = true;
let girl = true;

The expressions are:

| Rule | Expression |
|---|---|
| 1. Bring a boy and a girl          | boy && girl |
| 2. Bring a boy or a girl           | boy || girl |
| 3. Bring a boy but not a girl      | boy && !girl |
| 4. Bring neither a boy nor a girl  | !boy && !girl |

Truth table
boy	    girl	Rule 1	Rule 2	Rule 3	Rule 4
true	true	true	true	false	false
true	false	false	true	true	false
false	true	false	true	true	false
false	false	false	false	false	true

To bring exactly one, use:
(boy || girl) && !(boy && girl)

This expression is true when either boy or girl is true, but not both.

An alternative is:
boy !== girl

E6. PUTTING IT TOGETHER

/*Expected output:
E6 double: true
E6 at least one even: true
E6 both positive: true
E6 num1 odd and num2 even: true*/

let num1 = 5;
let num2 = 10;

The expressions are:
console.log("E6 double:", num2 === num1 * 2);

console.log(
    "E6 at least one even:",
    num1 % 2 === 0 || num2 % 2 === 0
);

console.log(
    "E6 both positive:",
    num1 > 0 && num2 > 0
);

console.log(
    "E6 num1 odd and num2 even:",
    num1 % 2 !== 0 && num2 % 2 === 0
);


Output:
E6 double: true
E6 at least one even: true
E6 both positive: true
E6 num1 odd and num2 even: true

BONUS CHALLENGE (+10 POINTS)

BONUS 1. Type detective — bonus.js
// Bonus 1: Type detective

/*Expected output
Bonus string: string
Bonus number: number
Bonus boolean: boolean
Bonus null: object
Bonus undefined: undefined*/

let value = "Hello";
console.log("Bonus string:", typeof value);

value = 42;
console.log("Bonus number:", typeof value);

value = true;
console.log("Bonus boolean:", typeof value);

value = null;
console.log("Bonus null:", typeof value);

value = undefined;
console.log("Bonus undefined:", typeof value);

Output:
Bonus string: string
Bonus number: number
Bonus boolean: boolean
Bonus null: object
Bonus undefined: undefined

BONUS 2. TYPESCRIPT ERRORS — BONUS.TS
COPY THE SAME CODE INTO BONUS.TS AND RUN:
NPX TSC BONUS.TS

The expected errors are similar to:
bonus.ts(4,1): error TS2322:
Type 'number' is not assignable to type 'string'.

bonus.ts(7,1): error TS2322:
Type 'boolean' is not assignable to type 'string'.

bonus.ts(10,1): error TS2322:
Type 'null' is not assignable to type 'string'.

bonus.ts(13,1): error TS2322:
Type 'undefined' is not assignable to type 'string'.

BONUS 3. EXPLAIN WHY JAVASCRIPT ALLOWED THE ERRORS BUT TYPESCRIPT DID NOT

TypeScript inferred that value was a string from its first assignment. It therefore rejects the later assignments of a number, boolean, null and undefined because they do not match the inferred string type.

JavaScript allows these assignments because it is dynamically typed and does not require a variable to keep the same type throughout its lifetime.

BONUS CHALLENGE — STUDENT PROFILE CARD

// Bonus: Student profile card

const studentName = "Collins Indeche";
const course = "Web Development";
const studentAge = 20;
const loggedIn = true;

// Eligible if the student is at least 18 and logged in.
/*Expected output:
==============================
NAME:      Collins Indeche
COURSE:    Web Development
AGE:       20
ELIGIBLE:  true
==============================*/

const eligible = studentAge >= 18 && loggedIn;

console.log("==============================");
console.log("NAME:      " + studentName);
console.log("COURSE:    " + course);
console.log("AGE:       " + studentAge);
console.log("ELIGIBLE:  " + eligible);
console.log("==============================");


Output:
==============================
NAME:      Collins Indeche
COURSE:    Web Development
AGE:       20
ELIGIBLE:  true
==============================
