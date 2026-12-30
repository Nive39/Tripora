// ==========================================
// TRIPORA LOGOUT SYSTEM
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const logoutButton = document.getElementById("logoutButton");

    if (!logoutButton) return;

    logoutButton.addEventListener("click", function () {

        sessionStorage.removeItem("triporaLoggedIn");
        sessionStorage.removeItem("triporaUserEmail");
        sessionStorage.removeItem("triporaUserName");
        sessionStorage.removeItem("triporaUserGender");

        window.location.replace("login.html");

    });

});