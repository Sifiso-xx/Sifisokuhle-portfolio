const students = [
  { name: "Anele Dlamini", programme: "BSc IT", attendance: 92, risk: "Low", sessions: 5, need: "Keep momentum" },
  { name: "Thabo Mokoena", programme: "Computer Science", attendance: 61, risk: "High", sessions: 3, need: "Assignment recovery plan" },
  { name: "Zinhle Khumalo", programme: "Informatics", attendance: 74, risk: "Medium", sessions: 4, need: "Study routine" },
  { name: "Lerato Ndlovu", programme: "BCom IS", attendance: 83, risk: "Low", sessions: 2, need: "Exam preparation" },
  { name: "Sibusiso Naidoo", programme: "BSc IT", attendance: 56, risk: "High", sessions: 4, need: "Weekly check-ins" },
  { name: "Naledi Maseko", programme: "Software Engineering", attendance: 78, risk: "Medium", sessions: 3, need: "Time management" }
];

const sessions = [
  { student: "Thabo Mokoena", date: "2026-06-03", topic: "Data structures catch-up" },
  { student: "Naledi Maseko", date: "2026-06-02", topic: "Weekly planning" },
  { student: "Anele Dlamini", date: "2026-05-30", topic: "Exam strategy" },
  { student: "Sibusiso Naidoo", date: "2026-05-29", topic: "Attendance support" }
];

const searchInput = document.querySelector("#searchInput");
const riskFilter = document.querySelector("#riskFilter");
const studentList = document.querySelector("#studentList");
const sessionList = document.querySelector("#sessionList");

function filteredStudents() {
  const search = searchInput.value.trim().toLowerCase();
  const risk = riskFilter.value;
  return students.filter((student) => {
    const matchesSearch = `${student.name} ${student.programme}`.toLowerCase().includes(search);
    const matchesRisk = risk === "all" || student.risk === risk;
    return matchesSearch && matchesRisk;
  });
}

function renderMetrics(visibleStudents) {
  const totalAttendance = visibleStudents.reduce((sum, student) => sum + student.attendance, 0);
  const sessionTotal = visibleStudents.reduce((sum, student) => sum + student.sessions, 0);
  const highRisk = visibleStudents.filter((student) => student.risk === "High").length;
  document.querySelector("#totalStudents").textContent = visibleStudents.length;
  document.querySelector("#averageAttendance").textContent = visibleStudents.length
    ? `${Math.round(totalAttendance / visibleStudents.length)}%`
    : "0%";
  document.querySelector("#sessionsLogged").textContent = sessionTotal;
  document.querySelector("#highRisk").textContent = highRisk;
  document.querySelector("#priorityCount").textContent = visibleStudents.filter((student) => student.risk !== "Low").length;
}

function renderStudents() {
  const visibleStudents = filteredStudents();
  renderMetrics(visibleStudents);
  studentList.innerHTML = visibleStudents.map((student) => `
    <article class="student-card">
      <header>
        <strong>${student.name}</strong>
        <span class="badge ${student.risk}">${student.risk}</span>
      </header>
      <span>${student.programme}</span>
      <p>${student.attendance}% attendance · ${student.sessions} sessions · ${student.need}</p>
    </article>
  `).join("");
}

function renderSessions() {
  sessionList.innerHTML = sessions.map((session) => `
    <article class="session-card">
      <header>
        <strong>${session.student}</strong>
        <span>${session.date}</span>
      </header>
      <p>${session.topic}</p>
    </article>
  `).join("");
}

searchInput.addEventListener("input", renderStudents);
riskFilter.addEventListener("change", renderStudents);

renderStudents();
renderSessions();
