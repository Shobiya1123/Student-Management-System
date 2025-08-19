const API_URL = "http://localhost:8080/students";

// GET all students
function loadStudents() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      let list = document.getElementById("studentList");
      list.innerHTML = "";
      data.forEach(s => {
        let li = document.createElement("li");
        li.textContent = `${s.id} - ${s.name} (${s.department})`;

        // Add delete button
        let delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteStudent(s.id);

        li.appendChild(delBtn);
        list.appendChild(li);
      });
    })
    .catch(err => console.error("Error fetching students:", err));
}

// POST add student
function addStudent() {
  const name = document.getElementById("name").value;
  const department = document.getElementById("department").value;

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, department })
  })
    .then(res => res.json())
    .then(data => {
      alert(`Student added: ${data.name}`);
      loadStudents(); // refresh list
    })
    .catch(err => console.error("Error adding student:", err));
}

// DELETE student
function deleteStudent(id) {
  fetch(`${API_URL}/${id}`, { method: "DELETE" })
    .then(() => {
      alert(`Deleted student with ID: ${id}`);
      loadStudents();
    })
    .catch(err => console.error("Error deleting student:", err));
}
