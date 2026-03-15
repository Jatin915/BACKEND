const container = document.getElementById("students");

//display students
async function loadStudents() {
    const res = await fetch('http://localhost:5500/api/students');
    const students = await res.json();

    container.innerHTML = '';

    students.forEach(student => {
        const card = document.createElement('div');
        card.innerHTML = `
        <h3>${student.name}</h3>
        <p>${student.course}</p>
        <p>${student.email}</p>
        <div class="actions">
            <button onclick=deleteStudents(${student.id})>Delete</button>
        </div>`

        card.className = "card";
        container.appendChild(card);
    });
}

//add students
async function addStudents() {
    const name = document.getElementById('name');
    const course = document.getElementById('course');
    const email = document.getElementById('email');

    const respone = await fetch('http://127.0.0.1:5500/api/students', {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name, course, email}),
    });
    console.log(await res.json());
    loadStudents();
}

//delete students
async function deleteStudents(id) {
    const res = await fetch(`http://127.0.0.1:5500/api/students?id=${id}`, {
        method: "DELETE",
    });
    console.log(await res.json());
    loadStudents();
}

loadStudents();