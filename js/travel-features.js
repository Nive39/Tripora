/* ==========================================
   TRIPORA - PREMIUM SIDEBAR FEATURES
   Travel Statistics | Popular Routes | Recent
========================================== */

(function () {
    "use strict";

    const RECENT = "triporaRecentSearches";
    const POPULAR = "triporaPopularRoutes";

    const panel = document.getElementById("featurePanel");
    const content = document.getElementById("bookingContent");

    const buttons = document.querySelectorAll(
        ".sidebar-menu .profile-menu"
    );

    if (!panel || !content) return;

    let current = "bookings";

    /* ==========================================
       PREMIUM CSS
    ========================================== */

    const featureStyle = document.createElement("style");

    featureStyle.textContent = `

        .feature-panel {
            font-family: "DM Sans", sans-serif;
            color: #202b42;
        }

        .feature-heading {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            margin-bottom: 27px;
        }

        .feature-heading h2 {
            font-family: "Manrope", sans-serif;
            font-size: 23px;
            font-weight: 800;
            color: #202b42;
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .feature-heading h2 i {
            width: 45px;
            height: 45px;
            border-radius: 14px;
            background: #fff0e8;
            color: #d9534f;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 19px;
            flex-shrink: 0;
        }

        .feature-subtitle {
            color: #9298a3;
            font-size: 13px;
            margin-top: 6px;
        }

        .feature-badge {
            background: #fff0e8;
            color: #d9534f;
            padding: 9px 14px;
            border-radius: 30px;
            font-size: 11px;
            font-weight: 800;
            white-space: nowrap;
        }

        /* STATISTICS CARDS */

        .feature-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 15px;
            margin-bottom: 22px;
        }

        .feature-tile {
            background: #fff;
            border: 1px solid #eee9e5;
            border-radius: 17px;
            padding: 19px;
            min-height: 140px;
            position: relative;
            overflow: hidden;
            transition: 0.25s;
        }

        .feature-tile:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 25px rgba(32,43,66,0.07);
        }

        .feature-tile::after {
            content: "";
            width: 75px;
            height: 75px;
            border-radius: 50%;
            position: absolute;
            right: -28px;
            top: -28px;
            background: var(--tile-soft);
        }

        .feature-tile-icon {
            width: 37px;
            height: 37px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: var(--tile-soft);
            color: var(--tile-color);
            font-size: 16px;
            margin-bottom: 14px;
        }

        .feature-tile-label {
            color: #858c98;
            font-size: 12px;
            font-weight: 600;
            margin-bottom: 6px;
        }

        .feature-tile-value {
            color: #202b42;
            font-family: "Manrope", sans-serif;
            font-size: 27px;
            font-weight: 800;
            overflow-wrap: anywhere;
        }

        .feature-tile-note {
            color: #a0a5ae;
            font-size: 10px;
            margin-top: 5px;
        }

        /* CHARTS */

        .feature-chart-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 17px;
            margin-bottom: 22px;
        }

        .feature-chart-card {
            background: #fff;
            border: 1px solid #eee9e5;
            border-radius: 18px;
            padding: 22px;
            min-width: 0;
        }

        .feature-chart-card h3 {
            color: #202b42;
            font-family: "Manrope", sans-serif;
            font-size: 15px;
            font-weight: 800;
            margin-bottom: 5px;
        }

        .feature-chart-description {
            color: #9a9faa;
            font-size: 11px;
            margin-bottom: 22px;
        }

        .feature-bar-row {
            margin-bottom: 20px;
        }

        .feature-bar-info {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 12px;
            font-weight: 700;
            margin-bottom: 9px;
            color: #535d6e;
        }

        .feature-bar-track {
            width: 100%;
            height: 11px;
            background: #f0efed;
            border-radius: 20px;
            overflow: hidden;
        }

        .feature-bar-fill {
            height: 100%;
            border-radius: 20px;
            transition: width 0.7s ease;
        }

        .feature-bar-fill.bus {
            background: linear-gradient(90deg, #d9534f, #f18a75);
        }

        .feature-bar-fill.train {
            background: linear-gradient(90deg, #344e75, #6d91c0);
        }

        /* DONUT */

        .feature-donut-layout {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 23px;
            flex-wrap: wrap;
            padding: 8px 0;
        }

        .feature-donut {
            width: 145px;
            height: 145px;
            border-radius: 50%;
            display: grid;
            place-items: center;
            position: relative;
            flex-shrink: 0;
        }

        .feature-donut::before {
            content: "";
            position: absolute;
            width: 91px;
            height: 91px;
            border-radius: 50%;
            background: #fff;
        }

        .feature-donut-center {
            position: relative;
            z-index: 1;
            text-align: center;
        }

        .feature-donut-center strong {
            display: block;
            color: #202b42;
            font-size: 25px;
            font-weight: 800;
        }

        .feature-donut-center span {
            color: #999faa;
            font-size: 10px;
        }

        .feature-legend {
            display: flex;
            flex-direction: column;
            gap: 14px;
        }

        .feature-legend-item {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 11px;
            color: #687181;
            font-weight: 600;
        }

        .feature-legend-dot {
            width: 9px;
            height: 9px;
            border-radius: 50%;
            flex-shrink: 0;
        }

        .feature-legend-item strong {
            color: #202b42;
            margin-left: auto;
            padding-left: 10px;
        }

        /* AMOUNT CARD */

        .feature-amount-card {
            background: linear-gradient(120deg, #202b42, #394e70);
            border-radius: 19px;
            padding: 24px;
            color: white;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 15px;
            overflow: hidden;
            position: relative;
        }

        .feature-amount-card::after {
            content: "";
            width: 150px;
            height: 150px;
            border: 1px solid rgba(255,255,255,0.12);
            border-radius: 50%;
            position: absolute;
            right: -35px;
            top: -75px;
            pointer-events: none;
        }

        .feature-amount-label {
            color: #c9d2df;
            font-size: 12px;
            margin-bottom: 8px;
        }

        .feature-amount-value {
            color: #fff;
            font-family: "Manrope", sans-serif;
            font-size: 29px;
            font-weight: 800;
        }

        .feature-amount-icon {
            width: 53px;
            height: 53px;
            border-radius: 16px;
            background: rgba(255,255,255,0.13);
            display: grid;
            place-items: center;
            font-size: 23px;
            color: #ffe0d3;
        }

        /* ROUTE CARDS */

        .route-feature-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
        }

        .route-feature-card {
            border: 1px solid #eee9e5;
            background: #fff;
            border-radius: 18px;
            padding: 20px;
            transition: 0.25s;
        }

        .route-feature-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 25px rgba(32,43,66,0.07);
            border-color: #f0c6bc;
        }

        .route-feature-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 19px;
            gap: 10px;
        }

        .route-type {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            padding: 7px 10px;
            background: #fff0e8;
            color: #d9534f;
            border-radius: 20px;
            font-size: 10px;
            font-weight: 800;
            text-transform: capitalize;
        }

        .route-type.train {
            background: #eaf1fb;
            color: #344e75;
        }

        .route-number {
            color: #858c98;
            font-size: 11px;
            font-weight: 700;
        }

        .popular-count {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            background: #fff4df;
            color: #b4771d;
            padding: 7px 10px;
            border-radius: 20px;
            font-size: 11px;
            font-weight: 800;
        }

        .route-feature-path {
            display: grid;
            grid-template-columns: 1fr 38px 1fr;
            align-items: center;
            gap: 8px;
            margin-bottom: 18px;
        }

        .route-location:last-child {
            text-align: right;
        }

        .route-location small {
            display: block;
            color: #9a9faa;
            font-size: 10px;
            margin-bottom: 5px;
        }

        .route-location strong {
            display: block;
            color: #202b42;
            font-size: 14px;
            overflow-wrap: anywhere;
        }

        .route-path-line {
            height: 1px;
            background: #e7dcd6;
            position: relative;
        }

        .route-path-line i {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 26px;
            height: 26px;
            border-radius: 50%;
            display: grid;
            place-items: center;
            background: #fff0e8;
            color: #d9534f;
            font-size: 11px;
        }

        .route-feature-meta {
            display: flex;
            justify-content: space-between;
            gap: 10px;
            border-top: 1px solid #f0eeeb;
            padding-top: 13px;
            margin-bottom: 15px;
            color: #8c929d;
            font-size: 10px;
            flex-wrap: wrap;
        }

        .route-feature-actions {
            display: flex;
            gap: 8px;
        }

        .route-action-btn {
            flex: 1;
            border: none;
            border-radius: 9px;
            padding: 11px 8px;
            font-size: 11px;
            font-weight: 800;
            cursor: pointer;
            transition: 0.2s;
        }

        .route-action-btn.primary {
            background: #d9534f;
            color: white;
        }

        .route-action-btn.primary:hover {
            background: #bd403d;
        }

        /* EMPTY STATE */

        .feature-empty {
            text-align: center;
            padding: 55px 20px;
            background: #fffaf6;
            border: 1px dashed #eadbd2;
            border-radius: 18px;
        }

        .feature-empty-icon {
            width: 65px;
            height: 65px;
            border-radius: 20px;
            background: #fff0e8;
            color: #d9534f;
            display: grid;
            place-items: center;
            font-size: 25px;
            margin: 0 auto 16px;
        }

        .feature-empty h3 {
            color: #202b42;
            font-size: 17px;
            margin-bottom: 7px;
        }

        .feature-empty p {
            color: #9298a3;
            font-size: 12px;
        }

        .feature-clear-btn {
            display: block;
            margin: 22px 0 0 auto;
            padding: 11px 17px;
            border: 1px solid #f0d5ce;
            background: #fff;
            color: #d9534f;
            border-radius: 10px;
            font-size: 11px;
            font-weight: 800;
            cursor: pointer;
        }

        .feature-clear-btn:hover {
            background: #fff0e8;
        }

        @media(max-width: 900px) {

            .feature-grid {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .feature-chart-grid {
                grid-template-columns: 1fr;
            }

        }

        @media(max-width: 600px) {

            .feature-panel {
                padding: 18px !important;
            }

            .feature-heading {
                align-items: flex-start;
            }

            .feature-heading h2 {
                font-size: 19px;
            }

            .feature-badge {
                font-size: 9px;
                padding: 7px 9px;
            }

            .feature-grid {
                gap: 10px;
            }

            .feature-tile {
                min-height: 125px;
                padding: 14px;
            }

            .feature-tile-value {
                font-size: 23px;
            }

            .route-feature-list {
                grid-template-columns: 1fr;
            }

            .feature-amount-value {
                font-size: 23px;
            }

        }

    `;

    document.head.appendChild(featureStyle);


    /* ==========================================
       STORAGE FUNCTIONS
    ========================================== */

    function read(key) {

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

    function write(key, data) {

        try {

            localStorage.setItem(
                key,
                JSON.stringify(data)
            );

        } catch (error) {

            console.error("Storage write error:", error);

        }

    }


    /* ==========================================
       HTML ESCAPE
    ========================================== */

    function esc(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            c => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[c]
        );

    }


    /* ==========================================
       UNIQUE ROUTE KEY
    ========================================== */

    function routeKey(route) {

        return JSON.stringify([
            String(route.travelType || "").trim().toLowerCase(),
            String(route.from || "").trim().toLowerCase(),
            String(route.to || "").trim().toLowerCase()
        ]);

    }


    /* ==========================================
       SIDEBAR SECTION SWITCH
    ========================================== */

    function show(name) {

        current = name;

        content.classList.toggle(
            "hidden",
            name !== "bookings"
        );

        panel.classList.toggle(
            "hidden",
            name === "bookings"
        );

        panel.innerHTML = "";

        buttons.forEach(button => {

            const active =
                button.dataset.section === name;

            button.classList.toggle("active", active);
            button.classList.toggle("selected", active);

        });

        if (name === "statistics") {
            showStats();
        }

        if (name === "popular") {
            showPopularRoutes();
        }

        if (name === "recent") {
            showRecentSearches();
        }

    }


    /* ==========================================
       TRAVEL STATISTICS
    ========================================== */

    function showStats() {

        const bookings = read("trip:bookings");

        const confirmed = bookings.filter(
            b => b.bookingStatus === "CONFIRMED"
        );

        const pending = bookings.filter(
            b => b.bookingStatus === "PENDING"
        );

        const cancelled = bookings.filter(
            b => b.bookingStatus === "CANCELLED"
        );

        function type(b) {

            return String(
                b.service?.type ||
                b.search?.travelType ||
                b.travelType ||
                ""
            ).toLowerCase();

        }

        const busCount = bookings.filter(
            b => type(b) === "bus"
        ).length;

        const trainCount = bookings.filter(
            b => type(b) === "train"
        ).length;

        const totalAmount = confirmed.reduce(
            (sum, b) => sum + (Number(b.total) || 0),
            0
        );

        const stats = [

            {
                label: "Total Bookings",
                value: bookings.length,
                icon: "fa-ticket",
                color: "#d9534f",
                soft: "#fff0e8",
                note: "All your trips"
            },

            {
                label: "Bus Bookings",
                value: busCount,
                icon: "fa-bus",
                color: "#e17b54",
                soft: "#fff0e8",
                note: "Bus journeys"
            },

            {
                label: "Train Bookings",
                value: trainCount,
                icon: "fa-train",
                color: "#5579a8",
                soft: "#eaf1fb",
                note: "Train journeys"
            },

            {
                label: "Confirmed",
                value: confirmed.length,
                icon: "fa-circle-check",
                color: "#239b70",
                soft: "#e5f7ed",
                note: "Successfully booked"
            },

            {
                label: "Pending",
                value: pending.length,
                icon: "fa-hourglass-half",
                color: "#d58c25",
                soft: "#fff4df",
                note: "Awaiting confirmation"
            },

            {
                label: "Cancelled",
                value: cancelled.length,
                icon: "fa-ban",
                color: "#8a6ab2",
                soft: "#f2ebfb",
                note: "Cancelled journeys"
            }

        ];

        const total = bookings.length || 1;

        const busPercent = (busCount / total) * 100;

        const trainPercent = (trainCount / total) * 100;

        const confirmedPercent =
            (confirmed.length / total) * 100;

        const pendingPercent =
            (pending.length / total) * 100;

        const cancelledPercent =
            (cancelled.length / total) * 100;

        const donut = bookings.length
            ? `conic-gradient(
                #239b70 0% ${confirmedPercent}%,
                #e6a43b ${confirmedPercent}%
                ${confirmedPercent + pendingPercent}%,
                #d9534f ${confirmedPercent + pendingPercent}%
                ${confirmedPercent + pendingPercent + cancelledPercent}%,
                #eee9e5
            )`
            : "#eee9e5";

        panel.innerHTML = `

            <div class="feature-heading">

                <div>

                    <h2>
                        <i class="fa-solid fa-chart-column"></i>
                        Travel Statistics
                    </h2>

                    <p class="feature-subtitle">
                        Understand your travel activity at a glance.
                    </p>

                </div>

                <span class="feature-badge">
                    OVERVIEW
                </span>

            </div>

            <div class="feature-grid">

                ${stats.map(item => `

                    <div class="feature-tile"
                        style="
                            --tile-color:${item.color};
                            --tile-soft:${item.soft};
                        ">

                        <div class="feature-tile-icon">
                            <i class="fa-solid ${item.icon}"></i>
                        </div>

                        <p class="feature-tile-label">
                            ${item.label}
                        </p>

                        <strong class="feature-tile-value">
                            ${item.value}
                        </strong>

                        <p class="feature-tile-note">
                            ${item.note}
                        </p>

                    </div>

                `).join("")}

            </div>

            <div class="feature-chart-grid">

                <div class="feature-chart-card">

                    <h3>
                        <i class="fa-solid fa-chart-bar"></i>
                        Travel Type
                    </h3>

                    <p class="feature-chart-description">
                        Bus and train booking comparison.
                    </p>

                    <div class="feature-bar-row">

                        <div class="feature-bar-info">

                            <span>
                                <i class="fa-solid fa-bus"></i>
                                Bus
                            </span>

                            <span>${busCount}</span>

                        </div>

                        <div class="feature-bar-track">

                            <div class="feature-bar-fill bus"
                                style="width:${busPercent}%">
                            </div>

                        </div>

                    </div>

                    <div class="feature-bar-row">

                        <div class="feature-bar-info">

                            <span>
                                <i class="fa-solid fa-train"></i>
                                Train
                            </span>

                            <span>${trainCount}</span>

                        </div>

                        <div class="feature-bar-track">

                            <div class="feature-bar-fill train"
                                style="width:${trainPercent}%">
                            </div>

                        </div>

                    </div>

                </div>

                <div class="feature-chart-card">

                    <h3>
                        <i class="fa-solid fa-chart-pie"></i>
                        Booking Status
                    </h3>

                    <p class="feature-chart-description">
                        Your booking status distribution.
                    </p>

                    <div class="feature-donut-layout">

                        <div class="feature-donut"
                            style="background:${donut}">

                            <div class="feature-donut-center">

                                <strong>${bookings.length}</strong>

                                <span>Bookings</span>

                            </div>

                        </div>

                        <div class="feature-legend">

                            <div class="feature-legend-item">

                                <span class="feature-legend-dot"
                                    style="background:#239b70">
                                </span>

                                Confirmed

                                <strong>${confirmed.length}</strong>

                            </div>

                            <div class="feature-legend-item">

                                <span class="feature-legend-dot"
                                    style="background:#e6a43b">
                                </span>

                                Pending

                                <strong>${pending.length}</strong>

                            </div>

                            <div class="feature-legend-item">

                                <span class="feature-legend-dot"
                                    style="background:#d9534f">
                                </span>

                                Cancelled

                                <strong>${cancelled.length}</strong>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div class="feature-amount-card">

                <div>

                    <p class="feature-amount-label">
                        Total Confirmed Booking Amount
                    </p>

                    <h2 class="feature-amount-value">
                        ₹${totalAmount.toLocaleString("en-IN")}
                    </h2>

                </div>

                <div class="feature-amount-icon">
                    <i class="fa-solid fa-wallet"></i>
                </div>

            </div>

        `;

    }


    /* ==========================================
       ROUTE CARD TEMPLATE
    ========================================== */

    function routeCard(route, index, popular = false) {

        const travelType = String(
            route.travelType || "bus"
        ).toLowerCase();

        const icon = travelType === "train"
            ? "fa-train"
            : "fa-bus";

        const count = Number(route.count) || 1;

        return `

            <article class="route-feature-card">

                <div class="route-feature-top">

                    <span class="route-type ${travelType === "train" ? "train" : ""}">

                        <i class="fa-solid ${icon}"></i>

                        ${esc(travelType)}

                    </span>

                    ${popular ? `

                        <span class="popular-count">

                            <i class="fa-solid fa-fire"></i>

                            ${count} Search${count === 1 ? "" : "es"}

                        </span>

                    ` : `

                        <span class="route-number">

                            ROUTE ${String(index + 1).padStart(2, "0")}

                        </span>

                    `}

                </div>

                <div class="route-feature-path">

                    <div class="route-location">

                        <small>FROM</small>

                        <strong>${esc(route.from || "Unknown")}</strong>

                    </div>

                    <div class="route-path-line">

                        <i class="fa-solid fa-arrow-right"></i>

                    </div>

                    <div class="route-location">

                        <small>TO</small>

                        <strong>${esc(route.to || "Unknown")}</strong>

                    </div>

                </div>

                <div class="route-feature-meta">

                    ${popular ? `

                        <span>
                            <i class="fa-solid fa-chart-line"></i>
                            Rank #${index + 1}
                        </span>

                        <span>
                            <i class="fa-solid fa-fire"></i>
                            Popular Route
                        </span>

                    ` : `

                        <span>
                            <i class="fa-regular fa-calendar"></i>
                            ${esc(route.date || "Date not available")}
                        </span>

                        <span>
                            <i class="fa-solid fa-users"></i>
                            ${esc(route.passengers || 1)} Passenger(s)
                        </span>

                    `}

                </div>

                <div class="route-feature-actions">

                    <button
                        type="button"
                        class="route-action-btn primary"
                        data-action="search"
                        data-index="${index}">

                        <i class="fa-solid fa-magnifying-glass"></i>

                        Search Again

                    </button>

                </div>

            </article>

        `;

    }


    /* ==========================================
       POPULAR ROUTES
       Highest Search Count First
    ========================================== */

    function getPopularRoutes() {

        return read(POPULAR)
            .filter(route =>
                route &&
                route.from &&
                route.to &&
                ["bus", "train"].includes(route.travelType)
            )
            .sort((a, b) =>
                (Number(b.count) || 0) -
                (Number(a.count) || 0)
            );

    }


    function showPopularRoutes() {

        const routes = getPopularRoutes();

        panel.innerHTML = `

            <div class="feature-heading">

                <div>

                    <h2>
                        <i class="fa-solid fa-fire"></i>
                        Popular Routes
                    </h2>

                    <p class="feature-subtitle">
                        Your most frequently searched bus and train routes.
                    </p>

                </div>

                <span class="feature-badge">
                    ${routes.length} ROUTES
                </span>

            </div>

            ${routes.length ? `

                <div class="route-feature-list">

                    ${routes.map((route, index) =>
                        routeCard(route, index, true)
                    ).join("")}

                </div>

            ` : `

                <div class="feature-empty">

                    <div class="feature-empty-icon">
                        <i class="fa-solid fa-fire"></i>
                    </div>

                    <h3>No Popular Routes Yet</h3>

                    <p>
                        Search for bus and train journeys.
                        Your most searched routes will appear here.
                    </p>

                </div>

            `}

        `;

    }


    /* ==========================================
       RECENT SEARCHES
    ========================================== */

    function showRecentSearches() {

        const routes = read(RECENT);

        panel.innerHTML = `

            <div class="feature-heading">

                <div>

                    <h2>
                        <i class="fa-solid fa-clock-rotate-left"></i>
                        Recent Searches
                    </h2>

                    <p class="feature-subtitle">
                        Continue exploring your recently searched trips.
                    </p>

                </div>

                <span class="feature-badge">
                    ${routes.length} ROUTES
                </span>

            </div>

            ${routes.length ? `

                <div class="route-feature-list">

                    ${routes.map((route, index) =>
                        routeCard(route, index, false)
                    ).join("")}

                </div>

                <button
                    type="button"
                    class="feature-clear-btn"
                    data-action="clear">

                    <i class="fa-solid fa-trash"></i>

                    Clear Search History

                </button>

            ` : `

                <div class="feature-empty">

                    <div class="feature-empty-icon">
                        <i class="fa-solid fa-clock-rotate-left"></i>
                    </div>

                    <h3>No Recent Searches</h3>

                    <p>
                        Your searched bus and train routes
                        will appear here.
                    </p>

                </div>

            `}

        `;

    }


    /* ==========================================
       SIDEBAR BUTTON CLICK
    ========================================== */

    buttons.forEach(button => {

        button.addEventListener("click", function (event) {

            const section = button.dataset.section;

            if (
                [
                    "bookings",
                    "statistics",
                    "popular",
                    "recent"
                ].includes(section)
            ) {

                event.preventDefault();

                show(section);

            }

        });

    });


    /* ==========================================
       FEATURE PANEL ACTIONS
    ========================================== */

    panel.addEventListener("click", function (event) {

        const button = event.target.closest(
            "[data-action]"
        );

        if (!button) return;

        const action = button.dataset.action;

        const index = Number(button.dataset.index);


        /* CLEAR RECENT SEARCHES */

        if (action === "clear") {

            if (confirm("Clear all recent searches?")) {

                write(RECENT, []);

                show("recent");

            }

            return;

        }


        /* SEARCH AGAIN */

        if (action === "search") {

            const routes = current === "popular"
                ? getPopularRoutes()
                : read(RECENT);

            const route = routes[index];

            if (!route) return;

            try {

                sessionStorage.setItem(
                    "triporaRepeatSearch",
                    JSON.stringify(route)
                );

                window.location.href = "../index.html#search";

            } catch (error) {

                console.error("Search again error:", error);

                alert("Unable to load route details.");

            }

        }

    });


    /* ==========================================
       DEFAULT SECTION
    ========================================== */

    show("bookings");

})();