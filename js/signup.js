
const signupForm = document.getElementById("signupForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const signupMessage = document.getElementById("signupMessage");

signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = fullName.value.trim();
    const userEmail = email.value.trim().toLowerCase();
    const userPassword = password.value;
    const confirmValue = confirmPassword.value;

    if (userPassword !== confirmValue) {
        showMessage("Passwords do not match.", "#d9534f");
        return;
    }

    if (userPassword.length < 6) {
        showMessage("Password must contain at least 6 characters.", "#d9534f");
        return;
    }

    let users = JSON.parse(localStorage.getItem("triporaUsers")) || [];

    const existingUser = users.find(user => user.email === userEmail);

    if (existingUser) {
        showMessage("This email is already registered. Please sign in.", "#d9534f");
        return;
    }

    users.push({
        name: name,
        email: userEmail,
        password: userPassword
    });

    localStorage.setItem("triporaUsers", JSON.stringify(users));

    showMessage("Account created successfully! Redirecting to login...", "#176b39");

    signupForm.reset();

    setTimeout(function () {
        window.location.href = "login.html";
    }, 1200);
});

function showMessage(message, color) {
    signupMessage.textContent = message;
    signupMessage.style.color = color;
}
