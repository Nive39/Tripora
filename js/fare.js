
// ==========================================
// TRIPORA - BUS & TRAIN FARE ENGINE
// UPDATED FARE CALCULATION
// ==========================================

const TRIPORA_RATE_PER_KM = {
    "2S": 0.35,
    "SL": 0.55,
    "3A": 1.45,
    "2A": 2.05,
    "1A": 3.50
};

// ==========================================
// GET AGE-BASED DISCOUNT
// ==========================================

function getAgeDiscount(age) {

    age = Number(age);

    if (age < 5) return 1;
    if (age >= 5 && age < 12) return 0.50;
    if (age >= 60) return 0.30;

    return 0;
}

// ==========================================
// CALCULATE FARE FOR ONE PASSENGER
// ==========================================

function farePerPassenger(service, cls, passenger) {

    const age = Number(passenger.age);

    let base = 0;
    let reservation = 0;
    let superfast = 0;
    let discount = 0;
    let gst = 0;

    // ======================================
    // BELOW 5 YEARS - COMPLETELY FREE
    // ======================================

    if (age < 5) {

        return {
            base: 0,
            reservation: 0,
            superfast: 0,
            discount: 0,
            gst: 0,
            total: 0
        };
    }

    // ======================================
    // BUS FARE
    // ======================================

    if (service.type === "bus") {

        // Bus price is stored in rupees
        base = Math.round(Number(service.price) * 100);

    }

    // ======================================
    // TRAIN FARE
    // ======================================

    else if (service.type === "train") {

        cls = cls || service.class || "SL";

        // Validate train class
        if (!Object.prototype.hasOwnProperty.call(
            TRIPORA_RATE_PER_KM,
            cls
        )) {

            throw new Error("Invalid train class selected.");
        }

        // ==================================
        // DISTANCE × CLASS RATE
        // JSON class fare is not used.
        // ==================================

        const distanceKm = Number(service.distanceKm);

        if (!Number.isFinite(distanceKm) || distanceKm <= 0) {

            throw new Error(
                "Valid journey distance is required for train fare."
            );
        }

        base = Math.round(
            distanceKm *
            TRIPORA_RATE_PER_KM[cls] *
            100
        );

        // Reservation charge
        reservation = cls === "2S" ? 1500 : 4000;

        // Superfast charge
        superfast = service.superfast === true ? 3000 : 0;

    }

    else {

        throw new Error("Invalid travel service type.");
    }

    // ======================================
    // AGE-BASED DISCOUNT
    // ======================================

    discount = Math.round(
        base * getAgeDiscount(age)
    );

    // ======================================
    // GST ONLY FOR AC TRAIN CLASSES
    // ======================================

    if (
        service.type === "train" &&
        ["3A", "2A", "1A"].includes(cls)
    ) {

        gst = Math.round(
            (base - discount + reservation) * 0.05
        );
    }

    // ======================================
    // FINAL TOTAL
    // ======================================

    const total =
        base -
        discount +
        reservation +
        superfast +
        gst;

    return {
        base,
        reservation,
        superfast,
        discount,
        gst,
        total
    };
}

// ==========================================
// CALCULATE TOTAL FARE FOR ALL PASSENGERS
// ==========================================

function calculateTotalFare(service, cls, passengers) {

    const amounts = {
        base: 0,
        reservation: 0,
        superfast: 0,
        discount: 0,
        gst: 0,
        total: 0
    };

    passengers.forEach(passenger => {

        const fare = farePerPassenger(
            service,
            cls,
            passenger
        );

        Object.keys(amounts).forEach(key => {

            amounts[key] += fare[key];

        });

    });

    return amounts;
}

// ==========================================
// CONVERT PAISE TO RUPEES
// ==========================================

function formatFare(paise) {

    return "₹" + (Number(paise) / 100).toLocaleString(
        "en-IN",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );
}

// ==========================================
// CANCELLATION REFUND CALCULATION
// ==========================================

function cancellationRefund(total, hoursToDeparture) {

    let pct;

    if (hoursToDeparture > 48) pct = 10;
    else if (hoursToDeparture > 12) pct = 25;
    else if (hoursToDeparture > 4) pct = 50;
    else pct = 100;

    const deducted = Math.round(total * pct / 100);

    return {
        pct,
        deducted,
        refunded: total - deducted
    };
}

// ==========================================
// JOURNEY DURATION
// ==========================================

function durationMinutes(depart, arrive) {

    const [dh, dm] = depart.split(":").map(Number);
    const [ah, am] = arrive.split(":").map(Number);

    let mins =
        (ah * 60 + am) -
        (dh * 60 + dm);

    if (mins < 0) mins += 24 * 60;

    return mins;
}

// ==========================================
// FORMAT DURATION
// ==========================================

function formatDuration(minutes) {

    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    return `${hours}h ${mins}m`;
}

console.log("TRIPORA UPDATED FARE ENGINE LOADED");
