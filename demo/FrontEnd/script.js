
const API = "http://localhost:3031";

// GET - Display all students
async function getStudents() {
    try {
        const response = await fetch(`${API}/getstud`);

        if (!response.ok) {
            throw new Error("Unable to fetch students");
        }

        const students = await response.json();

        const table = document.getElementById("studentTable");
        table.innerHTML = "";

        students.forEach(student => {
            table.innerHTML += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.age}</td>
                    <td>${student.department}</td>
                    <td>
                        <button onclick="editStudent(${student.id},
                            '${student.name}', ${student.age},
                            '${student.department}')">Edit</button>

                        <button class="delete-btn"
                            onclick="deleteStudent(${student.id})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

        showMessage("Students fetched successfully!");

    } catch (error) {
        showMessage(error.message);
    }
}


// POST - Add new student
async function addStudent() {
    const student = getFormData();

    try {
        const response = await fetch(`${API}/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        if (!response.ok) throw new Error("Failed to add student");

        showMessage("Student added successfully!");
        clearForm();
        getStudents();

    } catch (error) {
        showMessage(error.message);
    }
}


// PUT - Update existing student
async function updateStudent() {
    const student = getFormData();

    try {
        const response = await fetch(
            `${API}/updatestud/${student.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        if (!response.ok) throw new Error("Failed to update student");

        showMessage("Student updated successfully!");
        clearForm();
        getStudents();

    } catch (error) {
        showMessage(error.message);
    }
}

async function updateStudent() {
    const student = getFormData();

    try {
        const response = await fetch(
            `${API}/update/${student.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        if (!response.ok) throw new Error("Failed to update student");

        showMessage("Student updated successfully!");
        clearForm();
        getStudents();

    } catch (error) {
        showMessage(error.message);
    }
}

// DELETE - Delete student by ID
async function deleteStudent(id) {
    if (!confirm("Are you sure?")) return;

    try {
        const response = await fetch(
            `${API}/delete/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error("Failed to delete student");

        showMessage("Student deleted successfully!");
        getStudents();

    } catch (error) {
        showMessage(error.message);
    }
}


// Get form values
function getFormData() {
    return {
        id: Number(document.getElementById("id").value),
        name: document.getElementById("name").value,
        age: Number(document.getElementById("age").value),
        department: document.getElementById("department").value
    };
}


// Fill form for editing
function editStudent(id, name, age, department) {
    document.getElementById("id").value = id;
    document.getElementById("name").value = name;
    document.getElementById("age").value = age;
    document.getElementById("department").value = department;
}


// Clear form
function clearForm() {
    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("department").value = "";
}


// Display message
function showMessage(message) {
    document.getElementById("message").innerText = message;
}
