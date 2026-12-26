const form = document.getElementById("form");
const subjects = document.getElementById("subjects");
const result = document.getElementById("result");

function addSubject() {
  if (subjects.children.length >= 20) return;
  const row = document.createElement("div");
  row.className = "row";
  row.innerHTML =
    '<input placeholder="Subject" aria-label="Subject" required pattern=".*\\S.*">' +
    '<input class="score" type="number" min="0" max="100" step="any" placeholder="Score" aria-label="Score" required>' +
    '<button type="button" aria-label="Remove subject">×</button>';
  row.querySelector("button").onclick = () => {
    if (subjects.children.length > 1) row.remove();
    result.hidden = true;
  };
  subjects.appendChild(row);
}

function getGrade(average) {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const scores = [...subjects.querySelectorAll(".score")].map((input) => Number(input.value));
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  const grade = getGrade(average);
  const lines = [
    "Name: " + document.getElementById("name").value.trim(),
    "ID: " + document.getElementById("studentId").value.trim(),
    "Average: " + average.toFixed(2),
    "Grade: " + grade,
    "Result: " + (grade === "F" ? "Fail" : "Pass"),
  ];
  result.replaceChildren(...lines.map((text) => {
    const line = document.createElement("div");
    line.textContent = text;
    return line;
  }));
  result.hidden = false;
});

form.addEventListener("input", () => { result.hidden = true; });
document.getElementById("add").onclick = () => { addSubject(); result.hidden = true; };
for (let i = 0; i < 3; i++) addSubject();
