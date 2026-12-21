const form = document.getElementById("marksForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const marks = [];
  for (let i = 1; i <= 5; i++) {
    const field = document.getElementById(`subject${i}`);
    const value = field.value.trim();

    if (value === "" || !Number.isFinite(Number(value))) {
      showError(`Please enter marks for Subject ${i}.`);
      field.focus();
      return;
    }

    const mark = Number(value);
    if (mark < 0 || mark > 100) {
      showError(`Marks for Subject ${i} must be between 0 and 100.`);
      field.focus();
      return;
    }
    marks.push(mark);
  }

  if (!name) {
    showError("Please enter the student's name.");
    document.getElementById("studentName").focus();
    return;
  }

  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const percentage = total / 5;
  const grade = calculateGrade(percentage);

  document.getElementById("outName").textContent = name;
  document.getElementById("outTotal").textContent = total;
  document.getElementById("outPercentage").textContent = percentage.toFixed(2);
  document.getElementById("outGrade").textContent = grade;
  document.getElementById("result").hidden = false;
  document.getElementById("message").textContent = "";
});

function calculateGrade(percentage) {
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 40) return "D";
  return "F";
}

function showError(message) {
  document.getElementById("message").textContent = message;
  document.getElementById("result").hidden = true;
}