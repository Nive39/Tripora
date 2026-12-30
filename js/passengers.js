
// ==========================================
// TRIPORA - PASSENGER DETAILS
// BUS + TRAIN FARE CALCULATION
// SEAT + BERTH PREFERENCE INTEGRATION
// ==========================================

"use strict";

const passengerForms = document.getElementById("passengerForms");
const passengerForm = document.getElementById("passengerForm");
const passengerMessage = document.getElementById("passengerMessage");

let bookingSelection = null;

try {
    bookingSelection = JSON.parse(
        sessionStorage.getItem("bookingSelection")
    );
} catch (error) {
    console.error("Booking data error:", error);
}


// ==========================================
// GET PASSENGER COUNT
// ==========================================

function getPassengerCount() {

    return Number(
        bookingSelection?.passengerCount ||
        bookingSelection?.passengers ||
        bookingSelection?.search?.passengers ||
        1
    );

}


// ==========================================
// GET TRAVEL TYPE
// ==========================================

function getTravelType() {

    return String(
        bookingSelection?.type ||
        bookingSelection?.service?.type ||
        bookingSelection?.service?.travelType ||
        bookingSelection?.search?.type ||
        "bus"
    ).toLowerCase();

}


// ==========================================
// CHECK BOOKING DATA
// ==========================================

if (
    !bookingSelection ||
    !bookingSelection.service ||
    !bookingSelection.search ||
    !Array.isArray(bookingSelection.seats) ||
    bookingSelection.seats.length === 0
) {

    document.querySelector(".passenger-page").innerHTML = `
        <div class="passenger-heading">
            <h1>Booking Details Not Found</h1>
            <p>Please select your service and seats first.</p>

            <a href="../index.html"
               class="passenger-continue-button">
                Go to Home
            </a>
        </div>
    `;

} else if (
    getPassengerCount() < 1 ||
    bookingSelection.seats.length !== getPassengerCount()
) {

    document.querySelector(".passenger-page").innerHTML = `
        <div class="passenger-heading">
            <h1>Seat Details Mismatch</h1>
            <p>Please go back and select the correct number of seats.</p>

            <a href="seats.html"
               class="passenger-continue-button">
                Back to Seat Selection
            </a>
        </div>
    `;

} else {

    initializePassengerPage();

}


// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHTML(value) {

    return String(value ?? "").replace(
        /[&<>"']/g,
        character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]
    );

}


// ==========================================
// BERTH PREFERENCE LABEL
// ==========================================

function getPreferenceLabel(value) {

    const labels = {
        ANY: "No Preference",
        LB: "Lower Berth",
        MB: "Middle Berth",
        UB: "Upper Berth",
        SL: "Side Lower",
        SU: "Side Upper",
        WS: "Window Seat",
        MS: "Middle Seat",
        AS: "Aisle Seat"
    };

    return labels[value] || value || "No Preference";

}


// ==========================================
// GET PASSENGER SEAT
// ==========================================

function getPassengerSeat(index) {

    const seat = bookingSelection.seats[index];

    if (!seat) {
        return null;
    }

    if (typeof seat === "object") {
        return seat;
    }

    return {
        number: seat,
        label: String(seat),
        berth: ""
    };

}


// ==========================================
// GET PASSENGER PREFERENCE
// ==========================================

function getPassengerPreference(index) {

    const preferences =
        bookingSelection.passengerPreferences || [];

    return preferences[index] || "ANY";

}


// ==========================================
// INITIALIZE PAGE
// ==========================================

function initializePassengerPage() {

    const service = bookingSelection.service;
    const search = bookingSelection.search;

    const count = getPassengerCount();
    const travelType = getTravelType();

    // Keep service type consistent for fare calculation.
    service.type = travelType;

    bookingSelection.passengerCount = count;
    bookingSelection.type = travelType;

    document.getElementById("passengerRoute").textContent =
        `${search.from} → ${search.to}`;

    document.getElementById("passengerService").textContent =
        service.name ||
        service.operator ||
        service.serviceName ||
        "Selected Service";

    document.getElementById("passengerDate").textContent =
        `Date: ${search.date || search.travelDate || "--"}`;

    document.getElementById("passengerSeatInfo").textContent =
        `${count} Passenger(s)`;

    document.getElementById("summaryService").textContent =
        service.name ||
        service.operator ||
        service.serviceName ||
        "Selected Service";

    document.getElementById("summaryRoute").textContent =
        `${search.from} → ${search.to}`;

    document.getElementById("summaryDate").textContent =
        search.date || search.travelDate || "--";

    document.getElementById("summaryCount").textContent =
        count;

    document.getElementById("summarySeats").textContent =
        bookingSelection.seats
            .map((seat, index) => {

                const item = getPassengerSeat(index);

                return item?.label ||
                    item?.number ||
                    String(seat);

            })
            .join(", ");

    document.getElementById("summaryTotal").textContent =
        formatCurrency(bookingSelection.total || 0);

    createPassengerForms(count, travelType);

    sessionStorage.setItem(
        "bookingSelection",
        JSON.stringify(bookingSelection)
    );

}


// ==========================================
// FORMAT CURRENCY
// ==========================================

function formatCurrency(amount) {

    return "₹" + Number(amount || 0).toLocaleString(
        "en-IN",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );

}


// ==========================================
// CREATE PASSENGER FORMS
// ==========================================

function createPassengerForms(count, travelType) {

    let html = "";

    for (let i = 1; i <= count; i++) {

        const seat = getPassengerSeat(i - 1);

        const preference = getPassengerPreference(i - 1);

        const seatLabel = seat?.label ||
            seat?.number ||
            "--";

        const assignedBerth = seat?.berth || "";

        const preferenceLabel =
            getPreferenceLabel(preference);

        html += `
            <div class="passenger-card">

                <div class="passenger-card-heading">
                    <h3>Passenger ${i}</h3>
                    <span>Traveller ${i}</span>
                </div>

                <div class="passenger-input-grid">

                    <div class="passenger-field">
                        <label for="name${i}">Full Name *</label>

                        <input
                            type="text"
                            id="name${i}"
                            name="name${i}"
                            placeholder="Enter full name"
                            maxlength="60"
                            required
                        >
                    </div>

                    <div class="passenger-field">
                        <label for="age${i}">Age *</label>

                        <input
                            type="number"
                            id="age${i}"
                            name="age${i}"
                            placeholder="Enter age"
                            min="0"
                            max="120"
                            required
                        >
                    </div>

                    <div class="passenger-field">
                        <label for="gender${i}">Gender *</label>

                        <select id="gender${i}" required>
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div class="passenger-field">
                        <label for="idType${i}">ID Proof *</label>

                        <select id="idType${i}" required>
                            <option value="">Select ID Proof</option>
                            <option value="Aadhaar">Aadhaar Card</option>
                            <option value="Passport">Passport</option>
                            <option value="Driving Licence">Driving Licence</option>
                            <option value="Voter ID">Voter ID</option>
                        </select>
                    </div>

                    <div class="passenger-field full-width">
                        <label for="idNumber${i}">ID Number *</label>

                        <input
                            type="text"
                            id="idNumber${i}"
                            placeholder="Enter demo ID number"
                            maxlength="30"
                            required
                        >
                    </div>

                    <div class="passenger-field full-width">
                        <label>Assigned Seat</label>

                        <input
                            type="text"
                            value="${escapeHTML(seatLabel)}"
                            readonly
                        >
                    </div>

                    ${
                        travelType === "train"
                        ? `
                            <div class="passenger-field">
                                <label>Assigned Berth</label>

                                <input
                                    type="text"
                                    value="${escapeHTML(assignedBerth || "Not specified")}"
                                    readonly
                                >
                            </div>

                            <div class="passenger-field">
                                <label>Requested Preference</label>

                                <input
                                    type="text"
                                    value="${escapeHTML(preferenceLabel)}"
                                    readonly
                                >
                            </div>
                        `
                        : ""
                    }

                </div>
            </div>
        `;
    }

    passengerForms.innerHTML = html;

}


// ==========================================
// GET SELECTED TRAIN CLASS
// ==========================================

function getTrainClass(service) {

    const validClasses = ["2S", "SL", "3A", "2A", "1A"];

    const classAliases = {

        "SECOND SITTING": "2S",
        "SEAT": "2S",
        "SITTING": "2S",
        "2S": "2S",

        "SLEEPER": "SL",
        "SLEEPER CLASS": "SL",
        "SL": "SL",

        "3AC": "3A",
        "AC 3 TIER": "3A",
        "AC 3-TIER": "3A",
        "3A": "3A",

        "2AC": "2A",
        "AC 2 TIER": "2A",
        "AC 2-TIER": "2A",
        "2A": "2A",

        "1AC": "1A",
        "AC 1 TIER": "1A",
        "AC 1-TIER": "1A",
        "1A": "1A"

    };

    let savedSearch = {};
    let savedService = {};

    try {

        savedSearch = JSON.parse(
            sessionStorage.getItem("tripSearch")
        ) || {};

        savedService = JSON.parse(
            sessionStorage.getItem("selectedService")
        ) || {};

    } catch (error) {

        console.error("Saved class data error:", error);

    }

    const search = bookingSelection.search || {};

    const candidates = [

        bookingSelection.travelClass,
        bookingSelection.selectedClass,
        bookingSelection.trainClass,
        bookingSelection.class,

        search.travelClass,
        search.selectedClass,
        search.trainClass,
        search.class,

        service.travelClass,
        service.selectedClass,
        service.trainClass,
        service.class,

        savedSearch.travelClass,
        savedSearch.selectedClass,
        savedSearch.trainClass,
        savedSearch.class,

        savedService.travelClass,
        savedService.selectedClass,
        savedService.trainClass,
        savedService.class

    ];

    for (const value of candidates) {

        if (typeof value !== "string") continue;

        const raw = value.trim().toUpperCase();

        const cls = classAliases[raw] || raw;

        if (validClasses.includes(cls)) {

            console.log("Selected Train Class:", cls);

            return cls;

        }

    }

    console.error("Booking Selection:", bookingSelection);

    return null;

}


// ==========================================
// SAVE TRAIN CLASS
// ==========================================

function saveTrainClass(trainClass) {

    if (!trainClass) return;

    bookingSelection.travelClass = trainClass;
    bookingSelection.selectedClass = trainClass;
    bookingSelection.trainClass = trainClass;
    bookingSelection.class = trainClass;

    bookingSelection.search.travelClass = trainClass;
    bookingSelection.search.selectedClass = trainClass;
    bookingSelection.search.trainClass = trainClass;
    bookingSelection.search.class = trainClass;

    bookingSelection.service.travelClass = trainClass;
    bookingSelection.service.selectedClass = trainClass;
    bookingSelection.service.trainClass = trainClass;
    bookingSelection.service.class = trainClass;

}


// ==========================================
// CALCULATE FINAL BOOKING FARE
// ==========================================

function calculateBookingFare(passengers) {

    const service = bookingSelection.service;

    if (typeof calculateTotalFare !== "function") {

        throw new Error(
            "Fare engine not loaded. Check fare.js script order."
        );

    }

    const travelType = getTravelType();

    service.type = travelType;

    let trainClass = null;

    if (travelType === "train") {

        trainClass = getTrainClass(service);

        if (!trainClass) {

            throw new Error(
                "Train class not found. Please go back and select a class."
            );

        }

        saveTrainClass(trainClass);

    }

    if (!["bus", "train"].includes(travelType)) {

        throw new Error("Invalid travel type.");

    }

    const fareBreakdown = calculateTotalFare(
        service,
        trainClass,
        passengers
    );

    return {

        totalRupees: fareBreakdown.total / 100,

        breakdown: fareBreakdown,

        trainClass

    };

}


// ==========================================
// FORM SUBMISSION
// ==========================================

if (passengerForm) {

    passengerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!bookingSelection) return;

        const count = getPassengerCount();

        const travelType = getTravelType();

        const passengers = [];

        for (let i = 1; i <= count; i++) {

            const name =
                document.getElementById(`name${i}`).value.trim();

            const ageValue =
                document.getElementById(`age${i}`).value.trim();

            const age = Number(ageValue);

            const gender =
                document.getElementById(`gender${i}`).value;

            const idType =
                document.getElementById(`idType${i}`).value;

            const idNumber =
                document.getElementById(`idNumber${i}`).value.trim();

            const seat = getPassengerSeat(i - 1);

            const berthPreference =
                getPassengerPreference(i - 1);

            if (
                !name ||
                ageValue === "" ||
                !gender ||
                !idType ||
                !idNumber
            ) {

                showMessage(
                    `Please complete all details for Passenger ${i}.`
                );

                return;

            }

            if (
                !Number.isInteger(age) ||
                age < 0 ||
                age > 120
            ) {

                showMessage(
                    `Enter a valid age for Passenger ${i}.`
                );

                return;

            }

            passengers.push({

                name,
                age,
                gender,
                idType,
                idNumber,

                seatNumber: seat?.number ?? null,

                seatLabel: seat?.label ||
                    String(seat?.number ?? "--"),

                berth: seat?.berth || null,

                berthPreference:
                    travelType === "train"
                        ? berthPreference
                        : null

            });

        }


        // ======================================
        // CHILD + ADULT VALIDATION
        // ======================================

        const hasChild = passengers.some(
            passenger => passenger.age < 18
        );

        const hasAdult = passengers.some(
            passenger => passenger.age >= 18
        );

        if (hasChild && !hasAdult) {

            showMessage(
                "Passengers below 18 must travel with an adult."
            );

            return;

        }


        // ======================================
        // AGE-BASED FARE CALCULATION
        // ======================================

        try {

            const fareResult = calculateBookingFare(passengers);

            bookingSelection.passengerDetails = passengers;

            bookingSelection.passengerCount = count;

            bookingSelection.type = travelType;

            bookingSelection.total =
                fareResult.totalRupees;

            bookingSelection.fareBreakdown =
                fareResult.breakdown;

            bookingSelection.fareCalculatedAt =
                new Date().toISOString();


            // UPDATE SUMMARY TOTAL

            document.getElementById("summaryTotal").textContent =
                formatCurrency(fareResult.totalRupees);


            // SAVE BOOKING

            sessionStorage.setItem(
                "bookingSelection",
                JSON.stringify(bookingSelection)
            );

            sessionStorage.setItem(
                "passengerDetails",
                JSON.stringify(passengers)
            );


            showMessage(
                "Passenger details saved. Proceeding to payment..."
            );

            window.location.href = "payment.html";

        } catch (error) {

            console.error("Fare calculation error:", error);

            showMessage(error.message);

        }

    });

}


// ==========================================
// MESSAGE
// ==========================================

function showMessage(message) {

    if (passengerMessage) {

        passengerMessage.textContent = message;

    }

}


console.log(
    "TRIPORA PASSENGER DETAILS + BERTH INTEGRATION LOADED"
);
