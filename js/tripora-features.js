document.addEventListener("DOMContentLoaded", () => {

    const from = document.getElementById("from");
    const to = document.getElementById("to");
    const date = document.getElementById("travelDate");
    const passengers = document.getElementById("passengers");
    const form = document.getElementById("searchForm");

    if (!from || !to || !form) return;

    // 13 & 14: Gradient typing effect
    const heading = document.querySelector(".hero-heading");

    if (heading) {
        const typing = document.createElement("p");
        typing.className = "tp-typing tp-gradient";
        heading.appendChild(typing);

        const phrases = [
            "Plan your next journey",
            "Explore popular destinations",
            "Find your perfect route",
            "Travel smart with Tripora"
        ];

        let word = 0;
        let char = 0;
        let deleting = false;

        function typeText() {
            const current = phrases[word];

            typing.textContent = current.slice(0, char);

            if (!deleting && char < current.length) {
                char++;
                setTimeout(typeText, 75);
            } else if (!deleting) {
                deleting = true;
                setTimeout(typeText, 1800);
            } else if (char > 0) {
                char--;
                setTimeout(typeText, 35);
            } else {
                deleting = false;
                word = (word + 1) % phrases.length;
                setTimeout(typeText, 300);
            }
        }

        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            typeText();
        } else {
            typing.textContent = phrases[0];
        }
    }

    
});