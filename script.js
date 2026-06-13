let students = [];
let originalData = [];

fetch("./students.json")
  .then((res) => res.json())
  .then((data) => {
    students = data;
    originalData = [...data];
    renderTable(students);
  });

const tableContainer = document.getElementById("tableContainer");

function renderTable(data) {
  tableContainer.innerHTML = "";

  let table = `
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Gender</th>
          <th>Class</th>
          <th>Marks</th>
          <th>Passing</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
  `;

  data.forEach((student) => {
    table += `
      <tr>
        <td>${student.id}</td>

        <td>
          <div class="student-name">
            <img src="${student.img_src}" alt="">
            <span>
              ${student.first_name} ${student.last_name}
            </span>
          </div>
        </td>

        <td>${student.gender}</td>
        <td>${student.class}</td>
        <td>${student.marks}</td>

        <td>
          ${student.passing ? "Passing" : "Failed"}
        </td>

        <td>${student.email}</td>
      </tr>
    `;
  });

  table += `
      </tbody>
    </table>
  `;

  tableContainer.innerHTML = table;
}

// typing search
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", searchStudent);
document.getElementById("searchBtn").addEventListener("click", searchStudent);

// search logic
function searchStudent() {
  const value = searchInput.value.toLowerCase();

  const filtered = originalData.filter((student) => {
    const fullName = `${student.first_name} ${student.last_name}`.toLowerCase();

    return (
      fullName.includes(value) ||
      student.first_name.toLowerCase().includes(value) ||
      student.last_name.toLowerCase().includes(value) ||
      student.email.toLowerCase().includes(value)
    );
  });

  renderTable(filtered);
}

// sort A-Z
document.getElementById("sortAZ").addEventListener("click", () => {
  const sorted = [...originalData].sort((a, b) =>
    `${a.first_name} ${a.last_name}`.localeCompare(
      `${b.first_name} ${b.last_name}`,
    ),
  );

  renderTable(sorted);
});

//sort Z-A
document.getElementById("sortZA").addEventListener("click", () => {
  const sorted = [...originalData].sort((a, b) =>
    `${b.first_name} ${b.last_name}`.localeCompare(
      `${a.first_name} ${a.last_name}`,
    ),
  );

  renderTable(sorted);
});

//Sort by marks
document.getElementById("sortMarks").addEventListener("click", () => {
  const sorted = [...originalData].sort((a, b) => a.marks - b.marks);

  renderTable(sorted);
});

//sort by passing
document.getElementById("sortPassing").addEventListener("click", () => {
  const passed = originalData.filter((student) => student.passing);

  renderTable(passed);
});

// sort by class
document.getElementById("sortClass").addEventListener("click", () => {
  const sorted = [...originalData].sort((a, b) => a.class - b.class);

  renderTable(sorted);
});

// sort by gender
document.getElementById("sortGender").addEventListener("click", () => {
  const females = originalData.filter((student) => student.gender === "Female");

  const males = originalData.filter((student) => student.gender === "Male");

  tableContainer.innerHTML = `
      <h2>Female Students</h2>
      ${generateTable(females)}

      <h2>Male Students</h2>
      ${generateTable(males)}
    `;
});

function generateTable(data) {
  let table = `
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Gender</th>
        <th>Class</th>
        <th>Marks</th>
        <th>Passing</th>
        <th>Email</th>
      </tr>
    </thead>
    <tbody>
  `;

  data.forEach((student) => {
    table += `
      <tr>
        <td>${student.id}</td>

        <td>
          <div class="student-name">
            <img src="${student.img_src}">
            ${student.first_name}
            ${student.last_name}
          </div>
        </td>

        <td>${student.gender}</td>
        <td>${student.class}</td>
        <td>${student.marks}</td>
        <td>${student.passing ? "Passing" : "Failed"}</td>
        <td>${student.email}</td>
      </tr>
    `;
  });

  table += `
    </tbody>
  </table>
  `;

  return table;
}
