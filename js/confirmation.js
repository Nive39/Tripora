
// ==========================================
// TRIPORA - BOOKING CONFIRMATION
// 10-DIGIT PNR + BOARD BY TIME
// CANVAS BARCODE + PRINTABLE E-TICKET
// ==========================================


// ==========================================
// GET BOOKING DETAILS
// ==========================================

let bookingSelection = null;
let paymentData = {};

try {

    bookingSelection = JSON.parse(
        sessionStorage.getItem("bookingSelection")
    );

    paymentData = JSON.parse(
        sessionStorage.getItem("paymentData")
    ) || {};

} catch (error) {

    console.error("Unable to read booking details:", error);
}


// ==========================================
// CHECK BOOKING DATA
// ==========================================

if (!bookingSelection || !bookingSelection.service) {

    alert("No booking details found!");

    window.location.href = "../index.html";

} else {

    const service = bookingSelection.service;
    const search = bookingSelection.search || {};

    // MERGE PAYMENT DATA
    const payment = {
        ...paymentData,
        ...(bookingSelection.payment || {})
    };

    // SEAT DATA FOR INTERNAL CALCULATIONS ONLY
    const seats = bookingSelection.seats || [];


    // ==========================================
    // GENERATE OR REUSE 10-DIGIT PNR
    // ==========================================

    let bookingId = String(bookingSelection.bookingId || "");

    if (!/^\d{10}$/.test(bookingId)) {

        bookingId = String(
            Math.floor(1000000000 + Math.random() * 9000000000)
        );

        bookingSelection.bookingId = bookingId;

        sessionStorage.setItem(
            "bookingSelection",
            JSON.stringify(bookingSelection)
        );
    }

    document.getElementById("bookingId").textContent = bookingId;


    // ==========================================
    // CANVAS BARCODE GENERATION
    // ==========================================

    function drawPnrBarcode(pnr) {

        const canvas = document.getElementById("pnrBarcode");

        if (!canvas) {
            console.error("Barcode canvas not found!");
            return;
        }

        const context = canvas.getContext("2d");

        if (!context) {
            console.error("Canvas context unavailable!");
            return;
        }

        const width = canvas.width;
        const height = canvas.height;

        // White background
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, width, height);

        // Demo barcode pattern:
        // Each PNR digit is converted into a 5-bit pattern.
        // This is a visual project barcode, not a
        // standards-compliant scanner barcode.

        const startPattern = [1, 1, 1, 0, 1, 0, 1];
        const endPattern = [1, 0, 1, 0, 1, 1, 1];

        let pattern = [...startPattern];

        for (const digit of String(pnr)) {

            const binary = (Number(digit) + 1)
                .toString(2)
                .padStart(5, "0");

            for (const bit of binary) {
                pattern.push(Number(bit));
            }

            // Separator between digits
            pattern.push(0);
        }

        pattern.push(...endPattern);

        const moduleWidth = 7;
        const totalWidth = pattern.length * moduleWidth;

        const startX = (width - totalWidth) / 2;

        const normalBarHeight = 112;
        const guardBarHeight = 140;
        const normalBarY = 22;
        const guardBarY = 8;

        context.fillStyle = "#111111";

        pattern.forEach((bit, index) => {

            if (bit !== 1) {
                return;
            }

            const x = startX + (index * moduleWidth);

            const isGuard =
                index < startPattern.length ||
                index >= pattern.length - endPattern.length;

            const barY = isGuard ? guardBarY : normalBarY;

            const barHeight = isGuard
                ? guardBarHeight
                : normalBarHeight;

            context.fillRect(
                x,
                barY,
                moduleWidth,
                barHeight
            );
        });

        // Display PNR below the barcode
        const barcodePnrText = document.getElementById("barcodePnrText");

        if (barcodePnrText) {
            barcodePnrText.textContent = pnr;
        }
    }

    // Draw barcode using the generated PNR
    drawPnrBarcode(bookingId);


    // ==========================================
    // BOOKING STATUS
    // ==========================================

    const status = String(
        payment.status || "SUCCESS"
    ).toUpperCase();

    const statusElement = document.getElementById("bookingStatus");

    if (status === "PENDING") {

        statusElement.textContent = "PAYMENT PENDING";
        statusElement.classList.add("pending-status");

    } else {

        statusElement.textContent = "CONFIRMED";
    }


    // ==========================================
    // JOURNEY DETAILS
    // ==========================================

    document.getElementById("confirmService").textContent =
        service.name || "Travel Service";

    document.getElementById("confirmType").textContent =
        (service.type || search.travelType || "-").toUpperCase();

    document.getElementById("confirmFrom").textContent =
        search.from || "-";

    document.getElementById("confirmTo").textContent =
        search.to || "-";

    document.getElementById("confirmDate").textContent =
        search.date || "-";

    document.getElementById("confirmDeparture").textContent =
        service.departure || "-";

    document.getElementById("confirmArrival").textContent =
        service.arrival || "-";


    // ==========================================
    // FORMAT DURATION
    // ==========================================

    function formatConfirmationDuration(duration) {

        if (
            typeof duration === "number" ||
            /^\d+$/.test(String(duration))
        ) {

            const totalMinutes = Number(duration);

            const hours = Math.floor(totalMinutes / 60);
            const minutes = totalMinutes % 60;

            return `${hours}h ${minutes}m`;
        }

        return duration || "-";
    }

    document.getElementById("confirmDuration").textContent =
        formatConfirmationDuration(service.duration);


    // ==========================================
    // BOARD BY - 30 MINUTES BEFORE DEPARTURE
    // ==========================================

    function getBoardByTime(departure) {

        if (!departure) {
            return "Not available";
        }

        const value = String(departure).trim();

        let hours;
        let minutes;

        const timeMatch = value.match(
            /^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i
        );

        if (timeMatch) {

            hours = Number(timeMatch[1]);
            minutes = Number(timeMatch[2]);

            const period = timeMatch[3]
                ? timeMatch[3].toUpperCase()
                : "";

            if (
                minutes > 59 ||
                hours > (period ? 12 : 23) ||
                hours < 0 ||
                (period && hours === 0)
            ) {
                return "Not available";
            }

            if (period === "PM" && hours !== 12) {
                hours += 12;
            }

            if (period === "AM" && hours === 12) {
                hours = 0;
            }

        } else {

            const dateValue = new Date(value);

            if (Number.isNaN(dateValue.getTime())) {
                return "Not available";
            }

            hours = dateValue.getHours();
            minutes = dateValue.getMinutes();
        }

        let totalMinutes = (hours * 60) + minutes;

        totalMinutes -= 30;

        if (totalMinutes < 0) {
            totalMinutes += 1440;
        }

        const boardHours = Math.floor(totalMinutes / 60);
        const boardMinutes = totalMinutes % 60;

        const period = boardHours >= 12 ? "PM" : "AM";

        let displayHours = boardHours % 12;

        if (displayHours === 0) {
            displayHours = 12;
        }

        return (
            displayHours +
            ":" +
            String(boardMinutes).padStart(2, "0") +
            " " +
            period
        );
    }

    document.getElementById("confirmBoardBy").textContent =
        getBoardByTime(service.departure);


    // ==========================================
    // PASSENGER DETAILS
    // ==========================================

    const passengerList = document.getElementById(
        "passengerTicketList"
    );

    const passengerDetails =
        bookingSelection.passengerDetails || [];

    if (passengerDetails.length > 0) {

        passengerList.innerHTML = passengerDetails.map(
            (passenger, index) => {

                return `
                    <div class="ticket-passenger">

                        <div class="ticket-passenger-heading">
                            Passenger ${index + 1}
                        </div>

                        <div class="ticket-passenger-details">

                            <p>
                                <span>Name</span>
                                <strong>${escapeHTML(passenger.name || "-")}</strong>
                            </p>

                            <p>
                                <span>Age</span>
                                <strong>${escapeHTML(passenger.age ?? "-")}</strong>
                            </p>

                            <p>
                                <span>Gender</span>
                                <strong>${escapeHTML(passenger.gender || "-")}</strong>
                            </p>

                        </div>

                    </div>
                `;
            }
        ).join("");

    } else {

        passengerList.textContent =
            "Passenger details not available.";
    }


    // ==========================================
    // FARE FORMAT
    // ==========================================

    function formatConfirmationPrice(amount) {

        return "₹" + (Number(amount || 0) / 100).toLocaleString(
            "en-IN",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );
    }


    // ==========================================
    // PASSENGER FARE BREAKDOWN
    // ==========================================

    function renderConfirmationFare() {

        const passengers =
            bookingSelection.passengerDetails || [];

        const cls =
            bookingSelection.trainClass ||
            bookingSelection.class ||
            search.trainClass ||
            search.class ||
            service.class ||
            "SL";

        let totalAgeDiscount = 0;

        const container = document.getElementById(
            "confirmPassengerFareList"
        );

        if (typeof farePerPassenger !== "function") {

            container.textContent = "Fare details unavailable.";
            return;
        }

        container.innerHTML = passengers.map(
            (passenger, index) => {

                const fare = farePerPassenger(
                    service,
                    cls,
                    passenger
                );

                totalAgeDiscount += Number(fare.discount || 0);

                return `
                    <div class="ticket-passenger">

                        <div class="ticket-passenger-heading">
                            ${index + 1}. ${escapeHTML(passenger.name || "-")}
                        </div>

                        <div class="payment-detail-row">

                            <span>
                                Age ${escapeHTML(passenger.age ?? "-")}
                            </span>

                            <strong>
                                ${formatConfirmationPrice(fare.total)}
                            </strong>

                        </div>

                        <div class="payment-detail-row">

                            <span>Base Fare</span>

                            <strong>
                                ${formatConfirmationPrice(fare.base)}
                            </strong>

                        </div>

                        <div class="payment-detail-row">

                            <span>Age Discount</span>

                            <strong style="color:#16834a">
                                −${formatConfirmationPrice(fare.discount)}
                            </strong>

                        </div>

                    </div>
                `;
            }
        ).join("");

        document.getElementById("confirmAgeDiscount").textContent =
            "−" + formatConfirmationPrice(totalAgeDiscount);

        document.getElementById("confirmCouponDiscount").textContent =
            "−" + Number(bookingSelection.discount || 0).toLocaleString(
                "en-IN",
                {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }
            );

        document.getElementById("confirmFinalFare").textContent =
            "₹" + Number(bookingSelection.total || 0).toLocaleString(
                "en-IN",
                {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }
            );
    }

    renderConfirmationFare();


    // ==========================================
    // PAYMENT DETAILS
    // ==========================================

    document.getElementById("confirmPayment").textContent =
        payment.method || "-";

    document.getElementById("confirmTransaction").textContent =
        payment.transactionId || "-";

    const totalAmount = Number(bookingSelection.total || 0);

    document.getElementById("confirmTotal").textContent =
        "₹" + totalAmount.toLocaleString("en-IN");


    // ==========================================
    // SAVE BOOKING TO LOCAL STORAGE
    // ==========================================

    saveBooking();
}


// ==========================================
// PREVENT HTML INJECTION
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}


// ==========================================
// SAVE BOOKING
// ==========================================

function saveBooking() {

    const bookingList = JSON.parse(
        localStorage.getItem("trip:bookings")
    ) || [];

    const alreadySaved = bookingList.some(
        booking => booking.bookingId === bookingSelection.bookingId
    );

    if (!alreadySaved) {

        const finalBooking = {

            bookingId: bookingSelection.bookingId,

            service: bookingSelection.service,

            search: bookingSelection.search,

            seats: bookingSelection.seats,

            passengers:
                bookingSelection.passengerCount ||
                bookingSelection.passengers,

            passengerCount:
                bookingSelection.passengerCount ||
                bookingSelection.passengers,

            passengerDetails:
                bookingSelection.passengerDetails || [],

            total: bookingSelection.total,

            payment: {
                ...paymentData,
                ...(bookingSelection.payment || {})
            },

            bookingStatus:
                String(
                    (
                        bookingSelection.payment ||
                        paymentData ||
                        {}
                    ).status || "SUCCESS"
                ).toUpperCase() === "PENDING"
                    ? "PENDING"
                    : "CONFIRMED",

            createdAt: new Date().toISOString()
        };

        bookingList.push(finalBooking);

        localStorage.setItem(
            "trip:bookings",
            JSON.stringify(bookingList)
        );
    }
}


// ==========================================
// PRINT TICKET
// ==========================================

const printButton = document.getElementById("printButton");

if (printButton) {

    printButton.addEventListener("click", function () {

        // Ensure barcode is drawn before opening print dialog
        const pnr = document.getElementById("bookingId").textContent;

        if (/^\d{10}$/.test(pnr)) {
            drawPnrBarcode(pnr);
        }

        window.print();
    });
}
