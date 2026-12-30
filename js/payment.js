// ==========================================
// TRIPORA - PAYMENT + COUPON SYSTEM
// ==========================================

const paymentForm = document.getElementById("paymentForm");
const paymentDetails = document.getElementById("paymentDetails");
const paymentInput = document.getElementById("paymentInput");
const paymentInputLabel = document.getElementById("paymentInputLabel");
const paymentHint = document.getElementById("paymentHint");
const paymentMessage = document.getElementById("paymentMessage");
const payButton = document.getElementById("payButton");

const couponInput = document.getElementById("couponInput");
const applyCouponButton = document.getElementById("applyCoupon");
const removeCouponButton = document.getElementById("removeCoupon");
const couponMessage = document.getElementById("couponMessage");

const originalFareElement = document.getElementById("originalFare");
const discountRow = document.getElementById("discountRow");
const discountAmountElement = document.getElementById("discountAmount");
const paymentTotalElement = document.getElementById("paymentTotal");

let bookingSelection = null;
let originalFare = 0;
let discountAmount = 0;
let finalAmount = 0;
let appliedCoupon = null;

// ==========================================
// COUPON DATABASE
// ==========================================

const coupons = {
    WELCOME150: {
        type: "flat",
        value: 150,
        category: "ALL"
    },

    BUS20: {
        type: "percent",
        value: 20,
        category: "BUS"
    },

    TRAIN15: {
        type: "percent",
        value: 15,
        category: "TRAIN"
    }
};

// ==========================================
// LOAD BOOKING DETAILS
// ==========================================

try {
    bookingSelection = JSON.parse(
        sessionStorage.getItem("bookingSelection")
    );
} catch (error) {
    console.error("Booking data error:", error);
}

// ==========================================
// VALIDATE BOOKING
// ==========================================

if (
    !bookingSelection ||
    !bookingSelection.service ||
    !bookingSelection.search ||
    !Array.isArray(bookingSelection.passengerDetails) ||
    bookingSelection.total == null ||
    !Number.isFinite(Number(bookingSelection.total)) ||
    Number(bookingSelection.total) < 0
) {
    document.querySelector(".payment-page").innerHTML = `
        <div class="payment-heading">
            <h1>Booking Details Not Found</h1>
            <p>Please complete passenger details first.</p>

            <a href="../index.html" class="payment-back">
                Go to Home
            </a>
        </div>
    `;
} else {
    initializePaymentPage();
}

// ==========================================
// INITIALIZE PAYMENT PAGE
// ==========================================

function initializePaymentPage() {

    const service = bookingSelection.service;
    const search = bookingSelection.search;

    document.getElementById("paymentService").textContent =
        service.name || "Travel Service";

    document.getElementById("paymentRoute").textContent =
        `${search.from} → ${search.to}`;

    document.getElementById("paymentDate").textContent =
        search.date || "-";

    document.getElementById("paymentPassengers").textContent =
        bookingSelection.passengerDetails.length;

    document.getElementById("paymentSeats").textContent =
        (bookingSelection.seats || [])
            .map(seat => seat?.label ?? seat?.number ?? seat)
            .join(", ");

    // Use the exact amount saved on passenger page.
    // Do not recalculate the total on payment page.

    originalFare = Number(bookingSelection.total);
    finalAmount = originalFare;

    discountAmount = 0;
    appliedCoupon = null;

    couponInput.value = "";
    couponInput.readOnly = false;

    applyCouponButton.disabled = false;
    removeCouponButton.hidden = true;

    renderPassengerFareBreakdown();
    updateFareSummary();
    updatePaymentInput();

    applyCouponButton.addEventListener("click", applyCoupon);
    removeCouponButton.addEventListener("click", removeCoupon);

    couponInput.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            event.preventDefault();
            applyCoupon();
        }
    });

    paymentForm.addEventListener("submit", processPayment);
}

// ==========================================
// PRICE FORMAT
// ==========================================

function formatPrice(amount) {

    return "₹" + Number(amount).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// ==========================================
// DISCOUNT FORMAT
// ==========================================

function formatDiscount(amount) {

    const value = Number(amount);

    if (!Number.isFinite(value) || value === 0) {
        return "−";
    }

    return "−" + formatPrice(Math.abs(value));
}

// ==========================================
// ESCAPE HTML
// ==========================================

function escapeFareHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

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
// GET SELECTED TRAIN CLASS
// ==========================================

function getBookingClass() {

    const candidates = [
        bookingSelection.travelClass,
        bookingSelection.selectedClass,
        bookingSelection.trainClass,
        bookingSelection.class,

        bookingSelection.search?.travelClass,
        bookingSelection.search?.selectedClass,
        bookingSelection.search?.trainClass,
        bookingSelection.search?.class,

        bookingSelection.service?.travelClass,
        bookingSelection.service?.selectedClass,
        bookingSelection.service?.trainClass,
        bookingSelection.service?.class
    ];

    const validClasses = ["2S", "SL", "3A", "2A", "1A"];

    for (const value of candidates) {

        if (typeof value !== "string" || !value.trim()) {
            continue;
        }

        const cls = typeof normalizeClass === "function"
            ? normalizeClass(value)
            : value.trim().toUpperCase();

        if (validClasses.includes(cls)) {
            return cls;
        }
    }

    return null;
}

// ==========================================
// DETECT BUS OR TRAIN
// ==========================================

function getTravelType() {

    const values = [
        bookingSelection.service?.type,
        bookingSelection.search?.travelType,
        bookingSelection.search?.type,
        bookingSelection.search?.mode,
        bookingSelection.service?.travelType,
        bookingSelection.service?.mode
    ];

    for (const value of values) {

        if (typeof value !== "string") continue;

        const type = value.trim().toUpperCase();

        if (type.includes("BUS")) return "BUS";
        if (type.includes("TRAIN")) return "TRAIN";
    }

    return "UNKNOWN";
}

// ==========================================
// PASSENGER FARE DETAILS
// Use saved fare breakdown, not new calculation
// ==========================================

function getPassengerFareDetails() {

    const passengers = bookingSelection.passengerDetails || [];
    const service = bookingSelection.service;

    const cls = getTravelType() === "TRAIN"
        ? getBookingClass()
        : null;

    return passengers.map((passenger, index) => {

        let fare = passenger.fareBreakdown || passenger.fare;

        // Passenger page currently saves aggregate fare only.
        // Use the same fare engine for individual breakdown.

        if (!fare && typeof farePerPassenger === "function") {

            if (getTravelType() !== "TRAIN" || cls) {

                try {
                    fare = farePerPassenger(
                        service,
                        cls,
                        passenger
                    );
                } catch (error) {
                    console.error("Passenger fare error:", error);
                }
            }
        }

        return {
            name: passenger.name || `Passenger ${index + 1}`,
            age: passenger.age,
            seat: bookingSelection.seats?.[index],

            base: fare?.base ?? null,
            discount: fare?.discount ?? null,
            reservation: fare?.reservation ?? 0,
            superfast: fare?.superfast ?? 0,
            gst: fare?.gst ?? 0,
            total: fare?.total ?? null
        };
    });
}

// ==========================================
// HORIZONTAL PASSENGER FARE TABLE
// ==========================================

function renderPassengerFareBreakdown() {

    const container = document.getElementById("passengerFareList");

    const ageDiscountElement =
        document.getElementById("ageDiscountTotal");

    if (!container) return;

    const passengers = getPassengerFareDetails();

    let totalAgeDiscount = 0;

    container.innerHTML = passengers.map((passenger, index) => {

        totalAgeDiscount += Number(passenger.discount) || 0;

        const seatName =
            passenger.seat?.label ??
            passenger.seat?.number ??
            passenger.seat ??
            "-";

        const extraCharges = [];

        if (passenger.reservation > 0) {
            extraCharges.push(
                `Reservation: ${formatPrice(passenger.reservation / 100)}`
            );
        }

        if (passenger.superfast > 0) {
            extraCharges.push(
                `Superfast: ${formatPrice(passenger.superfast / 100)}`
            );
        }

        if (passenger.gst > 0) {
            extraCharges.push(
                `GST: ${formatPrice(passenger.gst / 100)}`
            );
        }

        return `
            <tr>
                <td>
                    <strong>
                        ${index + 1}. ${escapeFareHTML(passenger.name)}
                    </strong>
                </td>

                <td>${escapeFareHTML(passenger.age)}</td>

                <td>${escapeFareHTML(seatName)}</td>

                <td>
                    ${passenger.base !== null
                        ? formatPrice(passenger.base / 100)
                        : "-"}
                </td>

                <td class="fare-discount">
                    ${passenger.discount !== null
                        ? formatDiscount(passenger.discount / 100)
                        : "-"}
                </td>

                <td>
                    <strong>
                        ${passenger.total !== null
                            ? formatPrice(passenger.total / 100)
                            : "-"}
                    </strong>
                </td>
            </tr>

            ${extraCharges.length ? `
                <tr class="fare-extra-row">
                    <td colspan="6">
                        ${extraCharges.join(" · ")}
                    </td>
                </tr>
            ` : ""}
        `;

    }).join("");

    if (ageDiscountElement) {

        ageDiscountElement.textContent =
            formatDiscount(totalAgeDiscount / 100);
    }
}

// ==========================================
// APPLY COUPON
// ==========================================

function applyCoupon() {

    const code = couponInput.value.trim().toUpperCase();

    if (!code) {
        showCouponMessage("Please enter a coupon code.", "error");
        return;
    }

    const coupon = coupons[code];

    if (!coupon) {
        showCouponMessage("Invalid coupon code. Try again.", "error");
        return;
    }

    const travelType = getTravelType();

    if (
        coupon.category !== "ALL" &&
        coupon.category !== travelType
    ) {
        showCouponMessage(
            `This coupon is valid for ${coupon.category} bookings only.`,
            "error"
        );

        return;
    }

    let calculatedDiscount = 0;

    if (coupon.type === "flat") {
        calculatedDiscount = coupon.value;
    }

    if (coupon.type === "percent") {
        calculatedDiscount = originalFare * coupon.value / 100;
    }

    discountAmount = Math.min(
        originalFare,
        Math.round(calculatedDiscount * 100) / 100
    );

    finalAmount = Math.round(
        (originalFare - discountAmount) * 100
    ) / 100;

    appliedCoupon = code;

    couponInput.value = code;
    couponInput.readOnly = true;

    applyCouponButton.disabled = true;
    removeCouponButton.hidden = false;

    showCouponMessage(
        `${code} applied! You saved ${formatPrice(discountAmount)}.`,
        "success"
    );

    updateFareSummary();
}

// ==========================================
// REMOVE COUPON
// ==========================================

function removeCoupon() {

    appliedCoupon = null;
    discountAmount = 0;
    finalAmount = originalFare;

    couponInput.value = "";
    couponInput.readOnly = false;

    applyCouponButton.disabled = false;
    removeCouponButton.hidden = true;

    showCouponMessage("Coupon removed.", "normal");

    updateFareSummary();

    couponInput.focus();
}

// ==========================================
// UPDATE FARE SUMMARY
// ==========================================

function updateFareSummary() {

    originalFareElement.textContent =
        formatPrice(originalFare);

    discountAmountElement.textContent =
        formatDiscount(discountAmount);

    discountRow.hidden = !appliedCoupon;

    paymentTotalElement.textContent =
        formatPrice(finalAmount);

    payButton.textContent =
        `Pay ${formatPrice(finalAmount)}`;
}

// ==========================================
// COUPON MESSAGE
// ==========================================

function showCouponMessage(message, type) {

    couponMessage.textContent = message;
    couponMessage.className = "coupon-message " + type;
}

// ==========================================
// PAYMENT METHOD CHANGE
// ==========================================

const paymentOptions = document.querySelectorAll(
    'input[name="paymentMethod"]'
);

paymentOptions.forEach(option => {

    option.addEventListener("change", updatePaymentInput);
});

// ==========================================
// UPDATE PAYMENT INPUT
// ==========================================

function updatePaymentInput() {

    const selectedOption = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!selectedOption) return;

    const selectedMethod = selectedOption.value;

    paymentInput.value = "";
    paymentMessage.textContent = "";

    if (selectedMethod === "UPI") {

        paymentDetails.classList.remove("hidden");

        paymentInputLabel.textContent = "UPI ID";
        paymentInput.placeholder = "example@upi";
        paymentInput.type = "text";
        paymentInput.required = true;
        paymentInput.maxLength = 50;

        paymentHint.textContent =
            "Enter a demo UPI ID (example: demo@upi).";

    } else if (selectedMethod === "Card") {

        paymentDetails.classList.remove("hidden");

        paymentInputLabel.textContent = "Demo Card Number";
        paymentInput.placeholder = "1234 5678 9012 3456";
        paymentInput.type = "text";
        paymentInput.required = true;
        paymentInput.maxLength = 19;

        paymentHint.textContent =
            "Use only dummy card details.";

    } else if (selectedMethod === "Net Banking") {

        paymentDetails.classList.remove("hidden");

        paymentInputLabel.textContent = "Bank Name";
        paymentInput.placeholder = "Enter demo bank name";
        paymentInput.type = "text";
        paymentInput.required = true;
        paymentInput.maxLength = 40;

        paymentHint.textContent =
            "Enter any sample bank name.";

    } else {

        paymentDetails.classList.add("hidden");
        paymentInput.required = false;
        paymentInput.value = "";
    }
}

// ==========================================
// PROCESS PAYMENT
// ==========================================

function processPayment(event) {

    event.preventDefault();

    const selectedOption = document.querySelector(
        'input[name="paymentMethod"]:checked'
    );

    if (!selectedOption) {

        showMessage("Please select a payment method.");
        return;
    }

    const selectedMethod = selectedOption.value;
    const paymentValue = paymentInput.value.trim();

    // UPI validation

    if (selectedMethod === "UPI") {

        const upiPattern =
            /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/;

        if (!upiPattern.test(paymentValue)) {

            showMessage("Enter a valid demo UPI ID.");
            return;
        }
    }

    // Card validation

    if (selectedMethod === "Card") {

        const digits = paymentValue.replace(/\D/g, "");

        if (!/^\d{16}$/.test(digits)) {

            showMessage("Enter a 16-digit dummy card number.");
            return;
        }
    }

    // Net banking validation

    if (selectedMethod === "Net Banking" && !paymentValue) {

        showMessage("Enter a demo bank name.");
        return;
    }

    // Prevent multiple payments

    payButton.disabled = true;
    applyCouponButton.disabled = true;
    removeCouponButton.disabled = true;

    payButton.textContent = "Processing...";

    paymentMessage.textContent =
        "Processing your demo payment...";

    setTimeout(() => {

        const bookingId =
            "TRP" + Date.now().toString().slice(-8);

        const paymentData = {

            method: selectedMethod,

            status: selectedMethod === "Cash"
                ? "PENDING"
                : "SUCCESS",

            originalAmount: originalFare,
            couponCode: appliedCoupon || "",
            discount: discountAmount,
            amount: finalAmount,

            transactionId:
                selectedMethod === "Cash"
                    ? "NOT-PAID"
                    : "TRP" + Date.now().toString().slice(-10),

            paidAt: new Date().toISOString()
        };

        bookingSelection.bookingId = bookingId;
        bookingSelection.originalTotal = originalFare;
        bookingSelection.discount = discountAmount;
        bookingSelection.couponCode = appliedCoupon || "";
        bookingSelection.total = finalAmount;
        bookingSelection.payment = paymentData;

        sessionStorage.setItem(
            "bookingSelection",
            JSON.stringify(bookingSelection)
        );

        sessionStorage.setItem(
            "paymentData",
            JSON.stringify(paymentData)
        );

        window.location.href = "confirmation.html";

    }, 1200);
}

// ==========================================
// ERROR MESSAGE
// ==========================================

function showMessage(message) {

    paymentMessage.textContent = message;
}

console.log("TRIPORA PAYMENT SYSTEM LOADED");