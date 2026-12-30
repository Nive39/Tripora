
// ==========================================
// TRIPORA - BUS & TRAIN SEARCH RESULTS
// FULL UPDATED WORKING VERSION
// JSON + SORTING + AVAILABILITY FILTER
// SMART MATCH + JOURNEY TIMELINE
// ==========================================

"use strict";

const $ = id => document.getElementById(id);

// ==========================================
// HTML ELEMENTS
// ==========================================

const routeTitle = $("routeTitle");
const searchSummary = $("searchSummary");
const resultCount = $("resultCount");
const serviceList = $("serviceList");
const noResults = $("noResults");
const sortBy = $("sortBy");
const availabilityFilter = $("availabilityFilter");
const travelTypeLabel = $("travelTypeLabel");
const newSearchButton = $("newSearchButton");
const searchAgainButton = $("searchAgainButton");
const servicesHeading = $("servicesHeading");

// SMART JOURNEY MATCH

const cheapestPrice = $("cheapestPrice");
const cheapestService = $("cheapestService");
const cheapestButton = $("cheapestButton");

const fastestPrice = $("fastestDuration");
const fastestService = $("fastestService");
const fastestButton = $("fastestButton");

const bestValuePrice = $("bestValuePrice");
const bestValueService = $("bestValueService");
const bestValueButton = $("bestValueButton");

// JOURNEY TIMELINE

const timelinePlaceholder = $("timelinePlaceholder");
const timelineContent = $("timelineContent");
const timelineServiceName = $("timelineServiceName");
const timelineServiceType = $("timelineServiceType");
const timelineDeparture = $("timelineDeparture");
const timelineArrival = $("timelineArrival");
const timelineFrom = $("timelineFrom");
const timelineTo = $("timelineTo");
const timelineDuration = $("timelineDuration");
const timelineSeats = $("timelineSeats");
const timelinePrice = $("timelinePrice");

// ==========================================
// CITY NORMALIZATION
// ==========================================

const cityAliases = {
    bangalore: "bengaluru",
    bengaluru: "bengaluru",
    trichirappalli: "trichy",
    tiruchirappalli: "trichy",
    trichy: "trichy",
    trivandrum: "thiruvananthapuram",
    thiruvananthapuram: "thiruvananthapuram",
    vizag: "visakhapatnam",
    visakhapatnam: "visakhapatnam",
    cochin: "kochi",
    kochi: "kochi",
    tanjore: "thanjavur",
    thanjavur: "thanjavur",
    madras: "chennai",
    bombay: "mumbai",
    calcutta: "kolkata"
};

function normalizeText(value) {
    return String(value || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}

function normalizeCity(value) {
    const text = normalizeText(value);
    return cityAliases[text] || text;
}

function displayCity(value) {
    return String(value || "")
        .trim()
        .split(/\s+/)
        .map(word =>
            word.charAt(0).toUpperCase() +
            word.slice(1).toLowerCase()
        )
        .join(" ");
}

// ==========================================
// STATION MATCHING
// ==========================================

function stationMatches(station, value) {
    if (!station || !value) return false;

    const search = normalizeCity(value);

    const values = typeof station === "string"
        ? [station]
        : [station.code, station.name, station.city];

    return values.filter(Boolean).some(item => {
        const text = normalizeCity(item);

        return text === search ||
            (search.length >= 4 && text.includes(search)) ||
            (text.length >= 4 && search.includes(text));
    });
}

// ==========================================
// SEARCH DATA
// ==========================================

let searchData = null;

try {
    searchData = JSON.parse(
        sessionStorage.getItem("tripSearch")
    );
} catch (error) {
    console.error("Search data error:", error);
}

let allServices = [];
let routeServices = [];
let visibleServices = [];

// ==========================================
// TRAIN CLASS
// ==========================================

function normalizeTrainClass(value) {
    const cls = String(value || "").trim().toUpperCase();

    const aliases = {
        "SLEEPER": "SL",
        "SLEEPER CLASS": "SL",
        "SLEEPER (SL)": "SL",
        "SECOND SITTING": "2S",
        "SECOND SITTING (2S)": "2S",
        "AC 3 TIER": "3A",
        "AC 3-TIER": "3A",
        "3 TIER AC": "3A",
        "AC 2 TIER": "2A",
        "AC 2-TIER": "2A",
        "2 TIER AC": "2A",
        "FIRST AC": "1A",
        "AC FIRST CLASS": "1A"
    };

    return aliases[cls] || cls;
}

function getSelectedTrainClass() {
    return normalizeTrainClass(
        searchData?.travelClass ||
        searchData?.selectedClass ||
        searchData?.trainClass ||
        searchData?.class ||
        ""
    );
}

// ==========================================
// FORMAT PRICE
// ==========================================

function formatPrice(price) {
    return "₹" + Number(price || 0).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

// ==========================================
// FORMAT DURATION
// ==========================================

function formatDuration(minutes) {
    minutes = Math.max(0, Number(minutes) || 0);

    return Math.floor(minutes / 60) +
        "h " + (minutes % 60) + "m";
}

// ==========================================
// CALCULATE DURATION
// ==========================================

function calculateDuration(departure, arrival) {
    if (!departure || !arrival) return 0;

    const [dh, dm] = departure.split(":").map(Number);
    const [ah, am] = arrival.split(":").map(Number);

    const start = dh * 60 + dm;
    let end = ah * 60 + am;

    if (end < start) end += 1440;

    return end - start;
}

// ==========================================
// JOURNEY DAY
// ==========================================

function getJourneyDay(dateString) {
    const day = new Date(dateString + "T00:00:00").getDay();
    return day === 0 ? 7 : day;
}

function isServiceRunning(service, dateString) {
    if (!Array.isArray(service.runningDays)) return true;

    return service.runningDays.includes(
        getJourneyDay(dateString)
    );
}

// ==========================================
// SERVICE AVAILABILITY
// ==========================================

function getServiceAvailability(service) {
    if (String(service.type).toLowerCase() === "train") {
        const cls = getSelectedTrainClass();

        return Number(
            service.classes?.[cls]?.available ??
            service.available ??
            service.seats ??
            0
        );
    }

    return Number(
        service.available ??
        service.availableSeats ??
        service.seats ??
        0
    );
}

// ==========================================
// SERVICE PRICE
// ==========================================

function getServicePrice(service) {
    if (String(service.type).toLowerCase() === "train") {
        const cls = getSelectedTrainClass();
        const fare = service.classes?.[cls]?.fare;

        if (fare !== undefined && fare !== null) {
            return Number(fare) / 100;
        }
    }

    return Number(service.price || 0);
}

// ==========================================
// NORMALIZE SERVICE
// ==========================================

function normalizeService(service) {
    const departure = service.depart || service.departure || "";
    const arrival = service.arrive || service.arrival || "";

    const fromName = typeof service.from === "object"
        ? service.from?.name || service.from?.city || service.from?.code
        : service.from;

    const toName = typeof service.to === "object"
        ? service.to?.name || service.to?.city || service.to?.code
        : service.to;

    return {
        ...service,

        type: String(service.type || "").toLowerCase(),

        departure,
        arrival,

        depart: departure,
        arrive: arrival,

        duration: calculateDuration(departure, arrival),

        fromCity: fromName || "",
        toCity: toName || "",

        seats: getServiceAvailability(service),
        price: getServicePrice(service),

        stops: Array.isArray(service.stops)
            ? service.stops
            : []
    };
}

// ==========================================
// DEMO ROUTE STOPS
// ==========================================

const demoRouteStops = {
    "hyderabad|salem": [
        "Kurnool", "Anantapur", "Bengaluru", "Hosur", "Dharmapuri"
    ],
    "chennai|bengaluru": [
        "Vellore", "Krishnagiri", "Hosur"
    ],
    "chennai|salem": [
        "Vellore", "Krishnagiri", "Dharmapuri"
    ],
    "chennai|coimbatore": [
        "Villupuram", "Trichy", "Karur", "Erode"
    ],
    "salem|coimbatore": [
        "Bhavani", "Perundurai", "Avinashi"
    ],
    "chennai|madurai": [
        "Villupuram", "Trichy", "Dindigul"
    ],
    "chennai|trichy": [
        "Chengalpattu", "Villupuram", "Perambalur"
    ],
    "coimbatore|madurai": [
        "Pollachi", "Udumalpet", "Palani", "Dindigul"
    ],
    "coimbatore|trichy": [
        "Tiruppur", "Erode", "Karur"
    ],
    "bengaluru|coimbatore": [
        "Hosur", "Dharmapuri", "Salem", "Erode"
    ]
};

function getDemoStops(from, to) {
    const start = normalizeCity(from);
    const end = normalizeCity(to);

    const direct = demoRouteStops[start + "|" + end];

    if (direct) return [...direct];

    const reverse = demoRouteStops[end + "|" + start];

    if (reverse) return [...reverse].reverse();

    return [];
}

// ==========================================
// DEMO SERVICE GENERATOR
// ==========================================

function getRouteHash(text) {
    let hash = 0;

    for (let i = 0; i < text.length; i++) {
        hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
    }

    return Math.abs(hash);
}

function timeToString(minutes) {
    const total = minutes % 1440;

    return String(Math.floor(total / 60)).padStart(2, "0") +
        ":" +
        String(total % 60).padStart(2, "0");
}

function generateDemoServices() {
    const from = String(searchData.from).trim();
    const to = String(searchData.to).trim();
    const type = searchData.travelType;

    const hash = getRouteHash(
        normalizeCity(from) + "|" +
        normalizeCity(to) + "|" + type
    );

    const distanceKm = 250 + (hash % 650);

    const busNames = [
        "GreenLine Travels",
        "Royal Express",
        "Metro Travels",
        "CityLink Travels",
        "Grandline Travels",
        "National Express"
    ];

    const trainNames = [
        "Intercity Express",
        "Superfast Express",
        "Coastal Express",
        "National Express",
        "Regional Express",
        "City Express"
    ];

    const departureTimes = [360, 480, 600, 840, 1020, 1260];
    const durationOffsets = [45, -35, 10, -20, 60, -10];

    const busTypes = [
        "AC Sleeper",
        "Non AC Sleeper",
        "AC Seater",
        "Non AC Seater",
        "AC Sleeper",
        "AC Seater"
    ];

    return Array.from({ length: 6 }, (_, i) => {
        const departure = departureTimes[i];

        const duration = Math.max(
            30,
            Math.round(
                distanceKm / (type === "bus" ? 55 : 70) * 60
            ) + 30 + durationOffsets[i]
        );

        const price = type === "bus"
            ? Math.round(distanceKm * 1.8 + 150 + i * 90)
            : Math.round(distanceKm * 0.9 + 100 + i * 65);

        const service = {
            id: (type === "bus" ? "DB" : "DT") + hash + "_" + i,
            type,

            name: type === "bus" ? busNames[i] : trainNames[i],

            number: type === "bus" ? "BUS" + (101 + i) : String(12001 + i),

            from: {
                code: from.toUpperCase(),
                name: displayCity(from),
                city: displayCity(from)
            },

            to: {
                code: to.toUpperCase(),
                name: displayCity(to),
                city: displayCity(to)
            },

            distanceKm,

            depart: timeToString(departure),
            arrive: timeToString(departure + duration),

            runningDays: [1, 2, 3, 4, 5, 6, 7],

            price,
            seats: type === "bus" ? 24 : 32,
            available: type === "bus" ? 24 : 32,

            demo: true,

            amenities: ["Charging Point", "Water"],

            stops: getDemoStops(from, to)
        };

        if (type === "bus") {
            service.busType = busTypes[i];

            service.amenities = [
                "Water Bottle",
                "Charging Point"
            ];

            if (busTypes[i].startsWith("AC ")) {
                service.amenities.push("AC");
            }
        } else {
            service.superfast = i % 2 === 0;
            service.class = "SL";

            service.classes = {
                "2S": {
                    fare: Math.round(price * 0.6) * 100,
                    available: 80
                },
                "SL": {
                    fare: price * 100,
                    available: 58
                },
                "3A": {
                    fare: Math.round(price * 2.2) * 100,
                    available: 12
                },
                "2A": {
                    fare: Math.round(price * 3.2) * 100,
                    available: 4
                },
                "1A": {
                    fare: Math.round(price * 4.5) * 100,
                    available: 2
                }
            };
        }

        return service;
    });
}

// ==========================================
// LOAD SERVICES JSON
// ==========================================

const resultsScriptURL = document.currentScript
    ? document.currentScript.src
    : "";

async function loadServices() {
    console.log("TRIPORA RESULTS JS LOADED");
    console.log("Search Data:", searchData);

    try {
        const jsonURL = new URL(
            "../data/services.json",
            resultsScriptURL || window.location.href
        );

        console.log("Loading JSON:", jsonURL.href);

        const response = await fetch(jsonURL.href, {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("JSON loading failed: " + response.status);
        }

        const data = await response.json();

        allServices = Array.isArray(data)
            ? data
            : Array.isArray(data.services)
                ? data.services
                : [];

        console.log("Services loaded:", allServices.length);

    } catch (error) {
        console.error("JSON ERROR:", error);
        allServices = [];
        console.warn("Using local demo services.");
    }

    initializeResults();
}

// ==========================================
// INITIALIZE RESULTS
// ==========================================

function initializeResults() {
    if (!searchData) {
        showNoResults("Please search for a journey first.");
        return;
    }

    searchData.travelType = String(
        searchData.travelType || ""
    ).toLowerCase();

    if (!["bus", "train"].includes(searchData.travelType)) {
        showNoResults("Please select Bus or Train.");
        return;
    }

    if (
        !searchData.from ||
        !searchData.to ||
        normalizeCity(searchData.from) === normalizeCity(searchData.to)
    ) {
        showNoResults("Please select two different stations.");
        return;
    }

    if (!searchData.date) {
        showNoResults("Please select your journey date.");
        return;
    }

    if (searchData.travelType === "train") {
        const cls = getSelectedTrainClass();

        if (!["2S", "SL", "3A", "2A", "1A"].includes(cls)) {
            showNoResults("Please select a valid train class.");
            return;
        }

        searchData.travelClass = cls;
        searchData.selectedClass = cls;
        searchData.trainClass = cls;
        searchData.class = cls;

        sessionStorage.setItem("tripSearch", JSON.stringify(searchData));
    }

    const type = searchData.travelType.toUpperCase();

    if (routeTitle) {
        routeTitle.textContent =
            displayCity(searchData.from) + " → " +
            displayCity(searchData.to);
    }

    if (travelTypeLabel) {
        travelTypeLabel.textContent = type + " JOURNEY";
    }

    const searchPage = "../index.html";

    if (newSearchButton) newSearchButton.href = searchPage;
    if (searchAgainButton) searchAgainButton.href = searchPage;

    let summary =
        type + " | " +
        searchData.date + " | " +
        (searchData.passengers || 1) +
        " Passenger(s)";

    if (searchData.travelType === "bus" && searchData.busType) {
        summary += " | " + searchData.busType;
    }

    if (searchData.travelType === "train") {
        summary += " | " + getSelectedTrainClass();
    }

    if (searchSummary) searchSummary.textContent = summary;

    if (servicesHeading) {
        servicesHeading.textContent =
            searchData.travelType === "bus"
                ? "Available Buses"
                : "Available Trains";
    }

    let matched = allServices.filter(service =>
        String(service.type || "").toLowerCase() === searchData.travelType &&
        stationMatches(service.from, searchData.from) &&
        stationMatches(service.to, searchData.to) &&
        isServiceRunning(service, searchData.date)
    );

    if (!matched.length) {
        matched = generateDemoServices();
    }

    routeServices = matched.map(normalizeService);

    console.log("Route services:", routeServices);

    updateSmartMatches();
    displayServices();
}

// ==========================================
// SMART JOURNEY MATCH
// ==========================================

function updateSmartMatches() {
    const passengers = Number(searchData.passengers || 1);

    const available = routeServices.filter(service =>
        service.seats >= passengers &&
        service.price > 0 &&
        service.duration > 0
    );

    if (!available.length) {
        resetSmartMatches();
        return;
    }

    const cheapest = [...available].sort((a, b) =>
        a.price - b.price || a.duration - b.duration
    )[0];

    const fastestPool = available.filter(service =>
        String(service.id) !== String(cheapest.id)
    );

    const fastest = [...fastestPool].sort((a, b) =>
        a.duration - b.duration || a.price - b.price
    )[0] || null;

    const valuePool = available.filter(service =>
        String(service.id) !== String(cheapest.id) &&
        String(service.id) !== String(fastest?.id)
    );

    const minPrice = Math.min(...available.map(s => s.price));
    const maxPrice = Math.max(...available.map(s => s.price));
    const minDuration = Math.min(...available.map(s => s.duration));
    const maxDuration = Math.max(...available.map(s => s.duration));
    const maxSeats = Math.max(...available.map(s => s.seats));

    function score(service) {
        const priceScore = maxPrice === minPrice
            ? 0
            : (service.price - minPrice) / (maxPrice - minPrice);

        const durationScore = maxDuration === minDuration
            ? 0
            : (service.duration - minDuration) / (maxDuration - minDuration);

        const seatScore = maxSeats
            ? 1 - service.seats / maxSeats
            : 1;

        return priceScore * 0.45 +
            durationScore * 0.35 +
            seatScore * 0.20;
    }

    const bestValue = [...valuePool].sort((a, b) =>
        score(a) - score(b)
    )[0] || null;

    function setMatch(priceEl, nameEl, button, service) {
        if (!service) {
            if (priceEl) priceEl.textContent = "--";
            if (nameEl) nameEl.textContent = "No additional match";

            if (button) {
                button.disabled = true;
                button.onclick = null;
            }

            return;
        }

        if (priceEl) {
            priceEl.textContent = formatPrice(service.price);
        }

        if (nameEl) nameEl.textContent = service.name;

        if (button) {
            button.disabled = false;
            button.onclick = () => selectSmartService(service);
        }
    }

    setMatch(cheapestPrice, cheapestService, cheapestButton, cheapest);
    setMatch(fastestPrice, fastestService, fastestButton, fastest);
    setMatch(bestValuePrice, bestValueService, bestValueButton, bestValue);
}

// ==========================================
// RESET SMART MATCHES
// ==========================================

function resetSmartMatches() {
    [cheapestPrice, fastestPrice, bestValuePrice].forEach(el => {
        if (el) el.textContent = "--";
    });

    [cheapestService, fastestService, bestValueService].forEach(el => {
        if (el) el.textContent = "No services available";
    });

    [cheapestButton, fastestButton, bestValueButton].forEach(el => {
        if (el) {
            el.onclick = null;
            el.disabled = true;
        }
    });
}

// ==========================================
// SMART SERVICE SELECTION
// ==========================================

function selectSmartService(service) {
    if (!service) return;

    if (sortBy) sortBy.value = "price";
    if (availabilityFilter) availabilityFilter.value = "all";

    displayServices();
    updateTimeline(service);

    const card = Array.from(
        document.querySelectorAll(".service-card")
    ).find(el => el.dataset.serviceId === String(service.id));

    if (card) {
        card.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        card.classList.add("smart-selected");

        setTimeout(() => {
            card.classList.remove("smart-selected");
        }, 1800);
    }
}

// ==========================================
// JOURNEY TIMELINE
// ==========================================

function updateTimeline(service) {
    if (!timelinePlaceholder || !timelineContent) return;

    timelinePlaceholder.classList.add("hidden");
    timelineContent.classList.remove("hidden");

    if (timelineServiceName) timelineServiceName.textContent = service.name;
    if (timelineServiceType) timelineServiceType.textContent = service.type.toUpperCase();
    if (timelineDeparture) timelineDeparture.textContent = service.departure;
    if (timelineArrival) timelineArrival.textContent = service.arrival;
    if (timelineFrom) timelineFrom.textContent = displayCity(service.fromCity);
    if (timelineTo) timelineTo.textContent = displayCity(service.toCity);
    if (timelineDuration) timelineDuration.textContent = formatDuration(service.duration);
    if (timelineSeats) timelineSeats.textContent = service.seats + " seats available";
    if (timelinePrice) timelinePrice.textContent = formatPrice(service.price);
}

// ==========================================
// SORT VALUE NORMALIZATION
// ==========================================

function normalizeSortValue(value) {
    const text = normalizeText(value).replace(/[\s_-]+/g, "");

    if (
        text === "price" ||
        text === "lowestprice" ||
        text === "lowprice" ||
        text === "cheapest"
    ) return "price";

    if (
        text === "departure" ||
        text === "departuretime" ||
        text === "earliest"
    ) return "departure";

    if (
        text === "duration" ||
        text === "shortestduration" ||
        text === "fastest"
    ) return "duration";

    return "price";
}

// ==========================================
// DISPLAY SERVICES
// ==========================================

function displayServices() {
    if (!serviceList || !searchData) return;

    const selectedSort = normalizeSortValue(
        sortBy?.value || "price"
    );

    const selectedAvailability = normalizeText(
        availabilityFilter?.value || "all"
    );

    const passengers = Number(searchData.passengers || 1);

    let filtered = [...routeServices];

    // AVAILABILITY FILTER

    if (
        selectedAvailability === "available" ||
        selectedAvailability === "availableonly"
    ) {
        filtered = filtered.filter(service =>
            service.seats >= passengers
        );

    } else if (
        selectedAvailability === "soldout" ||
        selectedAvailability === "soldoutonly"
    ) {
        filtered = filtered.filter(service =>
            service.seats < passengers
        );
    }

    // SORT SERVICES

    if (selectedSort === "price") {
        filtered.sort((a, b) =>
            Number(a.price) - Number(b.price) ||
            a.departure.localeCompare(b.departure)
        );

    } else if (selectedSort === "departure") {
        filtered.sort((a, b) =>
            a.departure.localeCompare(b.departure)
        );

    } else if (selectedSort === "duration") {
        filtered.sort((a, b) =>
            Number(a.duration) - Number(b.duration) ||
            Number(a.price) - Number(b.price)
        );
    }

    visibleServices = filtered;

    if (resultCount) {
        resultCount.textContent = filtered.length + " Services";
    }

    if (!filtered.length) {
        serviceList.innerHTML = "";

        if (noResults) {
            noResults.classList.remove("hidden");

            const message = noResults.querySelector("p");

            if (message) {
                message.textContent =
                    "No services available for this journey and filter.";
            }
        }

        return;
    }

    if (noResults) noResults.classList.add("hidden");

    // CREATE SERVICE CARDS

    serviceList.innerHTML = filtered.map(service => {
        const soldOut = service.seats < passengers;
        const serviceType = service.type.toUpperCase();

        const stopNames = (Array.isArray(service.stops)
            ? service.stops
            : []
        ).map(stop => {
            if (typeof stop === "string") return stop;

            return stop?.name || stop?.city || stop?.code || "";
        }).filter(Boolean);

        const stopsHTML = stopNames.length
            ? `
                <div class="service-stops">
                    <h4>Intermediate Stops</h4>
                    <div class="stop-list">
                        ${stopNames.map(stop => `
                            <span class="stop-item">${stop}</span>
                        `).join("")}
                    </div>
                </div>
            `
            : "";

        return `
            <article class="service-card"
                data-service-id="${service.id}">

                <div class="service-card-top">
                    <div>
                        <h3>${service.name}</h3>
                        <p>${serviceType} SERVICE</p>
                        <small>${service.number || service.id}</small>
                    </div>

                    <span class="available">
                        ${soldOut
                            ? "Sold Out"
                            : service.seats + " Seats Available"
                        }
                    </span>
                </div>

                <div class="service-timing">
                    <div>
                        <h2>${service.departure}</h2>
                        <p>${displayCity(service.fromCity)}</p>
                    </div>

                    <div class="journey-duration">
                        <p>${formatDuration(service.duration)}</p>
                        <hr>
                        <p>Journey Duration</p>
                    </div>

                    <div>
                        <h2>${service.arrival}</h2>
                        <p>${displayCity(service.toCity)}</p>
                    </div>
                </div>

                ${stopsHTML}

                <div class="service-card-bottom">
                    <div>
                        <h2>${formatPrice(service.price)}</h2>
                        <p>
                            ${service.type === "train"
                                ? "Selected class fare"
                                : "Starting fare"
                            }
                        </p>
                    </div>

                    <button
                        class="select-service-button"
                        data-service-id="${service.id}"
                        ${soldOut ? "disabled" : ""}>
                        ${soldOut ? "Sold Out" : "Select"}
                    </button>
                </div>

            </article>
        `;
    }).join("");

    // SELECT BUTTON EVENTS

    serviceList.querySelectorAll(".select-service-button").forEach(button => {
        button.addEventListener("click", () => {
            selectService(button.dataset.serviceId);
        });
    });

    // TIMELINE PREVIEW

    serviceList.querySelectorAll(".service-card").forEach(card => {
        card.addEventListener("click", event => {
            if (event.target.closest("button")) return;

            const selected = routeServices.find(service =>
                String(service.id) === card.dataset.serviceId
            );

            if (selected) updateTimeline(selected);
        });
    });
}

// ==========================================
// SELECT SERVICE
// ==========================================

function selectService(serviceId) {
    const selected = routeServices.find(service =>
        String(service.id) === String(serviceId)
    );

    if (!selected) {
        alert("This service is not available.");
        return;
    }

    const passengers = Number(searchData.passengers || 1);

    if (selected.seats < passengers) {
        alert("Not enough seats are available.");
        return;
    }

    const selectedClass = selected.type === "train"
        ? getSelectedTrainClass()
        : "";

    if (selected.type === "train") {
        const classData = selected.classes?.[selectedClass];

        if (
            !classData ||
            Number(classData.available) < passengers
        ) {
            alert("Selected train class is not available.");
            return;
        }
    }

    const selectedService = {
        ...selected,

        travelDate: searchData.date,
        passengers,

        travelClass: selectedClass,
        selectedClass,
        trainClass: selectedClass,
        class: selectedClass,

        busType: selected.busType ||
            searchData.busType || null,

        available: selected.seats,
        price: selected.price
    };

    sessionStorage.removeItem("bookingSelection");

    sessionStorage.setItem(
        "selectedService",
        JSON.stringify(selectedService)
    );

    window.location.href = "seats.html";
}

// ==========================================
// NO RESULTS
// ==========================================

function showNoResults(message) {
    routeServices = [];
    visibleServices = [];

    if (serviceList) serviceList.innerHTML = "";

    if (resultCount) resultCount.textContent = "0 Services";

    if (noResults) {
        noResults.classList.remove("hidden");

        const paragraph = noResults.querySelector("p");

        if (paragraph) paragraph.textContent = message;
    }

    resetSmartMatches();
}

// ==========================================
// FILTER EVENTS
// ==========================================

if (sortBy) {
    sortBy.addEventListener("change", () => {
        displayServices();
    });
}

if (availabilityFilter) {
    availabilityFilter.addEventListener("change", () => {
        displayServices();
    });
}

// ==========================================
// START
// ==========================================

loadServices();

// ==========================================
// END OF RESULTS.JS
// ==========================================
