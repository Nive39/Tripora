document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("searchForm");
    if (!form) return;

    const from = document.getElementById("from");
    const to = document.getElementById("to");
    const swap = document.getElementById("swapButton");

    const tabs = form.querySelectorAll(
        'input[name="travelType"]'
    );

    const hero = document.querySelector(".travel-hero");

    // ==========================================
    // QUICK ROUTES
    // ==========================================

    const quick = document.createElement("div");
    quick.className = "quick-picks";

    quick.innerHTML = `
        <span class="quick-label">⚡ Quick routes</span>

        <div class="quick-chips">
            <button type="button"
                data-from="Chennai"
                data-to="Bengaluru">
                Chennai → Bengaluru
            </button>

            <button type="button"
                data-from="Coimbatore"
                data-to="Chennai">
                CBE → Chennai
            </button>

            <button type="button"
                data-from="Chennai"
                data-to="Trichy">
                Chennai → Trichy
            </button>
        </div>
    `;

    const bookingTabs = form.querySelector(".booking-tabs");

    if (bookingTabs) {
        bookingTabs.after(quick);
    }

    quick.querySelectorAll("button").forEach(button => {

        button.addEventListener("click", () => {

            from.value = button.dataset.from;
            to.value = button.dataset.to;

            [from, to].forEach(input => {

                input.dispatchEvent(
                    new Event("input", { bubbles: true })
                );

                input.dispatchEvent(
                    new Event("change", { bubbles: true })
                );

            });

            document.querySelectorAll(".station-suggestions")
                .forEach(el => el.innerHTML = "");

            quick.querySelectorAll("button").forEach(el => {
                el.classList.toggle("chosen", el === button);
            });

        });

    });

    // ==========================================
    // SWAP ANIMATION
    // ==========================================

    swap?.addEventListener("click", () => {

        swap.animate([
            { transform: "rotate(0deg)" },
            { transform: "rotate(180deg)" }
        ], {
            duration: 350
        });

    });

    // ==========================================
    // ACTIVE BUS / TRAIN TAB
    // ==========================================

    function updateTabs() {

        tabs.forEach(radio => {

            radio.closest(".booking-tab")
                ?.classList.toggle("active", radio.checked);

        });

    }

    // ==========================================
    // BUS / TRAIN BACKGROUND SWITCHING
    // ==========================================

    function changeBackground(type) {

        if (!hero) return;

        hero.classList.remove(
            "bus-background",
            "train-background"
        );

        if (type === "bus") {

            hero.classList.add("bus-background");

        } else if (type === "train") {

            hero.classList.add("train-background");

        }

    }

    tabs.forEach(radio => {

        radio.addEventListener("change", () => {

            updateTabs();
            changeBackground(radio.value);

        });

        // Already selected tab click
        radio.closest(".booking-tab")
            ?.addEventListener("click", () => {

                changeBackground(radio.value);

            });

    });

    // ==========================================
    // INITIAL HOME PAGE
    // ==========================================

    updateTabs();

    // Original background on page load
    hero?.classList.remove(
        "bus-background",
        "train-background"
    );

});