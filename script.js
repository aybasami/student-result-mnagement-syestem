const studentName = document.querySelector(
    'input[placeholder="Student Name"]'
);

const studentId = document.querySelector(
    'input[placeholder="Student ID"]'
);

const englishMarks = document.querySelector(
    'input[placeholder="English Marks"]'
);

const mathMarks = document.querySelector(
    'input[placeholder="Mathematics Marks"]'
);

const computerMarks = document.querySelector(
    'input[placeholder="Computer Marks"]'
);

// Get buttons and other elements
const buttons = document.querySelectorAll("button");

const addButton = Array.from(buttons).find(
    button => button.textContent.trim() === "Add Student Result"
);

const searchInput = document.querySelector(
    'input[placeholder="Search by name or ID"]'
);

const gradeFilter = document.querySelector("select");

const table = document.querySelector("table");

// Create table body if not present
let tbody = table.querySelector("tbody");

if (!tbody) {
    tbody = document.createElement("tbody");
    table.appendChild(tbody);
}

// Message area
let message = document.getElementById("message");

if (!message) {
    message = document.createElement("p");
    message.id = "message";
    table.parentElement.insertBefore(message, table);
}

// Class average area
let summary = document.getElementById("summary");

if (!summary) {
    summary = document.createElement("div");
    summary.id = "summary";
    table.parentElement.appendChild(summary);
}
let students = [];

try {
    students = JSON.parse(
        localStorage.getItem("students")
    ) || [];
} catch (error) {
    students = [];
}
function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}
function calculateGrade(average) {

    if (average >= 80) {
        return "A+";
    }
    else if (average >= 70) {
        return "A";
    }
    else if (average >= 60) {
        return "A-";
    }
    else if (average >= 50) {
        return "B";
    }
    else if (average >= 40) {
        return "C";
    }
    else if (average >= 33) {
        return "D";
    }
    else {
        return "F";
    }
}
function showMessage(text, color = "red") {
    message.textContent = text;
    message.style.color = color;
}
function addStudent() {

    const name = studentName.value.trim();
    const id = studentId.value.trim();

    const english = Number(englishMarks.value);
    const mathematics = Number(mathMarks.value);
    const computer = Number(computerMarks.value);

    // Check empty fields
    if (
        !name ||
        !id ||
        englishMarks.value.trim() === "" ||
        mathMarks.value.trim() === "" ||
        computerMarks.value.trim() === ""
    ) {
        showMessage("Please fill in all fields!");
        return;
    }

    // Validate marks
    const marks = [english, mathematics, computer];

    if (
        !marks.every(mark =>
            Number.isFinite(mark) &&
            mark >= 0 &&
            mark <= 100
        )
    ) {
        showMessage("Marks must be between 0 and 100!");
        return;
    }

    // Check duplicate ID
    const duplicate = students.find(
        student => student.id.toLowerCase() === id.toLowerCase()
    );

    if (duplicate) {
        showMessage("Student ID already exists!");
        return;
    }

    // Calculate total and average
    const total = english + mathematics + computer;

    const average = total / 3;

    const grade = calculateGrade(average);
    const student = {
        name: name,
        id: id,
        english: english,
        mathematics: mathematics,
        computer: computer,
        total: total,
        average: Number(average.toFixed(2)),
        grade: grade
    };
    students.push(student);
    saveStudents();
    studentName.value = "";
    studentId.value = "";
    englishMarks.value = "";
    mathMarks.value = "";
    computerMarks.value = "";

    showMessage("Student added successfully!", "green");

    displayStudents
function displayStudents(list = students) {

    tbody.innerHTML = "";

    list.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.name,
            student.id,
            student.total,
            student.average,
            student.grade
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Delete button
        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn delete-btn";

        deleteButton.addEventListener("click", function () {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        tbody.appendChild(row);
    });

    calculateClassAverage();
}
function deleteStudent(id) {

    students = students.filter(
        student => student.id !== id
    );

    saveStudents();

    displayStudents();

    showMessage("Student deleted successfully!", "green");
}
function searchStudents() {

    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    const filteredStudents = students.filter(student => {

        return (
            student.name.toLowerCase().includes(searchText) ||
            student.id.toLowerCase().includes(searchText)
        );

    });

    displayStudents(filteredStudents);
}

    const selectedGrade = gradeFilter.value;

    let filteredStudents = students;

    if (
        selectedGrade !== "" &&
        selectedGrade.toLowerCase() !== "all" &&
        selectedGrade.toLowerCase() !== "all grades"
    ) {
        filteredStudents = students.filter(
            student => student.grade === selectedGrade
        );
    }

    displayStudents(filteredStudents);
}
function calculateClassAverage() {

    if (students.length === 0) {

        summary.textContent = "Class Average: 0";

        return;
    }

    const totalAverage = students.reduce(
        (sum, student) => sum + student.average,
        0
    );

    const classAverage = totalAverage / students.length;

    summary.textContent =
        "Class Average: " + classAverage.toFixed(2);
}
if (addButton) {

    const form = addButton.closest("form");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            addStudent();
        });
    } else {
        addButton.addEventListener("click", addStudent);
    }
}

// Search event
if (searchInput) {
    searchInput.addEventListener(
        "input",
        searchStudents
    );
}

// Grade filter event
if (gradeFilter) {
    gradeFilter.addEventListener(
        "change",
        filterStudents
    );
}
displayStudents();
