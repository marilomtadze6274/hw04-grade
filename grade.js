// grade.js - Grade for a score from 0 to 100
const score = 87;
let grade;
// 1. Using if / else if / else
if (score >= 91 && score <= 100) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else if (score >= 0 && score <= 50) {
  grade = "F";
} else {
  grade = "Invalid score";
}
// 2. Using ternary operator
const result = score >= 51 ? "passed" : "not passed";
// 3. Using switch statement
let description;
switch (grade) {
  case "A":
    description = "Excellent";
    break;
  case "B":
    description = "Very Good";
    break;
  case "C":
    description = "Good";
    break;
  case "D":
    description = "Satisfactory";
    break;
  case "E":
    description = "Sufficient";
    break;
  case "F":
    description = "Failed";
    break;
  default:
    description = "Invalid grade";
}
console.log("Score:", score);
console.log("Grade:", grade);
console.log("Result:", result);
console.log("Description:", description);
