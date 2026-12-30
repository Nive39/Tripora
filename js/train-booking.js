const stations = [
    { name: "Chennai Central", code: "MAS" },
    { name: "Coimbatore Junction", code: "CBE" },
    { name: "Madurai Junction", code: "MDU" },
    { name: "Tiruchirappalli Junction", code: "TPJ" },
    { name: "Salem Junction", code: "SA" },
    { name: "Erode Junction", code: "ED" },
    { name: "Tiruppur", code: "TUP" },
    { name: "Bengaluru City", code: "SBC" },
    { name: "Hyderabad Deccan", code: "HYB" },
    { name: "New Delhi", code: "NDLS" },
    { name: "Mumbai Central", code: "MMCT" },
    { name: "Kochi", code: "ERS" },
    { name: "Thanjavur Junction", code: "TJ" },
    { name: "Tirunelveli Junction", code: "TEN" }
];

const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const dateInput = document.getElementById("travelDate");
const message = document.getElementById("searchMessage");

const selected = {
    from: null,
    to: null
};

/* PROMOTIONAL BANNER */

document.getElementById("closeBanner")
    .addEventListener("click", function () {

        document.getElementById("promoBanner").style.display = "none";

    });

/* DATE FUNCTIONS */

function getLocalDate(days = 0) {

    const date = new Date();

    date.setDate(date.getDate() + days);

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1)
        .padStart(2, "0");

    const day = String(date.getDate())
        .padStart(2, "0");

    return `${year}-${month}-${day}`;
}

dateInput.min = getLocalDate();

dateInput.value = getLocalDate();

document.querySelectorAll("[data-days]")
    .forEach(button => {

        button.addEventListener("click", function () {

            const days = Number(this.dataset.days);

            dateInput.value = getLocalDate(days);

        });

    });

/* STATION AUTOCOMPLETE */

function setupAutocomplete(input, dropdown, type) {

    input.addEventListener("input", function () {

        selected[type] = null;

        const query = this.value.trim().toLowerCase();

        dropdown.innerHTML = "";

        if (!query) {

            dropdown.classList.remove("show");

            return;
        }

        const matches = stations.filter(station => {

            return station.name.toLowerCase().includes(query)
                || station.code.toLowerCase().includes(query);

        });

        matches.forEach(station => {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "suggestion";

            button.textContent =
                `${station.name} (${station.code})`;

            button.addEventListener("click", function () {

                input.value = station.name;

                selected[type] = station;

                dropdown.classList.remove("show");

                message.textContent = "";

            });

            dropdown.appendChild(button);

        });

        dropdown.classList.toggle(
            "show",
            matches.length > 0
        );

    });

}

setupAutocomplete(
    fromInput,
    document.getElementById("fromSuggestions"),
    "from"
);

setupAutocomplete(
    toInput,
    document.getElementById("toSuggestions"),
    "to"
);

/* CLOSE DROPDOWNS */

document.addEventListener("click", function (event) {

    if (!event.target.closest(".station-field")) {

        document.querySelectorAll(".suggestions")
            .forEach(dropdown => {

                dropdown.classList.remove("show");

            });

    }

});

/* SWAP STATIONS */

document.getElementById("swapButton")
    .addEventListener("click", function () {

        const oldFrom = fromInput.value;

        fromInput.value = toInput.value;

        toInput.value = oldFrom;

        const oldSelected = selected.from;

        selected.from = selected.to;

        selected.to = oldSelected;

        document.querySelectorAll(".suggestions")
            .forEach(dropdown => {

                dropdown.classList.remove("show");

            });

    });

/* SEARCH VALIDATION */

document.getElementById("searchForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        message.textContent = "";

        const from = stations.find(station =>
            station.name.toLowerCase() ===
            fromInput.value.trim().toLowerCase()
        );

        const to = stations.find(station =>
            station.name.toLowerCase() ===
            toInput.value.trim().toLowerCase()
        );

        if (!from || !to) {

            message.textContent =
                "Please select valid From and To stations.";

            return;
        }

        if (from.code === to.code) {

            message.textContent =
                "From and To stations cannot be the same.";

            return;
        }

        if (!dateInput.value ||
            dateInput.value < getLocalDate()) {

            message.textContent =
                "Please select a valid journey date.";

            return;
        }

        const searchData = {

            from: from.name,

            to: to.name,

            fromCode: from.code,

            toCode: to.code,

            date: dateInput.value,

            type: "train",

            freeCancellation:
                document.getElementById("freeCancellation").checked

        };

        localStorage.setItem(
            "tripSearch",
            JSON.stringify(searchData)
        );

        showDialog(
            "Search successful",
            `${from.name} to ${to.name} on ${dateInput.value}. ` +
            "Your search has been saved for the results page."
        );

    });

/* OFFER DIALOG */

const dialog = document.getElementById("infoDialog");

function showDialog(title, content) {

    document.getElementById("dialogTitle")
        .textContent = title;

    document.getElementById("dialogText")
        .textContent = content;

    dialog.showModal();

}

document.querySelectorAll(".offer-card")
    .forEach(card => {

        card.addEventListener("click", function () {

            const code = this.dataset.offer;

            showDialog(
                "Train booking offer",
                `Demo offer code: ${code}`
            );

        });

    });

document.getElementById("closeDialog")
    .addEventListener("click", function () {

        dialog.close();

    });

/* NAVIGATION */

document.getElementById("menuToggle")
    .addEventListener("click", function () {

        document.getElementById("navLinks")
            .classList.toggle("open");

    });

document.querySelectorAll("[data-panel]")
    .forEach(button => {

        button.addEventListener("click", function () {

            const panel = this.dataset.panel;

            showDialog(
                panel,
                `${panel} section of the booking prototype.`
            );

        });

    });

document.getElementById("appButton")
    .addEventListener("click", function () {

        showDialog(
            "redRail app",
            "This is a frontend demonstration. " +
            "The app link is not connected."
        );

    });

document.getElementById("bookingsButton")
    .addEventListener("click", function () {

        window.location.href = "pages/bookings.html";

    });