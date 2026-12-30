const hero = document.querySelector(".hero");

const travelOptions = document.querySelectorAll(
    'input[name="travelType"]'
);

const travelTabs = document.querySelectorAll(".travel-tab");

const classGroup = document.getElementById("classGroup");
const busTypeGroup = document.getElementById("busTypeGroup");

function updateHero() {

    const selected = document.querySelector(
        'input[name="travelType"]:checked'
    ).value;

    // Update active tab
    travelTabs.forEach(tab => {

        const radio = tab.querySelector("input");

        tab.classList.toggle("active", radio.checked);

    });

    // Train selection
    if (selected === "train") {

        hero.classList.add("train-mode");
        hero.classList.remove("bus-mode");

        classGroup.classList.remove("hidden");
        busTypeGroup.classList.add("hidden");

    }

    // Bus selection
    else {

        hero.classList.add("bus-mode");
        hero.classList.remove("train-mode");

        classGroup.classList.add("hidden");
        busTypeGroup.classList.remove("hidden");

    }

}

// Listen for tab changes
travelOptions.forEach(option => {

    option.addEventListener("change", updateHero);

});

// Initial setup
updateHero();