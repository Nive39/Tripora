/* =====================================
   TRIPORA - HOME INTERACTIVE FEATURES
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".travel-hero");
    const from = document.getElementById("from");
    const to = document.getElementById("to");

    if (!hero || !from || !to) return;

    /* ==============================
       INTERACTIVE PANEL
    ============================== */

    const panel = document.createElement("div");

    panel.id = "triporaLivePanel";

    panel.innerHTML = `
        <div class="live-top">
            <span class="live-status">
                <i class="live-dot"></i>
                TRAVEL READY
            </span>

            <span id="triporaClock"></span>
        </div>

        <div class="quick-title">
            ⚡ Quick Route Search
        </div>

        <div class="quick-routes">

            <button type="button"
                data-from="Chennai"
                data-to="Bengaluru">
                Chennai → Bengaluru
            </button>

            <button type="button"
                data-from="Coimbatore"
                data-to="Chennai">
                Coimbatore → Chennai
            </button>

            <button type="button"
                data-from="Chennai"
                data-to="Trichy">
                Chennai → Trichy
            </button>

            <button type="button"
                data-from="Madurai"
                data-to="Chennai">
                Madurai → Chennai
            </button>

        </div>

        <div class="travel-tip" aria-live="polite"></div>
    `;

    hero.appendChild(panel);

    /* ==============================
       LIVE CLOCK
    ============================== */

    const clock = document.getElementById("triporaClock");

    function updateClock() {

        clock.textContent = new Date().toLocaleTimeString(
            "en-IN",
            {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            }
        );

    }

    updateClock();

    setInterval(updateClock, 1000);

    /* ==============================
       QUICK ROUTE SELECTION
    ============================== */

    panel.querySelectorAll(".quick-routes button")
        .forEach(button => {

            button.addEventListener("click", () => {

                from.value = button.dataset.from;
                to.value = button.dataset.to;

                from.dispatchEvent(
                    new Event("input", { bubbles: true })
                );

                to.dispatchEvent(
                    new Event("input", { bubbles: true })
                );

                from.dispatchEvent(
                    new Event("change", { bubbles: true })
                );

                to.dispatchEvent(
                    new Event("change", { bubbles: true })
                );

                panel.querySelectorAll(".quick-routes button")
                    .forEach(item => {
                        item.classList.remove("selected");
                    });

                button.classList.add("selected");

                document.querySelectorAll(".station-suggestions")
                    .forEach(item => {
                        item.innerHTML = "";
                    });

                from.setAttribute("aria-expanded", "false");
                to.setAttribute("aria-expanded", "false");

                panel.querySelector(".travel-tip").textContent =
                    "✓ Route selected. Choose your travel date.";

            });

        });

    /* ==============================
       ROTATING TRAVEL TIPS
    ============================== */

    const tips = [
        "✦ Plan your next journey with Tripora",
        "✦ Select a route for quick booking",
        "✦ Compare bus and train services",
        "✦ Choose your preferred travel date"
    ];

    let tipIndex = 0;

    const tip = panel.querySelector(".travel-tip");

    tip.textContent = tips[0];

    setInterval(() => {

        tipIndex = (tipIndex + 1) % tips.length;

        tip.textContent = tips[tipIndex];

        tip.animate(
            [
                { opacity: 0, transform: "translateY(5px)" },
                { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 450 }
        );

    }, 5000);

    /* ==============================
       BUS / TRAIN ACTIVE TAB
    ============================== */

    document.querySelectorAll(
        'input[name="travelType"]'
    ).forEach(radio => {

        radio.addEventListener("change", () => {

            document.querySelectorAll(".booking-tab")
                .forEach(tab => {
                    tab.classList.remove("active");
                });

            radio.closest(".booking-tab")
                ?.classList.add("active");

        });

    });

    /* ==============================
       BUS / TRAIN FIELD VISIBILITY
    ============================== */

    function updateTravelFields() {

        const selected = document.querySelector(
            'input[name="travelType"]:checked'
        );

        if (!selected) return;

        const classGroup = document.getElementById("classGroup");
        const busGroup = document.getElementById("busTypeGroup");

        const isTrain = selected.value === "train";

        if (classGroup) {
            classGroup.classList.toggle("hidden", !isTrain);
            classGroup.style.display = isTrain ? "" : "none";
        }

        if (busGroup) {
            busGroup.classList.toggle("hidden", isTrain);
            busGroup.style.display = isTrain ? "none" : "";
        }

    }

    document.querySelectorAll(
        'input[name="travelType"]'
    ).forEach(radio => {

        radio.addEventListener("change", updateTravelFields);

    });

    updateTravelFields();

});