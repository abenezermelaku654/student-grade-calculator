// Student Grade Calculator
// Run with: node student_grades.js

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
const lines = rl[Symbol.asyncIterator]();

// Show a question and wait for the answer
async function ask(question) {
  process.stdout.write(question);
  const { value, done } = await lines.next();
  if (done) {
    console.log("\nInput ended early.");
    process.exit(1);
  }
  return value.trim();
}

// Keep asking until the answer is not empty
async function askText(question) {
  while (true) {
    const answer = await ask(question);
    if (answer !== "") return answer;
    console.log("This field cannot be empty.");
  }
}

// Keep asking until the answer is a number between min and max
async function askNumber(question, min, max, wholeOnly = false) {
  while (true) {
    const answer = await ask(question);
    const number = Number(answer);
    const valid =
      answer !== "" &&
      number >= min &&
      number <= max &&
      (!wholeOnly || Number.isInteger(number));
    if (valid) return number;
    console.log(`Enter a ${wholeOnly ? "whole " : ""}number from ${min} to ${max}.`);
  }
}

function calculateAverage(subjects) {
  const total = subjects.reduce((sum, subject) => sum + subject.score, 0);
  return total / subjects.length;
}

// Change these limits to match your school's grading scale
function getGrade(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

async function main() {
  console.log("=== Student Grade Calculator ===");

  const student = {
    name: await askText("Student name: "),
    id: await askText("Student ID: "),
    subjects: [],
  };

  const count = await askNumber("Number of subjects (1-20): ", 1, 20, true);

  for (let i = 1; i <= count; i++) {
    const name = await askText(`Subject ${i} name: `);
    const score = await askNumber(`${name} score (0-100): `, 0, 100);
    student.subjects.push({ name, score });
  }

  const average = calculateAverage(student.subjects);
  const grade = getGrade(average);

  console.log("\n=== Report ===");
  console.log(`Name:    ${student.name}`);
  console.log(`ID:      ${student.id}`);
  for (const subject of student.subjects) {
    console.log(`  ${subject.name}: ${subject.score}`);
  }
  console.log(`Average: ${average.toFixed(2)}`);
  console.log(`Grade:   ${grade}`);
  console.log(`Result:  ${grade === "F" ? "Fail" : "Pass"}`);

  rl.close();
}

main();
