Part A — Concepts (20 points)

1. DIFFERENCE BTWN COMPILED AND INTERPRETED LANGUAGE GIVING TWO EXAMPLES OF EACH

A compiled language is translated into machine code before the program runs while an interpreted language is commonly executed by an interpreter that processes the program at runtime.
Compiled language     -
Interpreted language  -

2. WHAT HAPPENS WHEN WE RUN C AND JAVASCRIPT 

When we run gcc main.c -o main, GCC compiles the C source code and produces an executable file called main. Running ./main executes that program. The executable contains machine code, so it cannot normally be opened in a text editor and read like the original C source code.

When we run node app.js, Node.js executes the JavaScript file using its JavaScript engine. Unlike the C command, this does not require us to manually create a separate executable file first.

3. WHAT IS JIT COMPILATION AND WHY DOES IT MAKES JAVASCRIPT FASTER?

It is a technique where a JavaScript engine compiles frequently executed code into machine code while the program is running.

This makes JavaScript faster because the engine can optimize code that it observes running repeatedly.

4. DIFFERENCE BTWN STATICALLY TYPED LANGUAGE AND DYNAMICALLY TYPED LANGUAGE

A statically typed language checks variable types before the program runs, usually during compilation. A dynamically typed language determines and checks types at runtime.

5. IS EVERY COMPILED LANGUAGE STATICALLY TYPED?

No.
For example, JavaScript can be compiled using a tool such as Visual Studio Code, but it remains dynamically typed. Compilation describes how code is translated, while typing describes how a language handles data types.

6. LANGUAGE CLASSIFICATION TABLE

LANGUAGE	   COMPILED OR INTERPRETED?	     STATIC OR DYNAMIC TYPING?
C	           Compiled	                     Static
Java	       Compiled	                     Static
Python	       Interpreted	                 Dynamic
JavaScript	   Interpreted	                 Dynamic
TypeScript	   Compiled 	                 Static
Go	           Compiled	                     Static
PHP	           Interpreted	                 Dynamic

PART B-READ THE CODE (20 POINTS)

B1. TYPESCRIPT — APP.TS

The code provided 
                  let userName = "Valentine";
                  userName = 1;
                  console.log(userName);


1. THE ERROR MESSAGE PRODUCED

app.ts:2:1 - error TS2322: Type 'number' is not assignable to type 'string'.

The error occurs on line 2:
userName = 1;

2. HOW DID TYPESCRIPT KNOW USERNAME WAS A STRING?

TypeScript uses type inference to determine a variable's type from its initial value. Since userName was initialized with "Valentine", TypeScript inferred its type as string without needing an explicit type annotation.

3. WAS AN APP.JS FILE CREATED? ARE THE TYPES STILL THERE?

No, the compiler does not successfully emit the JavaScript file when the compilation fails and noEmitOnError is enabled.

If the code is corrected and compiled successfully, an app.js file is created. The TypeScript type information is removed during compilation because JavaScript does not use TypeScript's static type annotations.

4. What happens when running the same code with Node.js?

JavaScript prints:
1

JavaScript is dynamically typed, so it allows the variable to hold a string first and then a number. Node.js does not complain about the assignment.

B2. C — MAIN.C

1. EXPLAIN THE TWO COMPILER ERRORS.

The first error is caused by:
char userName = "V";
In C, single quotes represent a character, while double quotes represent a string literal. "V" is a string, which is represented by a pointer to its first character. A char variable stores a single character, not a string pointer.

The second error is caused by:
printf(userName);
printf() expects its first argument to be a format string, which is a character pointer. userName is a character value, so it cannot be used as the format string.

2. WHY DID GCC NOT COMPLAIN ABOUT USERNAME = 1?

A char in C is an integer type that stores a character code. The number 1 can therefore be assigned to a char variable, although it does not represent the letter V.

3. CORRECT THE PROGRAM SO IT PRINTS V, THEN THE FULL NAME VALENTINE.

To print one character:
#include <stdio.h>

int main(void) {
    char userName = 'V';

    printf("%c\n", userName);

    return 0;
}


Output:
V


To print the full name:
#include <stdio.h>

int main(void) {
    char userName[] = "Valentine";

    printf("%s\n", userName);

    return 0;
}


Output:
Valentine


4. WERE THE ERRORS FOUND BEFORE OR DURING EXECUTION? WAS AN EXECUTABLE CREATED?

The errors were detected during compilation, before the program could run. Since compilation failed, GCC did not successfully create a usable executable file.

B3. JAVASCRIPT

1. WHAT DOES EACH "TYPEOF" PRINT?
let userName = "Valentine";
console.log(typeof userName);

userName = 1;
console.log(typeof userName);


Output:
string
number
This shows that JavaScript is dynamically typed. A variable can hold values of different types at different times.

2. WHAT ERROR DOES pI = 12444 THROW?
const pI = 3.142;
pI = 12444;

This throws a TypeError because a variable declared with const cannot be reassigned.

It is not a type error caused by assigning a number to a number. It is a violation of the const reassignment rule.

3. COMPARE WHEN MISTAKES ARE CAUGHT IN B1, B2 AND B3.

- B1: TypeScript detects the type error during compilation.
- B2: GCC detects the C errors during compilation.
- B3: JavaScript detects the const reassignment error at runtime.