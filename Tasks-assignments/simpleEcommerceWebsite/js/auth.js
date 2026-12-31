
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email")
            .value.trim().toLowerCase();

        const password = document.getElementById("password").value;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const existing = users.find(user => user.email === email);

        if (existing) {
            showMessage("Email already registered.", "danger");
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("users", JSON.stringify(users));

        showMessage("Registration successful!", "success");

        registerForm.reset();
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email")
            .value.trim().toLowerCase();

        const password = document.getElementById("password").value;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(u =>
            u.email === email && u.password === password
        );

        if (user) {

            localStorage.setItem("currentUser", JSON.stringify(user));

            alert("Login successful!");

            location.href = "products.html";

        } else {

            showMessage("Invalid email or password.", "danger");

        }
    });
}

function showMessage(text, type) {

    document.getElementById("message").innerHTML =
        `<div class="alert alert-${type}">${text}</div>`;
}