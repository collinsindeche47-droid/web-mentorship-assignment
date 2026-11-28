TASK 1: CREATING ARRAYS

// Arrays use square brackets [] and items are separated by commas.
const students = ["Collins", "Rein", "Claire", "Sammy", "Phillip"];

// string, number, boolean, and another (nested) array.
const studentProfile = ["Collins", 20, true, ["HTML", "CSS", JS]]

//Printing arrays and total number of students
console.log("Students:", students);
console.log("Student Profile:", studentProfile);
console.log("Total Students:", students.length);

TASK 2: NAMED FUNCTION-PARAMETERS VS ARGUMENTS

//Writing named function
function greetStudent(personName) {
  console.log(Hello, ${personName}! Welcome to the session.);
}

//Calling it twice
greetStudent("Sarah");
greetStudent(students[0]);

TASK 3:DEFAULT PARAMETERS AND RETURN VALUES

//Writing the function
function calculateTotal(price, quantity = 1) {
  return price * quantity;
}

//Calling it once with both arguments and once with only price
console.log("Task 3 (Both arguments):", calculateTotal(500, 3));
console.log("Task 3 (Default quantity):", calculateTotal(500));

TASK 4: ARROW FUNCTION

//Writing arrow function
const checkPass = (marks) => 
{
  return marks >= 50 ? "Pass" : "Fail";
};

//Testing it with 72 and 35
console.log("Task 4 (72):", checkPass(72));
console.log("Task 4 (35):", checkPass(35));

TASK 5: REST PARAMETERS

//Writing the function sumAll
function sumAll(first, ...numbers) 
{
  console.log("Task 5 - first:", first);
  console.log("Task 5 - numbers:", numbers);

  let total = first;
  for (const num of numbers) 
  {
    total += num;
  }
  return total;
}

//Calling sumAll
console.log("Task 5 - Total:", sumAll(10, 20, 30, 40));

TASK 6: ITERATING OVER AN ARRAY WITH A FUNCTION

//Using a for loop
for (const student of students) {
  greetStudent(student);
}

TASK 7: CALLBACK FUNCTION

//Writing a function evaluateMarks(marks and callback)
function evaluateMarks(marks, callback) {
  if (typeof marks !== "number" || Number.isNaN(marks) || marks < 0 || marks > 100) {
    console.log("Task 7: Please enter marks between 0-100");
  } else {
    const status = callback(marks);
    console.log(Task 7 (${marks}): ${status});
  }
}

//Testing it by passing checkpass as the callback 
evaluateMarks(85, checkPass);
evaluateMarks(40, checkPass);
evaluateMarks(105, checkPass);
evaluateMarks(-10, checkPass);

TASK 8: SELF-INVOKING FUNCTION

//Writing a self-invoking arrow function
(() => {
  console.log("Task 8: Functions & Arrays practice ready!");
})();

BONUS: COMBINING ARRAYS AND FUNCTIONS

//Creating an arrays scores with 3 nested pairs
const scores = [["Claire", 85], ["Rein", 45], ["Collins", 62]];

//writing the function printReport
function printReport(scoreList) {
  for (const [name, marks] of scoreList) {
    console.log(Bonus - ${name}: ${checkPass(marks)});
  }
}

printReport(scores);


