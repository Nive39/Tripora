
// Get HTML elements
const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");

const travelDate = document.getElementById("travelDate");
const passengers = document.getElementById("passengers");

const swapButton = document.getElementById("swapButton");


// 1. Set minimum travel date as today
const today = new Date();

const formattedToday =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

travelDate.min = formattedToday;


// 2. Set maximum travel date as 60 days
const maximumDate = new Date();

maximumDate.setDate(maximumDate.getDate() + 60);

const formattedMaximumDate =
    maximumDate.getFullYear() + "-" +
    String(maximumDate.getMonth() + 1).padStart(2, "0") + "-" +
    String(maximumDate.getDate()).padStart(2, "0");

travelDate.max = formattedMaximumDate;


// 3. Swap From and To locations
swapButton.addEventListener("click", function () {

    const temporaryLocation = fromInput.value;

    fromInput.value = toInput.value;

    toInput.value = temporaryLocation;

});


// 4. Passenger validation
passengers.addEventListener("change", function () {

    if (Number(passengers.value) < 1) {
        passengers.value = 1;
    }

    if (Number(passengers.value) > 6) {
        passengers.value = 6;
    }

});
