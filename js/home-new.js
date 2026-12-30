const closeHomePromo =
    document.getElementById("closeHomePromo");

const homePromo =
    document.getElementById("homePromo");

if (closeHomePromo && homePromo) {

    closeHomePromo.addEventListener("click", function () {

        homePromo.style.display = "none";

    });

}