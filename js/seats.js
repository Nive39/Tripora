
// ==========================================
// TRIPORA - BUS & TRAIN SEAT SELECTION
// MANUAL + AUTO ASSIGN + BERTH PREFERENCE
// IMPROVED SEAT LAYOUT
// ==========================================

"use strict";

const $ = id => document.getElementById(id);

// ==========================================
// HTML ELEMENTS
// ==========================================

const routeTitle = $("routeTitle");
const serviceName = $("serviceName");
const travelDate = $("travelDate");
const passengerInfo = $("passengerInfo");
const seatPrice = $("seatPrice");

const pageTitle = $("pageTitle");
const pageDescription = $("pageDescription");

const layoutTitle = $("layoutTitle");
const layoutDescription = $("layoutDescription");

const vehicleFront = $("vehicleFront");
const seatContainer = $("seatContainer");

const selectedSeatNames = $("selectedSeatNames");
const selectedSeatCount = $("selectedSeatCount");
const summaryPassengers = $("summaryPassengers");
const seatTotal = $("seatTotal");

const seatMessage = $("seatMessage");
const continueButton = $("continueButton");

const manualModeButton = $("manualModeButton");
const autoModeButton = $("autoModeButton");

const preferenceSection = $("preferenceSection");
const preferenceContainer = $("preferenceContainer");
const modeDescription = $("modeDescription");


// ==========================================
// STORAGE
// ==========================================

let searchData = null;
let selectedService = null;
let bookingSelection = null;

try {

    searchData = JSON.parse(
        sessionStorage.getItem("tripSearch")
    );

    selectedService = JSON.parse(
        sessionStorage.getItem("selectedService")
    );

    bookingSelection = JSON.parse(
        sessionStorage.getItem("bookingSelection")
    );

} catch (error) {

    console.error("Unable to read booking data:", error);

}


// ==========================================
// GLOBAL VARIABLES
// ==========================================

let selectedSeats = [];

let passengerCount = Math.min(
    6,
    Math.max(
        1,
        Number(searchData?.passengers || 1)
    )
);

let travelType = String(
    searchData?.type ||
    selectedService?.type ||
    selectedService?.travelType ||
    "bus"
).toLowerCase();

let trainClass = "";

let selectionMode = "manual";

const TOTAL_SEATS = 32;


// ==========================================
// VALIDATION
// ==========================================

if (!searchData || !selectedService) {

    alert("Journey details not found. Please search again.");

    window.location.href = "../index.html";

}


// ==========================================
// NORMALIZE TRAIN CLASS
// ==========================================

function normalizeTrainClass(value) {

    const aliases = {
        "Sleeper": "SL",
        "sleeper": "SL",
        "3AC": "3A",
        "3 Ac": "3A",
        "2AC": "2A",
        "2 Ac": "2A",
        "1AC": "1A",
        "1 Ac": "1A",
        "ChairCar": "CC",
        "Chair Car": "CC",
        "SecondSitting": "2S",
        "Second Sitting": "2S"
    };

    return aliases[value] || value || "SL";

}


// ==========================================
// GET TRAIN CLASS
// ==========================================

function getTrainClass() {

    const candidates = [
        bookingSelection?.trainClass,
        bookingSelection?.selectedClass,
        searchData?.trainClass,
        searchData?.selectedClass,
        selectedService?.selectedClass,
        selectedService?.class
    ];

    for (const candidate of candidates) {

        if (candidate) {
            return normalizeTrainClass(candidate);
        }

    }

    return "SL";

}


if (travelType === "train") {
    trainClass = getTrainClass();
}


// ==========================================
// GET VALUE FROM SERVICE
// ==========================================

function getServiceValue(...values) {

    for (const value of values) {

        if (
            value !== undefined &&
            value !== null &&
            value !== ""
        ) {
            return value;
        }

    }

    return "--";

}


// ==========================================
// DISPLAY JOURNEY DETAILS
// ==========================================

function displayJourneyDetails() {

    const from = getServiceValue(
        searchData.from,
        selectedService.from
    );

    const to = getServiceValue(
        searchData.to,
        selectedService.to
    );

    const service = getServiceValue(
        selectedService.name,
        selectedService.operator,
        selectedService.serviceName,
        selectedService.trainName
    );

    routeTitle.textContent = `${from} → ${to}`;

    serviceName.textContent = service;

    travelDate.textContent = getServiceValue(
        searchData.date,
        searchData.travelDate
    );

    passengerInfo.textContent =
        `${passengerCount} Passenger(s)`;

    if (travelType === "train") {

        pageTitle.textContent = "Select Your Berths";

        pageDescription.textContent =
            "Choose your preferred train berths.";

        layoutTitle.textContent =
            `Train Seat Layout - ${trainClass}`;

        layoutDescription.textContent =
            "Select available berths or use Auto Assign.";

        vehicleFront.textContent = "TRAIN FRONT";

    } else {

        pageTitle.textContent = "Select Your Seats";

        pageDescription.textContent =
            "Choose your preferred bus seats.";

        layoutTitle.textContent = "Bus Seat Layout";

        layoutDescription.textContent =
            "Choose available seats or use Auto Assign.";

        vehicleFront.textContent = "DRIVER";

    }

}


// ==========================================
// BERTH TYPES
// ==========================================

function getBerthTypes() {

    if (trainClass === "2S" || trainClass === "CC") {
        return ["WS", "MS", "AS"];
    }

    if (trainClass === "1A" || trainClass === "2A") {
        return ["LB", "UB"];
    }

    return ["LB", "MB", "UB", "SL", "SU"];

}


// ==========================================
// GET PREFERENCE OPTIONS
// ==========================================

function getPreferenceOptions() {

    return [
        "ANY",
        ...getBerthTypes()
    ];

}


// ==========================================
// CREATE PASSENGER PREFERENCE INPUTS
// ==========================================

function createPreferenceInputs() {

    preferenceContainer.innerHTML = "";

    if (travelType !== "train") {

        preferenceSection.hidden = true;

        return;

    }

    preferenceSection.hidden = false;

    const options = getPreferenceOptions();

    const savedPreferences =
        bookingSelection?.passengerPreferences || [];

    for (let i = 0; i < passengerCount; i++) {

        const wrapper = document.createElement("label");

        wrapper.className = "preference-item";

        const label = document.createElement("span");

        label.textContent =
            `Passenger ${i + 1} Preference`;

        const select = document.createElement("select");

        select.id = `berthPreference${i}`;

        select.dataset.passenger = String(i);

        options.forEach(type => {

            const option = document.createElement("option");

            option.value = type;

            option.textContent =
                type === "ANY"
                    ? "No Preference"
                    : type;

            select.appendChild(option);

        });

        const saved = savedPreferences[i];

        if (saved && options.includes(saved)) {
            select.value = saved;
        }

        wrapper.appendChild(label);
        wrapper.appendChild(select);

        preferenceContainer.appendChild(wrapper);

    }

}


// ==========================================
// READ PREFERENCES
// ==========================================

function getPassengerPreferences() {

    const preferences = [];

    for (let i = 0; i < passengerCount; i++) {

        const select = $(`berthPreference${i}`);

        preferences.push(
            select?.value || "ANY"
        );

    }

    return preferences;

}


// ==========================================
// FARE CALCULATION
// ==========================================

function getSeatPrice() {

    if (travelType === "bus") {

        return Number(selectedService.price || 0);

    }

    if (typeof farePerPassenger === "function") {

        const fare = farePerPassenger(
            selectedService,
            trainClass,
            { age: 25 }
        );

        return Number(fare?.total || 0) / 100;

    }

    return 0;

}


// ==========================================
// ESTIMATED TOTAL
// ==========================================

function getEstimatedTotal(count) {

    return getSeatPrice() * count;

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
// GET BOOKED SEATS
// ==========================================

function getBookedSeats() {

    const explicitBooked =
        selectedService.bookedSeats ||
        selectedService.occupiedSeats ||
        selectedService.unavailableSeats;

    if (Array.isArray(explicitBooked)) {

        return explicitBooked
            .map(Number)
            .filter(number =>
                Number.isInteger(number) &&
                number >= 1 &&
                number <= TOTAL_SEATS
            );

    }

    const available = Number(
        selectedService.seats ??
        selectedService.availableSeats ??
        24
    );

    const bookedCount = Math.max(
        0,
        Math.min(
            TOTAL_SEATS,
            TOTAL_SEATS - available
        )
    );

    const booked = [];

    for (let i = 1; i <= bookedCount; i++) {

        const number = ((i * 7) % TOTAL_SEATS) + 1;

        if (!booked.includes(number)) {
            booked.push(number);
        }

    }

    return booked;

}


// ==========================================
// GET BERTH TYPE FOR SEAT
// ==========================================

function getBerthType(number) {

    if (travelType !== "train") {
        return "";
    }

    const types = getBerthTypes();

    return types[(number - 1) % types.length];

}


// ==========================================
// GET SEAT LABEL
// ==========================================

function getSeatLabel(number) {

    const berth = getBerthType(number);

    if (berth) {
        return `${number} (${berth})`;
    }

    return String(number);

}


// ==========================================
// CREATE SEAT BUTTON
// ==========================================

function createSeatButton(number, bookedSeats) {

    const button = document.createElement("button");

    button.type = "button";

    button.className = "seat available";

    button.dataset.number = String(number);

    const berth = getBerthType(number);

    button.textContent = berth
        ? `${number}\n${berth}`
        : String(number);

    button.setAttribute("aria-pressed", "false");

    if (bookedSeats.includes(number)) {

        button.classList.remove("available");

        button.classList.add("booked");

        button.disabled = true;

        button.setAttribute(
            "aria-label",
            `Seat ${number}, ${berth || "standard seat"}, booked`
        );

        button.title = "This seat is already booked";

    } else {

        button.setAttribute(
            "aria-label",
            `Seat ${number}, ${berth || "standard seat"}, available`
        );

        button.title = "Available seat";

        button.addEventListener(
            "click",
            () => handleSeatClick(number, button)
        );

    }

    return button;

}


// ==========================================
// CREATE IMPROVED BUS + TRAIN LAYOUT
// ==========================================

function createSeatLayout() {

    seatContainer.innerHTML = "";

    const bookedSeats = getBookedSeats();

    // Add layout class according to travel type
    seatContainer.className =
        travelType === "train"
            ? "seat-container train-seat-layout"
            : "seat-container bus-seat-layout";

    // 8 rows, 4 seats per row
    for (let row = 0; row < 8; row++) {

        const rowElement = document.createElement("div");

        rowElement.className = "seat-row";

        for (let col = 0; col < 4; col++) {

            // Middle aisle
            if (col === 2) {

                const aisle = document.createElement("div");

                aisle.className = "seat-aisle";

                aisle.setAttribute("aria-hidden", "true");

                rowElement.appendChild(aisle);

            }

            const number = row * 4 + col + 1;

            const seatButton = createSeatButton(
                number,
                bookedSeats
            );

            rowElement.appendChild(seatButton);

        }

        seatContainer.appendChild(rowElement);

    }

}


// ==========================================
// SEAT CLICK HANDLER
// ==========================================

function handleSeatClick(number, button) {

    if (selectionMode !== "manual") {
        return;
    }

    const existingIndex = selectedSeats.findIndex(
        seat => seat.number === number
    );

    if (existingIndex !== -1) {

        selectedSeats.splice(existingIndex, 1);

        button.classList.remove("selected");

        button.classList.add("available");

        button.setAttribute("aria-pressed", "false");

        button.setAttribute(
            "aria-label",
            `Seat ${number}, ${getBerthType(number) || "standard seat"}, available`
        );

    } else {

        if (selectedSeats.length >= passengerCount) {

            showMessage(
                `You can select only ${passengerCount} seat(s).`,
                "error"
            );

            return;

        }

        const berth = getBerthType(number);

        selectedSeats.push({
            number,
            berth,
            label: getSeatLabel(number)
        });

        button.classList.remove("available");

        button.classList.add("selected");

        button.setAttribute("aria-pressed", "true");

        button.setAttribute(
            "aria-label",
            `Seat ${number}, ${berth || "standard seat"}, selected`
        );

    }

    updateSeatSummary();

    showMessage(
        "Seat selection updated.",
        "info"
    );

}


// ==========================================
// UPDATE SEAT SUMMARY
// ==========================================

function updateSeatSummary() {

    selectedSeatCount.textContent =
        selectedSeats.length;

    summaryPassengers.textContent =
        passengerCount;

    if (selectedSeats.length === 0) {

        selectedSeatNames.textContent =
            "No seats selected";

    } else {

        selectedSeatNames.textContent =
            selectedSeats
                .map(seat => seat.label)
                .join(", ");

    }

    seatTotal.textContent = formatCurrency(
        getEstimatedTotal(selectedSeats.length)
    );

    continueButton.disabled =
        selectedSeats.length !== passengerCount;

}


// ==========================================
// SHOW MESSAGE
// ==========================================

function showMessage(message, type = "info") {

    seatMessage.textContent = message;

    seatMessage.className =
        `seat-message ${type}`;

}


// ==========================================
// CHANGE MODE
// ==========================================

function setSelectionMode(mode) {

    selectionMode = mode;

    selectedSeats = [];

    manualModeButton.classList.toggle(
        "active",
        mode === "manual"
    );

    autoModeButton.classList.toggle(
        "active",
        mode === "auto"
    );

    createSeatLayout();

    updateSeatSummary();

    if (mode === "manual") {

        modeDescription.textContent =
            "Select each available seat manually.";

        showMessage(
            "Manual selection enabled. Choose your seats.",
            "info"
        );

    } else {

        modeDescription.textContent =
            "Choose passenger preferences and click Auto Assign.";

        showMessage(
            "Choose berth preferences, then click Auto Assign again to assign seats.",
            "info"
        );

    }

}


// ==========================================
// FIND AVAILABLE SEATS
// ==========================================

function getAvailableSeatNumbers() {

    const bookedSeats = getBookedSeats();

    const available = [];

    for (let number = 1; number <= TOTAL_SEATS; number++) {

        if (!bookedSeats.includes(number)) {
            available.push(number);
        }

    }

    return available;

}


// ==========================================
// AUTO ASSIGN
// ==========================================

function autoAssignSeats() {

    const availableSeats = getAvailableSeatNumbers();

    const preferences = getPassengerPreferences();

    const assigned = [];

    const remaining = [...availableSeats];

    for (let i = 0; i < passengerCount; i++) {

        const preference = preferences[i] || "ANY";

        let seatIndex = -1;

        if (preference !== "ANY") {

            seatIndex = remaining.findIndex(
                number => getBerthType(number) === preference
            );

            if (seatIndex === -1) {

                selectedSeats = [];

                createSeatLayout();

                updateSeatSummary();

                showMessage(
                    `Passenger ${i + 1}: ${preference} berth is not available. Please choose another preference or use Manual Selection.`,
                    "error"
                );

                return;

            }

        } else {

            seatIndex = 0;

        }

        if (seatIndex < 0 || seatIndex >= remaining.length) {

            selectedSeats = [];

            createSeatLayout();

            updateSeatSummary();

            showMessage(
                "Not enough available seats for all passengers. Please select manually or change your passenger count.",
                "error"
            );

            return;

        }

        const seatNumber = remaining.splice(
            seatIndex,
            1
        )[0];

        assigned.push({
            number: seatNumber,
            berth: getBerthType(seatNumber),
            label: getSeatLabel(seatNumber)
        });

    }

    selectedSeats = assigned;

    createSeatLayout();

    // Mark automatically assigned seats
    selectedSeats.forEach(seat => {

        const button = seatContainer.querySelector(
            `[data-number="${seat.number}"]`
        );

        if (button) {

            button.classList.remove("available");

            button.classList.add("selected");

            button.setAttribute("aria-pressed", "true");

            button.setAttribute(
                "aria-label",
                `Seat ${seat.number}, ${seat.berth || "standard seat"}, selected automatically`
            );

            button.title = "Automatically assigned seat";

        }

    });

    updateSeatSummary();

    showMessage(
        "Seats assigned successfully according to the available preferences. You can switch to Manual Selection if you want to change them.",
        "success"
    );

}


// ==========================================
// SAVE BOOKING SELECTION
// ==========================================

function continueToPassengers() {

    if (selectedSeats.length !== passengerCount) {

        showMessage(
            `Please select ${passengerCount} seat(s) before continuing.`,
            "error"
        );

        return;

    }

    const passengerPreferences =
        travelType === "train"
            ? getPassengerPreferences()
            : [];

    const selection = {

        ...(bookingSelection || {}),

        service: selectedService,

        type: travelType,

        trainClass: trainClass,

        selectedClass: trainClass,

        seats: selectedSeats,

        passengerCount: passengerCount,

        passengerPreferences: passengerPreferences,

        seatSelectionMode: selectionMode,

        search: searchData,

        baseFare: getSeatPrice(),

        estimatedTotal: getEstimatedTotal(
            selectedSeats.length
        ),

        total: getEstimatedTotal(
            selectedSeats.length
        ),

        selectedAt: new Date().toISOString()

    };

    sessionStorage.setItem(
        "bookingSelection",
        JSON.stringify(selection)
    );

    window.location.href = "passengers.html";

}


// ==========================================
// EVENT LISTENERS
// ==========================================

manualModeButton.addEventListener(
    "click",
    () => setSelectionMode("manual")
);

autoModeButton.addEventListener(
    "click",
    () => {

        setSelectionMode("auto");

        autoAssignSeats();

    }
);

continueButton.addEventListener(
    "click",
    continueToPassengers
);


// ==========================================
// INITIALIZE
// ==========================================

function initializeSeatPage() {

    if (!searchData || !selectedService) {
        return;
    }

    displayJourneyDetails();

    createPreferenceInputs();

    createSeatLayout();

    seatPrice.textContent = formatCurrency(
        getSeatPrice()
    );

    updateSeatSummary();

    showMessage(
        "Choose Manual Selection or Auto Assign to continue.",
        "info"
    );

}


// ==========================================
// START
// ==========================================

initializeSeatPage();
