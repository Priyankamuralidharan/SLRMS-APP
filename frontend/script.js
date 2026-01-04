const API = "http://localhost:4000/api";

function loadBooks() {
  fetch(`${API}/books`)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("bookList");
      list.innerHTML = data.map(b => 
        `<li>${b.title} by ${b.author} 
          <span class="badge ${b.available>0?'available':'issued'}">
            ${b.available>0?'Available':'Issued'}
          </span>
        </li>`).join("");
    });
}

function loadStudents() {
  fetch(`${API}/students`)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("studentList");
      list.innerHTML = data.map(s => `<li>${s.name} (${s.rollNo}) - ${s.department}</li>`).join("");
    });
}

function loadIssues() {
  fetch(`${API}/issues`)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("issueList");
      list.innerHTML = data.map(i => 
        `<li>${i.bookId.title} issued to ${i.studentId.name} 
          <span class="badge ${i.returnDate?'available':'issued'}">
            ${i.returnDate?'Returned':'Issued'}
          </span>
        </li>`).join("");
    });
}
