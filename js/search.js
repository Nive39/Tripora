	// ==========================================
// TRIPORA - BUS & TRAIN SEARCH
// ==========================================

(function () {

    "use strict";

    console.log("TRIPORA SEARCH JS LOADED");

    // ======================================
    // HTML ELEMENTS
    // ======================================

    const searchForm =
        document.getElementById("searchForm");

    const fromInput =
        document.getElementById("from");

    const toInput =
        document.getElementById("to");

    const travelDateInput =
        document.getElementById("travelDate");

    const passengersInput =
        document.getElementById("passengers");

    const travelClassInput =
        document.getElementById("travelClass");

    const busTypeInput =
        document.getElementById("busType");

    const searchMessage =
        document.getElementById("searchMessage");

    const RECENT = "triporaRecentSearches";
    const POPULAR = "triporaPopularRoutes";

    if (!searchForm) {
        console.error("Search form not found!");
        return;
    }

    // ======================================
    // DATE FORMAT
    // ======================================

    function formatDate(date) {

        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            date.getDate()
        ).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    // ======================================
    // DATE LIMIT
    // ======================================

    if (travelDateInput) {

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const maximumDate = new Date(today);

        maximumDate.setDate(
            maximumDate.getDate() + 60
        );

        travelDateInput.min = formatDate(today);

        travelDateInput.max = formatDate(maximumDate);

        if (!travelDateInput.value) {
            travelDateInput.value = formatDate(today);
        }
    }

    // ======================================
    // MESSAGE
    // ======================================

    function showMessage(message) {

        if (searchMessage) {

            searchMessage.textContent = message;
            searchMessage.style.color = "#d9534f";

        } else {

            alert(message);
        }
    }

    function clearMessage() {

        if (searchMessage) {
            searchMessage.textContent = "";
        }
    }

    // ======================================
    // GET TRAVEL TYPE
    // ======================================

    function getTravelType() {

        const selectedType = searchForm.querySelector(
            'input[name="travelType"]:checked'
        );

        if (selectedType) {
            return selectedType.value.toLowerCase();
        }

        const currentPage =
            window.location.pathname.toLowerCase();

        if (currentPage.endsWith("/bus.html")) {
            return "bus";
        }

        if (currentPage.endsWith("/train.html")) {
            return "train";
        }

        return null;
    }

    // ======================================
    // NORMALIZE TRAIN CLASS
    // ======================================

    function normalizeTrainClass(value) {

        const cls = String(value || "")
            .trim()
            .toUpperCase();

        const aliases = {

            "SLEEPER": "SL",
            "SLEEPER CLASS": "SL",
            "SLEEPER (SL)": "SL",
            "SL": "SL",

            "SECOND SITTING": "2S",
            "SECOND SITTING (2S)": "2S",
            "2S": "2S",

            "AC 3 TIER": "3A",
            "AC 3-TIER": "3A",
            "3 TIER AC": "3A",
            "3A": "3A",

            "AC 2 TIER": "2A",
            "AC 2-TIER": "2A",
            "2 TIER AC": "2A",
            "2A": "2A",

            "FIRST AC": "1A",
            "AC FIRST CLASS": "1A",
            "1A": "1A"
        };

        return aliases[cls] || cls;
    }

    // ======================================
    // GET TRAIN CLASS
    // ======================================

    function getTrainClass() {

        let value = "";

        if (travelClassInput) {
            value = travelClassInput.value;
        }

        // Support radio buttons
        if (!value) {

            const checkedClass =
                searchForm.querySelector(
                    'input[name="travelClass"]:checked'
                );

            if (checkedClass) {
                value = checkedClass.value;
            }
        }

        // Support name attribute
        if (!value) {

            const classField =
                searchForm.querySelector(
                    'select[name="travelClass"]'
                );

            if (classField) {
                value = classField.value;
            }
        }

        return normalizeTrainClass(value);
    }

    // ======================================
    // ROUTE KEY
    // ======================================

    function routeKey(route) {

        return JSON.stringify([

            String(route.travelType || "")
                .trim().toLowerCase(),

            String(route.from || "")
                .trim().toLowerCase(),

            String(route.to || "")
                .trim().toLowerCase()

        ]);
    }

    // ======================================
    // READ STORAGE
    // ======================================

    function readRoutes(key) {

        try {

            const data = JSON.parse(
                localStorage.getItem(key) || "[]"
            );

            return Array.isArray(data) ? data : [];

        } catch (error) {

            console.error("Storage read error:", error);
            return [];
        }
    }

    // ======================================
    // RECENT SEARCHES
    // ======================================

    function saveRecentSearch(route) {

        try {

            let recent = readRoutes(RECENT);

            recent = recent.filter(item =>
                routeKey(item) !== routeKey(route)
            );

            recent.unshift({

                ...route,

                searchedAt: new Date().toISOString()
            });

            recent = recent.slice(0, 20);

            localStorage.setItem(
                RECENT,
                JSON.stringify(recent)
            );

        } catch (error) {

            console.error("Recent search error:", error);
        }
    }

    // ======================================
    // POPULAR ROUTES
    // ======================================

    function updatePopularRoutes(route) {

        try {

            const popular = readRoutes(POPULAR);

            const index = popular.findIndex(item =>
                routeKey(item) === routeKey(route)
            );

            if (index !== -1) {

                const existing = popular[index];

                popular[index] = {

                    ...existing,
                    ...route,

                    count: (Number(existing.count) || 0) + 1,

                    lastSearched: new Date().toISOString()
                };

            } else {

                popular.push({

                    ...route,

                    count: 1,

                    lastSearched: new Date().toISOString()
                });
            }

            popular.sort((a, b) =>
                (Number(b.count) || 0) -
                (Number(a.count) || 0)
            );

            localStorage.setItem(
                POPULAR,
                JSON.stringify(popular)
            );

        } catch (error) {

            console.error("Popular routes error:", error);
        }
    }

    // ======================================
    // SEARCH AGAIN AUTO FILL
    // ======================================

    try {

        const repeatData = sessionStorage.getItem(
            "triporaRepeatSearch"
        );

        if (repeatData) {

            const route = JSON.parse(repeatData);

            const typeInput = Array.from(
                searchForm.querySelectorAll(
                    'input[name="travelType"]'
                )
            ).find(input =>
                input.value.toLowerCase() ===
                String(route.travelType || "").toLowerCase()
            );

            if (typeInput) {

                typeInput.checked = true;

                typeInput.dispatchEvent(
                    new Event("change", {
                        bubbles: true
                    })
                );
            }

            if (fromInput) {
                fromInput.value = route.from || "";
            }

            if (toInput) {
                toInput.value = route.to || "";
            }

            if (passengersInput) {
                passengersInput.value =
                    String(route.passengers || 1);
            }

            if (travelDateInput && route.date) {

                if (
                    route.date >= travelDateInput.min &&
                    route.date <= travelDateInput.max
                ) {
                    travelDateInput.value = route.date;
                }
            }

            if (travelClassInput && route.travelClass) {

                travelClassInput.value = route.travelClass;

                travelClassInput.dispatchEvent(
                    new Event("change", {
                        bubbles: true
                    })
                );
            }

            if (busTypeInput && route.busType) {
                busTypeInput.value = route.busType;
            }

            sessionStorage.removeItem(
                "triporaRepeatSearch"
            );

            searchForm.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

    } catch (error) {

        console.error("Repeat search error:", error);

        sessionStorage.removeItem(
            "triporaRepeatSearch"
        );
    }

    // ======================================
    // SEARCH SUBMIT
    // ======================================

    searchForm.addEventListener("submit", function (event) {

        event.preventDefault();

        clearMessage();

        const from = fromInput
            ? fromInput.value.trim()
            : "";

        const to = toInput
            ? toInput.value.trim()
            : "";

        const date = travelDateInput
            ? travelDateInput.value
            : "";

        const passengers = passengersInput
            ? Number(passengersInput.value)
            : 1;

        const travelType = getTravelType();

        const travelClass = getTrainClass();

        const busType = busTypeInput
            ? busTypeInput.value
            : "all";

        // ==================================
        // VALIDATE TRAVEL TYPE
        // ==================================

        if (!["bus", "train"].includes(travelType)) {

            showMessage("Please select Bus or Train.");
            return;
        }

        // ==================================
        // VALIDATE TRAIN CLASS
        // ==================================

        if (travelType === "train") {

            const validClasses = [
                "2S", "SL", "3A", "2A", "1A"
            ];

            if (!validClasses.includes(travelClass)) {

                showMessage(
                    "Please select a valid train class."
                );

                if (travelClassInput) {
                    travelClassInput.focus();
                }

                return;
            }
        }

        // ==================================
        // VALIDATE LOCATIONS
        // ==================================

        if (!from || !to) {

            showMessage(
                "Please enter From and To locations."
            );

            return;
        }

        if (from.toLowerCase() === to.toLowerCase()) {

            showMessage(
                "From and To locations cannot be the same."
            );

            return;
        }

        // ==================================
        // VALIDATE DATE
        // ==================================

        if (!date) {

            showMessage("Please select your travel date.");
            return;
        }

        const selectedDate = new Date(
            date + "T00:00:00"
        );

        const today = new Date();

        today.setHours(0, 0, 0, 0);

        const maximumDate = new Date(today);

        maximumDate.setDate(
            maximumDate.getDate() + 60
        );

        if (
            isNaN(selectedDate.getTime()) ||
            selectedDate < today ||
            selectedDate > maximumDate
        ) {

            showMessage(
                "Please select a date within the next 60 days."
            );

            return;
        }

        // ==================================
        // VALIDATE PASSENGERS
        // ==================================

        if (
            !Number.isInteger(passengers) ||
            passengers < 1 ||
            passengers > 6
        ) {

            showMessage(
                "Passengers must be between 1 and 6."
            );

            return;
        }

        // ==================================
        // CREATE SEARCH DATA
        // ==================================

        const selectedClass =
            travelType === "train"
                ? travelClass
                : null;

        const searchData = {

            travelType: travelType,

            from: from,

            to: to,

            date: date,

            passengers: passengers,

            travelClass: selectedClass,

            selectedClass: selectedClass,

            trainClass: selectedClass,

            class: selectedClass,

            busType: travelType === "bus"
                ? busType
                : null
        };

        // ==================================
        // SAVE SESSION DATA
        // ==================================

        try {

            sessionStorage.setItem(
                "tripSearch",
                JSON.stringify(searchData)
            );

            sessionStorage.removeItem(
                "selectedService"
            );

            sessionStorage.removeItem(
                "bookingSelection"
            );

            sessionStorage.removeItem(
                "selectedSeats"
            );

            console.log(
                "Trip Search Saved:",
                searchData
            );

        } catch (error) {

            console.error("Session storage error:", error);

            showMessage("Unable to save search details.");

            return;
        }

        // ==================================
        // RECENT AND POPULAR SEARCHES
        // ==================================

        saveRecentSearch(searchData);

        updatePopularRoutes(searchData);

        // ==================================
        // OPEN RESULTS PAGE
        // ==================================

        window.location.href = "pages/results.html";

    });

})();






