
const forgotForm = document.getElementById("forgotForm");

const emailInput = document.getElementById("email");
const newPassword = document.getElementById("newPassword");
const confirmPassword = document.getElementById("confirmPassword");
const message = document.getElementById("message");

forgotForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    const password = newPassword.value;
    const confirm = confirmPassword.value;

    let users = JSON.parse(localStorage.getItem("triporaUsers")) || [];

    // Check registered email
    const userIndex = users.findIndex(function (user) {
        return user.email === email;
    });

    if (userIndex === -1) {
        showMessage(
            "Email not registered. Please check your email.",
            "#d9534f"
        );
        return;
    }

    // Check password length
    if (password.length < 6) {
        showMessage(
            "Password must contain at least 6 characters.",
            "#d9534f"
        );
        return;
    }

    // Check password match
    if (password !== confirm) {
        showMessage(
            "New password and confirm password do not match.",
            "#d9534f"
        );
        return;
    }

    // Update existing account password
    users[userIndex].password = password;

    localStorage.setItem("triporaUsers", JSON.stringify(users));

    // Clear old remembered email if needed
    localStorage.removeItem("triporaRememberedEmail");

    // Clear any old login session
    sessionStorage.removeItem("triporaLoggedIn");
    sessionStorage.removeItem("triporaUserEmail");
    sessionStorage.removeItem("triporaUserName");

    showMessage(
        "Password updated successfully! Redirecting to Login...",
        "#176b39"
    );

    forgotForm.reset();

    setTimeout(function () {
        window.location.href = "login.html";
    }, 1500);
});

function showMessage(text, color) {
    message.textContent = text;
    message.style.color = color;
}
