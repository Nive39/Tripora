
// ==========================================
// TRIPORA LOGIN SYSTEM
// Normal Login + Remember Me + Google Demo
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const rememberMe = document.getElementById("rememberMe");
    const loginMessage = document.getElementById("loginMessage");
    const googleButton = document.getElementById("googleSignInBtn");

    // GET REGISTERED USERS
    function getUsers() {
        try {
            const users = JSON.parse(
                localStorage.getItem("triporaUsers")
            );

            return Array.isArray(users) ? users : [];

        } catch (error) {
            console.error("User data error:", error);
            return [];
        }
    }

    // SHOW MESSAGE
    function showMessage(message, type = "error") {
        if (loginMessage) {
            loginMessage.textContent = message;
            loginMessage.style.color =
                type === "success" ? "#16803c" : "#d9534f";
        } else {
            alert(message);
        }
    }

    // SAVE LOGIN SESSION
    function saveLoginSession(user) {

        sessionStorage.setItem("triporaLoggedIn", "true");
        sessionStorage.setItem("triporaUserEmail", user.email);
        sessionStorage.setItem("triporaUserName", user.name || "User");

        sessionStorage.setItem(
            "triporaUserGender",
            (user.gender || "").trim().toLowerCase()
        );

        window.location.href = "index.html";
    }

    // REMEMBER ME
    const savedEmail = localStorage.getItem(
        "triporaRememberedEmail"
    );

    if (savedEmail && emailInput && rememberMe) {
        emailInput.value = savedEmail;
        rememberMe.checked = true;
    }

    // NORMAL LOGIN
    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = emailInput.value.trim().toLowerCase();
            const password = passwordInput.value;

            if (!email || !password) {
                showMessage("Please enter email and password.");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                showMessage("Please enter a valid email address.");
                return;
            }

            const users = getUsers();

            const user = users.find(function (item) {
                return item.email &&
                    item.email.toLowerCase() === email;
            });

            if (!user) {
                showMessage(
                    "Account not found. Please create an account."
                );
                return;
            }

            if (user.password !== password) {
                showMessage(
                    "Incorrect password. Please try again."
                );
                return;
            }

            if (rememberMe && rememberMe.checked) {
                localStorage.setItem(
                    "triporaRememberedEmail",
                    email
                );
            } else {
                localStorage.removeItem(
                    "triporaRememberedEmail"
                );
            }

            saveLoginSession(user);
        });
    }

    // GOOGLE DEMO SIGN-IN
    if (googleButton) {

        googleButton.addEventListener("click", function () {

            const googleEmail = prompt(
                "TRIPORA - Demo Google Sign-In\n\nEnter your registered email:"
            );

            if (googleEmail === null) return;

            const email = googleEmail.trim().toLowerCase();

            if (!email) {
                alert("Please enter your email address.");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                alert("Please enter a valid email address.");
                return;
            }

            const users = getUsers();

            const user = users.find(function (item) {
                return item.email &&
                    item.email.toLowerCase() === email;
            });

            if (!user) {
                alert(
                    "Account not found!\n\nPlease create an account first."
                );
                return;
            }

            alert(
                "Demo Google Sign-In Successful!\n\nWelcome to Tripora, " +
                (user.name || "User") + "!"
            );

            saveLoginSession(user);
        });
    }

});
