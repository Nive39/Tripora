
document.addEventListener("DOMContentLoaded", function () {

    console.log("Tripora Interactive Help Connected!");

    // ELEMENTS
    const menuIcon = document.querySelector(".menu-icon");
    const navMenu = document.getElementById("navMenu");

    const searchInput = document.getElementById("faqSearch");
    const searchButton = document.getElementById("searchButton");
    const suggestionsBox = document.getElementById("searchSuggestions");

    const faqItems = [...document.querySelectorAll(".faq-item")];
    const faqTabs = [...document.querySelectorAll(".faq-tab")];

    let selectedCategory = "all";

    // 1. MOBILE MENU
    if (menuIcon && navMenu) {

        menuIcon.addEventListener("click", function () {
            const opened = navMenu.classList.toggle("active");
            menuIcon.textContent = opened ? "✕" : "☰";
            menuIcon.setAttribute("aria-expanded", String(opened));
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", function () {
                navMenu.classList.remove("active");
                menuIcon.textContent = "☰";
                menuIcon.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 2. FAQ ACCORDION
    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");
        const icon = question?.querySelector("span");

        question?.setAttribute("aria-expanded", "false");

        question?.addEventListener("click", function () {

            const wasOpen = item.classList.contains("active");

            faqItems.forEach(other => {
                other.classList.remove("active");

                const otherQuestion =
                    other.querySelector(".faq-question");

                const otherIcon =
                    otherQuestion?.querySelector("span");

                if (otherIcon) otherIcon.textContent = "＋";

                if (otherQuestion) {
                    otherQuestion.setAttribute("aria-expanded", "false");
                }
            });

            if (!wasOpen) {
                item.classList.add("active");
                if (icon) icon.textContent = "−";
                question.setAttribute("aria-expanded", "true");
            }
        });
    });

    // 3. FAQ FILTER
    function filterFAQs() {

        const searchText = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        let found = 0;

        faqItems.forEach(item => {

            const category =
                (item.dataset.category || "").toLowerCase();

            const question = item.querySelector(".faq-question");
            const answer = item.querySelector(".faq-answer");

            const fullText = (
                (question?.textContent || "") + " " +
                (answer?.textContent || "")
            ).toLowerCase();

            const categoryMatch =
                selectedCategory === "all" ||
                category === selectedCategory;

            const searchMatch = fullText.includes(searchText);
            const visible = categoryMatch && searchMatch;

            item.style.display = visible ? "block" : "none";

            if (visible) {
                found++;
            } else {
                item.classList.remove("active");

                const icon = question?.querySelector("span");
                if (icon) icon.textContent = "＋";

                question?.setAttribute("aria-expanded", "false");
            }
        });

        const noResults = document.getElementById("noResults");

        if (noResults) {
            noResults.style.display = found === 0 ? "block" : "none";
        }
    }

    // 4. CATEGORY FILTER
    function selectCategory(category) {

        selectedCategory = category;

        faqTabs.forEach(tab => {
            tab.classList.toggle(
                "active",
                tab.dataset.category === category
            );
        });

        filterFAQs();
    }

    faqTabs.forEach(tab => {
        tab.addEventListener("click", function () {
            selectCategory(tab.dataset.category || "all");
        });
    });

    // 5. SMART SEARCH SUGGESTIONS
    const allQuestions = faqItems.map(item => ({
        text: item.querySelector(".faq-question")?.textContent.trim() || "",
        category: item.dataset.category
    }));

    function showSuggestions() {

        if (!searchInput || !suggestionsBox) return;

        const value = searchInput.value.trim().toLowerCase();

        suggestionsBox.innerHTML = "";

        if (value.length === 0) {
            suggestionsBox.classList.remove("show");
            return;
        }

        const matches = allQuestions
            .filter(q => q.text.toLowerCase().includes(value))
            .slice(0, 5);

        if (matches.length === 0) {
            suggestionsBox.innerHTML =
                '<div class="suggestion-item">No suggestions found</div>';
        } else {

            matches.forEach(question => {

                const button = document.createElement("button");

                button.type = "button";
                button.className = "suggestion-item";

                const icon = document.createElement("span");
                icon.textContent = "⌕";

                const label = document.createElement("span");
                label.textContent = question.text;

                button.append(icon, label);

                button.addEventListener("click", function () {

                    searchInput.value = question.text;

                    selectedCategory = "all";

                    faqTabs.forEach(tab => {
                        tab.classList.toggle(
                            "active",
                            tab.dataset.category === "all"
                        );
                    });

                    suggestionsBox.classList.remove("show");

                    filterFAQs();

                    document.getElementById("faqSection")
                        ?.scrollIntoView({ behavior: "smooth" });
                });

                suggestionsBox.appendChild(button);
            });
        }

        suggestionsBox.classList.add("show");
    }

    if (searchInput) {

        searchInput.addEventListener("input", function () {
            selectedCategory = "all";

            faqTabs.forEach(tab => {
                tab.classList.toggle(
                    "active",
                    tab.dataset.category === "all"
                );
            });

            showSuggestions();
            filterFAQs();
        });

        searchInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                event.preventDefault();

                suggestionsBox?.classList.remove("show");

                document.getElementById("faqSection")
                    ?.scrollIntoView({ behavior: "smooth" });
            }

            if (event.key === "Escape") {
                searchInput.value = "";
                suggestionsBox?.classList.remove("show");
                filterFAQs();
            }
        });
    }

    if (searchButton) {
        searchButton.addEventListener("click", function () {

            suggestionsBox?.classList.remove("show");
            filterFAQs();

            document.getElementById("faqSection")
                ?.scrollIntoView({ behavior: "smooth" });
        });
    }

    document.addEventListener("click", function (event) {
        if (
            suggestionsBox &&
            !suggestionsBox.contains(event.target) &&
            event.target !== searchInput
        ) {
            suggestionsBox.classList.remove("show");
        }
    });

    // 6. RESET SEARCH
    document.getElementById("resetSearch")
        ?.addEventListener("click", function () {

            if (searchInput) searchInput.value = "";

            suggestionsBox?.classList.remove("show");

            selectCategory("all");
        });

    // 7. QUICK HELP CATEGORY CLICK
    document.querySelectorAll(".category-item").forEach(item => {

        item.addEventListener("click", function () {

            const category = item.dataset.target;

            selectCategory(category);

            document.getElementById("faqSection")
                ?.scrollIntoView({ behavior: "smooth" });
        });
    });

    // 8. POPULAR QUESTIONS
    document.querySelectorAll(".popular-item").forEach(button => {

        button.addEventListener("click", function () {

            const targetQuestion =
                button.dataset.question?.toLowerCase();

            const matchingItem = faqItems.find(item => {
                const question = item.querySelector(".faq-question");
                return question?.textContent.trim().toLowerCase()
                    === targetQuestion;
            });

            if (!matchingItem) return;

            selectCategory("all");

            const questionButton =
                matchingItem.querySelector(".faq-question");

            matchingItem.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            setTimeout(() => {
                if (!matchingItem.classList.contains("active")) {
                    questionButton?.click();
                }
            }, 400);
        });
    });

    // 9. SCROLL PROGRESS + BACK TO TOP
    const progress = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");

    function updateScroll() {

        const scrollable =
            document.documentElement.scrollHeight - window.innerHeight;

        const percentage = scrollable > 0
            ? (window.scrollY / scrollable) * 100
            : 0;

        if (progress) {
            progress.style.width = percentage + "%";
        }

        if (backToTop) {
            backToTop.classList.toggle("show", window.scrollY > 400);
        }
    }

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    backToTop?.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // 10. ADVANCED FEEDBACK
    let selectedRating = 0;

    const ratingButtons =
        document.querySelectorAll(".rating-btn");

    const feedbackMessage =
        document.querySelector(".feedback-message");

    ratingButtons.forEach(button => {

        button.addEventListener("click", function () {

            selectedRating = Number(button.dataset.rating);

            ratingButtons.forEach(btn => {
                btn.classList.toggle("active", btn === button);
            });

            if (feedbackMessage) {
                feedbackMessage.textContent =
                    "Thanks for rating your experience!";
            }
        });
    });

    document.getElementById("submitFeedback")
        ?.addEventListener("click", function () {

            const comment =
                document.getElementById("feedbackComment")?.value.trim();

            if (!selectedRating) {
                if (feedbackMessage) {
                    feedbackMessage.textContent =
                        "Please select a rating before submitting.";
                }
                return;
            }

            if (feedbackMessage) {
                feedbackMessage.textContent =
                    "Thank you for your feedback! ❤️";
            }

            console.log("Tripora feedback:", {
                rating: selectedRating,
                comment: comment || "No comment"
            });

            ratingButtons.forEach(btn => btn.classList.remove("active"));

            if (document.getElementById("feedbackComment")) {
                document.getElementById("feedbackComment").value = "";
            }

            selectedRating = 0;
        });

    // 11. SCROLL REVEAL
    const revealSections = document.querySelectorAll(
        ".quick-help, .popular-section, .faq-section, " +
        ".contact-options-section, .support-section, .feedback-section"
    );

    if ("IntersectionObserver" in window) {

        revealSections.forEach(section => {
            section.classList.add("reveal");
        });

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });

        }, { threshold: 0.12 });

        revealSections.forEach(section => observer.observe(section));
    }

    // 12. CHAT WIDGET
    const chatButton = document.querySelector(".floating-chat");

    if (chatButton) {

        const chatBox = document.createElement("div");
        chatBox.className = "tripora-chat";

        chatBox.innerHTML = `
            <div class="chat-header">
                <div>
                    <strong>Tripora Support ✦</strong>
                    <small>● Demo assistant</small>
                </div>
                <button class="chat-close" aria-label="Close chat">×</button>
            </div>

            <div class="chat-messages" aria-live="polite">
                <div class="bot-message">
                    Hi there! 👋 Welcome to Tripora.
                    Choose a topic or type your question.
                </div>

                <div class="quick-replies">
                    <button class="quick-reply" data-message="Booking">✈ Booking</button>
                    <button class="quick-reply" data-message="Cancellation">↩ Cancellation</button>
                    <button class="quick-reply" data-message="Refund">₹ Refund</button>
                    <button class="quick-reply" data-message="Payment">Payment</button>
                </div>
            </div>

            <form class="chat-input-area">
                <input type="text" class="chat-input"
                    placeholder="Type your question..." autocomplete="off" required>
                <button type="submit" aria-label="Send message">➤</button>
            </form>
        `;

        document.body.appendChild(chatBox);

        const closeButton = chatBox.querySelector(".chat-close");
        const chatForm = chatBox.querySelector(".chat-input-area");
        const chatInput = chatBox.querySelector(".chat-input");
        const chatMessages = chatBox.querySelector(".chat-messages");

        chatButton.addEventListener("click", function () {

            const opened = chatBox.classList.toggle("show");

            chatButton.textContent = opened ? "×" : "✉";

            if (opened) chatInput.focus();
        });

        closeButton.addEventListener("click", function () {
            chatBox.classList.remove("show");
            chatButton.textContent = "✉";
        });

        function addMessage(message, type) {

            const bubble = document.createElement("div");

            bubble.className =
                type === "user" ? "user-message" : "bot-message";

            bubble.textContent = message;

            chatMessages.appendChild(bubble);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        function getReply(message) {

            const text = message.toLowerCase();

            if (text.includes("book")) {
                return "To book a trip, choose your destination and travel dates, then follow the booking steps. ✈️";
            }

            if (text.includes("cancel")) {
                return "You can check cancellation options in your My Bookings section. Cancellation rules may vary.";
            }

            if (text.includes("refund")) {
                return "Refund eligibility depends on your booking cancellation policy and payment method.";
            }

            if (text.includes("payment") || text.includes("pay")) {
                return "Available payment options will be shown during checkout.";
            }

            if (text.includes("password") || text.includes("account")) {
                return "For account assistance, visit your profile or use the password recovery option.";
            }

            if (text.includes("contact") || text.includes("support")) {
                return "You can reach the Tripora team using the Contact Us page.";
            }

            if (
                text.includes("hello") ||
                text.includes("hi") ||
                text.includes("hey")
            ) {
                return "Hello! 😊 Welcome to Tripora. What would you like help with?";
            }

            if (text.includes("thank")) {
                return "You're welcome! Happy travels with Tripora. ❤️";
            }

            return "Thanks for your question! Please explore our FAQ section or use the Contact Us page for further assistance.";
        }

        function sendChatMessage(message) {

            const cleanMessage = message.trim();

            if (!cleanMessage) return;

            addMessage(cleanMessage, "user");

            const typing = document.createElement("div");
            typing.className = "bot-message";
            typing.textContent = "Tripora is typing...";

            chatMessages.appendChild(typing);
            chatMessages.scrollTop = chatMessages.scrollHeight;

            setTimeout(function () {

                typing.remove();

                addMessage(getReply(cleanMessage), "bot");

            }, 650);
        }

        // QUICK REPLY BUTTONS
        chatBox.querySelectorAll(".quick-reply").forEach(button => {

            button.addEventListener("click", function () {
                sendChatMessage(button.dataset.message || "");
            });
        });

        // SEND TYPED MESSAGE
        chatForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const message = chatInput.value.trim();

            if (!message) return;

            chatInput.value = "";
            sendChatMessage(message);
        });
    }

    // 13. INITIALIZE
    filterFAQs();

});
