
const routeOptions = document.querySelectorAll(".route-option");

routeOptions.forEach(option => {
    option.addEventListener("click", () => {

        routeOptions.forEach(item => {
            item.classList.remove("active");
        });

        option.classList.add("active");

        const travelType = option.textContent.includes("Bus")
            ? "bus"
            : "train";

        document.querySelector(".route-cta").href =
            `search.html?travel=${travelType}`;
    });
});
