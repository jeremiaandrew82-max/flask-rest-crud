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

/* GET USERS */
function getUsers() {
    fetch(`${API}/users`)
        .then(res => res.json())
        .then(data => {
            users.innerHTML = "";
            data.forEach(u => {
                users.innerHTML += `<li>${u.fullname} - ${u.email}</li>`;
            });
        });
}
