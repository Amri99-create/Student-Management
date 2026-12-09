
const API_URL = "http://16.179.118.107:3000";

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

const studentId = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const collegeInput = document.getElementById("college");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

function showMessage(text) {
    message.textContent = text;
}

// READ: Get all students
async function loadStudents() {
    try {
        const response = await fetch(`${API_URL}/students`);

        if (!response.ok) {
            throw new Error("Unable to fetch students");
        }

        const students = await response.json();

        studentList.replaceChildren();

        students.forEach(student => {
            const row = document.createElement("tr");

            [
                student.studentId,
                student.name,
                student.email,
                student.course,
                student.college
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value || "";
                row.appendChild(cell);
            });

            const actions = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";
            editButton.addEventListener("click", () => {
                editStudent(student);
            });

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.addEventListener("click", () => {
                deleteStudent(student.studentId);
            });

            actions.append(editButton, deleteButton);
            row.appendChild(actions);
            studentList.appendChild(row);
        });

    } catch (error) {
        showMessage(error.message);
    }
}

// CREATE and UPDATE
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const student = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim(),
        college: collegeInput.value.trim()
    };

    if (Object.values(student).some(value => !value)) {
        showMessage("Please fill all fields");
        return;
    }

    const editing = Boolean(studentId.value);

    const url = editing
        ? `${API_URL}/students/${encodeURIComponent(studentId.value)}`
        : `${API_URL}/students`;

    try {
        submitBtn.disabled = true;

        const response = await fetch(url, {
            method: editing ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Operation failed");
        }

        showMessage(result.message);

        form.reset();
        resetForm();
        await loadStudents();

    } catch (error) {
        showMessage(error.message);
    } finally {
        submitBtn.disabled = false;
    }
});

// UPDATE: Load selected student into form
function editStudent(student) {
    studentId.value = student.studentId;
    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;
    collegeInput.value = student.college;

    document.getElementById("formTitle").textContent =
        "Update Student";

    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Reset edit mode
function resetForm() {
    studentId.value = "";

    document.getElementById("formTitle").textContent =
        "Register New Student";

    submitBtn.textContent = "Register Student";
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", () => {
    form.reset();
    resetForm();
    showMessage("");
});

// DELETE
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/students/${encodeURIComponent(id)}`,
            { method: "DELETE" }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Delete failed");
        }

        showMessage(result.message);
        await loadStudents();

    } catch (error) {
        showMessage(error.message);
    }
}

// Refresh button
document.getElementById("refreshBtn")
    .addEventListener("click", loadStudents);

// Load records when website opens
loadStudents();
