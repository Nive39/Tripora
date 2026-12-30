document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const from = document.getElementById("from");
    const to = document.getElementById("to");

    // 1. Typing animation
    const heading = document.querySelector("h1");

    if (heading) {
        const typing = document.createElement("div");
        typing.className = "tripora-type";
        heading.insertAdjacentElement("afterend", typing);

        const messages = [
            "Explore India with Tripora...",
            "Find your perfect bus route...",
            "Travel comfortably by train...",
            "Your next journey awaits..."
        ];

        let index = 0;
        let char = 0;
        let deleting = false;

        function typeText() {
            const message = messages[index];

            typing.textContent = message.slice(0, char);

            if (!deleting && char === message.length) {
                deleting = true;
                setTimeout(typeText, 1800);
                return;
            }

            if (deleting && char === 0) {
                deleting = false;
                index = (index + 1) % messages.length;
            }

            char += deleting ? -1 : 1;
            setTimeout(typeText, deleting ? 35 : 70);
        }

        if (reducedMotion) {
            typing.textContent = messages[0];
        } else {
            typeText();
        }
    }

    // 2. Mouse-follow glow
    if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
        const glow = document.createElement("div");
        glow.className = "tripora-glow";
        glow.style.display = "none";
        document.body.appendChild(glow);

        document.addEventListener("pointermove", (e) => {
            glow.style.display = "block";
            glow.style.left = e.clientX + "px";
            glow.style.top = e.clientY + "px";
        });

        document.addEventListener("pointerleave", () => {
            glow.style.display = "none";
        });
    }

    // 3. Live route preview
    if (from && to) {
        const preview = document.createElement("div");
        preview.className = "tripora-route-preview";
        preview.hidden = true;

        preview.innerHTML = `
            <span class="route-from"></span>
            <span class="route-line">
                <span class="route-vehicle">🚌</span>
            </span>
            <span class="route-to"></span>
        `;

        preview.style.display = "none";
        to.closest("form")?.appendChild(preview);

        function updateRoute() {
            const ready = from.value.trim() && to.value.trim();

            preview.style.display = ready ? "flex" : "none";

            preview.querySelector(".route-from").textContent =
                from.value.trim();

            preview.querySelector(".route-to").textContent =
                to.value.trim();
        }

        [from, to].forEach((field) => {
            field.addEventListener("input", updateRoute);
            field.addEventListener("change", updateRoute);
        });

        document.addEventListener("click", (e) => {
            const button = e.target.closest("button");

            if (!button) return;

            const label = button.textContent.toLowerCase();

            if (label.includes("train")) {
                preview.querySelector(".route-vehicle").textContent = "🚆";
            } else if (label.includes("bus")) {
                preview.querySelector(".route-vehicle").textContent = "🚌";
            }

            setTimeout(updateRoute, 100);
        });

        updateRoute();
    }

    // 4. Button ripple
    document.querySelectorAll("button").forEach((button) => {
        button.classList.add("tripora-ripple");

        button.addEventListener("click", (e) => {
            if (reducedMotion) return;

            const rect = button.getBoundingClientRect();
            const wave = document.createElement("span");

            wave.className = "ripple-wave";
            wave.style.left = (e.clientX - rect.left) + "px";
            wave.style.top = (e.clientY - rect.top) + "px";

            button.appendChild(wave);

            wave.addEventListener("animationend", () => {
                wave.remove();
            });
        });
    });

});