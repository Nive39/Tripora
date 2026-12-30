
document.addEventListener("DOMContentLoaded", () => {

    const grid = document.getElementById("offersGrid");
    const modal = document.getElementById("offerModal");
    const modalBody = document.getElementById("modalBody");
    const closeModal = document.getElementById("closeModal");

    if (!grid) return;

    const offers = [

        {category:"BUS", discount:"20% OFF",
         title:"Bus Journey Saver",
         description:"Save on intercity bus tickets.",
         code:"BUS20", theme:"bus", icon:"🚌"},

        {category:"TRAIN", discount:"15% OFF",
         title:"Train Travel Deal",
         description:"Special savings on train bookings.",
         code:"TRAIN15", theme:"train", icon:"🚆"},

        {category:"SPECIAL", discount:"₹150 OFF",
         title:"Welcome Offer",
         description:"Savings on your first booking.",
         code:"WELCOME150", theme:"special", icon:"🎁"},

        {category:"BUS", discount:"25% OFF",
         title:"Weekend Bus Deal",
         description:"Affordable weekend bus trips.",
         code:"WEEKEND25", theme:"gold", icon:"🌅"},

        {category:"TRAIN", discount:"₹200 OFF",
         title:"Railway Special",
         description:"Save on selected train routes.",
         code:"RAIL200", theme:"train", icon:"🚉"},

        {category:"SPECIAL", discount:"10% OFF",
         title:"Festival Special",
         description:"Celebrate with travel savings.",
         code:"FESTIVE10", theme:"gold", icon:"🎉"},

        {category:"BUS", discount:"₹100 OFF",
         title:"Night Bus Saver",
         description:"Save on overnight bus journeys.",
         code:"NIGHT100", theme:"bus", icon:"🌙"},

        {category:"TRAIN", discount:"20% OFF",
         title:"Express Train Deal",
         description:"Offers on express train routes.",
         code:"EXPRESS20", theme:"train", icon:"🚄"},

        {category:"SPECIAL", discount:"₹250 OFF",
         title:"Group Travel Offer",
         description:"Travel together and save more.",
         code:"GROUP250", theme:"green", icon:"👥"},

        {category:"BUS", discount:"15% OFF",
         title:"AC Bus Special",
         description:"Comfortable journeys for less.",
         code:"ACBUS15", theme:"bus", icon:"❄️"},

        {category:"TRAIN", discount:"₹120 OFF",
         title:"Rail Journey Saver",
         description:"Save on your next train ticket.",
         code:"RAIL120", theme:"train", icon:"🚆"},

        {category:"SPECIAL", discount:"30% OFF",
         title:"Flash Sale",
         description:"Limited-time demo travel offer.",
         code:"FLASH30", theme:"special", icon:"⚡"},

        {category:"BUS", discount:"₹180 OFF",
         title:"Long Route Deal",
         description:"Savings on long-distance buses.",
         code:"LONG180", theme:"bus", icon:"🛣️"},

        {category:"TRAIN", discount:"10% OFF",
         title:"Morning Train Deal",
         description:"Start your morning with savings.",
         code:"MORNING10", theme:"gold", icon:"🌄"},

        {category:"SPECIAL", discount:"₹300 OFF",
         title:"Holiday Special",
         description:"Plan your holiday with savings.",
         code:"HOLIDAY300", theme:"gold", icon:"🏖️"},

        {category:"SPECIAL", discount:"20% OFF",
         title:"Student Travel Deal",
         description:"Special savings for students.",
         code:"STUDENT20", theme:"green", icon:"🎓"},

        {category:"BUS", discount:"₹220 OFF",
         title:"Premium Bus Deal",
         description:"Save on premium bus journeys.",
         code:"PREMIUM220", theme:"bus", icon:"🚌"},

        {category:"TRAIN", discount:"25% OFF",
         title:"Rail Saver",
         description:"Special savings on train journeys.",
         code:"RAIL25", theme:"train", icon:"🚉"},

        {category:"BUS", discount:"₹250 OFF",
         title:"Weekend Escape",
         description:"Enjoy affordable weekend trips.",
         code:"ESCAPE250", theme:"bus", icon:"🌴"},

        {category:"SPECIAL", discount:"₹350 OFF",
         title:"Festive Journey",
         description:"Celebrate with travel savings.",
         code:"FESTIVE350", theme:"special", icon:"🎁"}

    ];

    const isAllPage = grid.dataset.all === "true";

    let currentFilter = "ALL";
    let lastFocused = null;

    // ================= COPY COUPON =================

    async function copyCoupon(code, button) {

        let copied = false;

        try {

            await navigator.clipboard.writeText(code);
            copied = true;

        } catch {

            const textarea = document.createElement("textarea");

            textarea.value = code;
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";

            document.body.appendChild(textarea);
            textarea.select();

            try {
                copied = document.execCommand("copy");
            } catch {
                copied = false;
            }

            textarea.remove();

        }

        const originalText = button.textContent;

        button.textContent = copied ? "✓ Copied!" : code;

        if (!copied) {
            button.title = "Select and copy this coupon code";
        }

        setTimeout(() => {
            button.textContent = originalText;
        }, 1800);

    }

    // ================= RENDER OFFERS =================

    function renderOffers() {

        let list = offers.filter(offer =>
            currentFilter === "ALL" ||
            offer.category === currentFilter
        );

        if (!isAllPage) {
            list = list.slice(0, 4);
        }

        grid.innerHTML = list.map(offer => `

            <article class="offer-card ${offer.theme}"
                     data-code="${offer.code}">

                <div class="offer-content"
                     role="button"
                     tabindex="0"
                     aria-label="View ${offer.title} details">

                    <span class="offer-category">
                        ${offer.category}
                    </span>

                    <div class="offer-discount">
                        ${offer.discount}
                    </div>

                    <h3 class="offer-title">
                        ${offer.title}
                    </h3>

                    <p class="offer-description">
                        ${offer.description}
                    </p>

                </div>

                <div class="offer-footer">

                    <button type="button"
                            class="offer-code"
                            data-coupon="${offer.code}"
                            aria-label="Copy ${offer.code} coupon">

                        🏷 ${offer.code}

                    </button>

                    <span class="offer-art" aria-hidden="true">
                        ${offer.icon}
                    </span>

                </div>

            </article>

        `).join("");

    }

    // ================= OFFER POPUP =================

    function openOffer(code) {

        const offer = offers.find(item => item.code === code);

        if (!offer || !modal || !modalBody) return;

        lastFocused = document.activeElement;

        modalBody.innerHTML = `

            <span class="offer-category">
                ${offer.category}
            </span>

            <h2 class="modal-offer-title">
                ${offer.title}
            </h2>

            <h2 style="color:#b92e38;">
                ${offer.discount}
            </h2>

            <p class="modal-offer-description">
                ${offer.description}
            </p>

            <div class="modal-code-box">

                <strong>${offer.code}</strong>

                <button type="button"
                        class="copy-code-btn"
                        id="copyOfferCode">
                    Copy Code
                </button>

            </div>

            <h3>Terms & Conditions</h3>

            <ul class="offer-terms">
                <li>Valid for selected services.</li>
                <li>One offer per booking.</li>
                <li>Demo offers only.</li>
            </ul>

        `;

        modal.hidden = false;
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        if (closeModal) closeModal.focus();

        const copyButton = document.getElementById("copyOfferCode");

        copyButton.addEventListener("click", () => {
            copyCoupon(offer.code, copyButton);
        });

    }

    // ================= CLOSE POPUP =================

    function hideOffer() {

        if (!modal || !modal.classList.contains("active")) return;

        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        modal.hidden = true;

        document.body.style.overflow = "";

        if (lastFocused) lastFocused.focus();

    }

    // ================= COUPON BUTTON CLICK =================

    grid.addEventListener("click", event => {

        const couponButton = event.target.closest("[data-coupon]");

        if (couponButton) {

            event.stopPropagation();

            copyCoupon(couponButton.dataset.coupon, couponButton);

            return;

        }

        const card = event.target.closest(".offer-card");

        if (card) {
            openOffer(card.dataset.code);
        }

    });

    // ================= KEYBOARD SUPPORT =================

    grid.addEventListener("keydown", event => {

        if (event.target.closest("button")) return;

        if (event.key === "Enter" || event.key === " ") {

            const card = event.target.closest(".offer-card");

            if (card) {

                event.preventDefault();
                openOffer(card.dataset.code);

            }

        }

    });

    // ================= CLOSE MODAL =================

    if (closeModal) {
        closeModal.addEventListener("click", hideOffer);
    }

    if (modal) {

        modal.addEventListener("click", event => {

            if (event.target === modal) {
                hideOffer();
            }

        });

    }

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            hideOffer();
        }

    });

    // ================= OFFER FILTERS =================

    const filters = document.querySelectorAll(".offer-filter");

    filters.forEach(button => {

        button.addEventListener("click", () => {

            filters.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            currentFilter = button.dataset.filter || "ALL";

            renderOffers();

        });

    });

    renderOffers();

});
