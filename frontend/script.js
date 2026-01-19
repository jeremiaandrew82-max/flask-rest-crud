const API = "http://127.0.0.1:5000/api";

/* REGISTER */
function register() {
  fetch(`${API}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullname: fullname.value,
      email: email.value,
      password: password.value
    })
  })
  .then(res => res.json())
  .then(data => {
    registerMsg.innerText = data.message || data.error;
  });
}

/* LOGIN */
function login() {
  fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: loginEmail.value,
      password: loginPassword.value
    })
  })
  .then(res => res.json())
  .then(data => {
    loginMsg.innerText = data.message || data.error;
  });
}

/* LOAD USERS */
function loadUsers() {
  fetch(`${API}/users`)
    .then(res => res.json())
    .then(data => {
      usersTable.innerHTML = "";
      data.forEach(u => {
        usersTable.innerHTML += `
          <tr>
            <td>${u.id}</td>
            <td>
              <input class="form-control" value="${u.fullname}"
                onchange="updateUser(${u.id}, this.value, null)">
            </td>
            <td>
              <input class="form-control" value="${u.email}"
                onchange="updateUser(${u.id}, null, this.value)">
            </td>
            <td>
              <button class="btn btn-danger btn-sm"
                onclick="deleteUser(${u.id})">Delete</button>
            </td>
          </tr>
        `;
      });
    });
}

/* UPDATE USER */
function updateUser(id, fullname, email) {
  fetch(`${API}/users/${id}`)
    .then(res => res.json())
    .then(user => {
      fetch(`${API}/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullname: fullname || user.fullname,
          email: email || user.email
        })
      });
    });
}

/* DELETE USER */
function deleteUser(id) {
  if (!confirm("Delete this user?")) return;

  fetch(`${API}/users/${id}`, { method: "DELETE" })
    .then(() => loadUsers());
}
