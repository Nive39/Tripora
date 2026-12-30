// ==========================================
// TRIPORA - REGISTER ACCOUNT
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registerForm");
    const message = document.getElementById("registerMessage");

    function showMessage(text, success = false) {
        message.textContent = text;
        message.style.color = success ? "green" : "#d9534f";
    }

    function getUsers() {
        try {
            const users = JSON.parse(
                localStorage.getItem("triporaUsers") || "[]"
            );

            return Array.isArray(users) ? users : [];

        } catch (error) {
            return [];
        }
    }

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email")
            .value.trim().toLowerCase();

        const gender = document.getElementById("gender").value;

        const password = document.getElementById("password").value;

        const confirmPassword = document
            .getElementById("confirmPassword").value;

        if (!name || !email || !password) {
            showMessage("Please fill all required fields.");
            return;
        }

        if (password.length < 8) {
            showMessage("Password must have at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("Passwords do not match.");
            return;
        }

        const users = getUsers();

        const existingUser = users.find(function (user) {
            return user.email &&
                user.email.toLowerCase() === email;
        });

        if (existingUser) {
            showMessage("Account already exists. Please log in.");
            return;
        }

        const newUser = {
            name: name,
            email: email,
            password: password,
            gender: gender
        };

        users.push(newUser);

        try {
            localStorage.setItem(
                "triporaUsers",
                JSON.stringify(users)
            );
        } catch (error) {
            showMessage("Unable to save account. Please try again.");
            return;
        }

        showMessage(
            "Account created successfully! Redirecting to login...",
            true
        );

        form.reset();

        setTimeout(function () {
            window.location.href = "../login.html";
        }, 1500);

    });

});
