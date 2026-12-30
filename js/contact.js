
(function () {
    "use strict";

    const contactForm = document.getElementById("contactForm");
    const messageInput = document.getElementById("message");
    const charCount = document.getElementById("charCount");

    const successOverlay = document.getElementById("successOverlay");
    const ticketIdElement = document.getElementById("ticketId");

    const closePopup = document.getElementById("closePopup");
    const doneButton = document.getElementById("doneButton");

    const menuIcon = document.getElementById("menuIcon");
    const navMenu = document.getElementById("navMenu");

    // MOBILE MENU
    menuIcon.addEventListener("click", function () {
        navMenu.classList.toggle("show");
    });

    // CHARACTER COUNTER
    messageInput.addEventListener("input", function () {
        charCount.textContent = messageInput.value.length;
    });

    // GENERATE TICKET ID
    function generateTicketId() {
        return "TRP" + Date.now().toString().slice(-8);
    }

    // CLOSE POPUP
    function closeSuccessPopup() {
        successOverlay.classList.remove("show");
    }

    closePopup.addEventListener("click", closeSuccessPopup);
    doneButton.addEventListener("click", closeSuccessPopup);

    successOverlay.addEventListener("click", function (event) {
        if (event.target === successOverlay) {
            closeSuccessPopup();
        }
    });

    // FORM SUBMISSION
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const issue = document.getElementById("issue").value;
        const bookingId = document.getElementById("bookingId").value.trim();
        const message = messageInput.value.trim();

        if (!fullName || !email || !issue || !message) {
            alert("Please fill in all required fields.");
            return;
        }

        if (message.length < 10) {
            alert("Please enter a message with at least 10 characters.");
            return;
        }

        if (phone && !/^[0-9+\-\s()]{7,15}$/.test(phone)) {
            alert("Please enter a valid phone number.");
            return;
        }

        const ticketId = generateTicketId();

        const ticket = {
            ticketId: ticketId,
            fullName: fullName,
            email: email,
            phone: phone,
            issue: issue,
            bookingId: bookingId,
            message: message,
            submittedAt: new Date().toLocaleString()
        };

        // SAVE TO LOCAL STORAGE
        try {
            const tickets = JSON.parse(
                localStorage.getItem("triporaSupportTickets") || "[]"
            );

            tickets.push(ticket);

            localStorage.setItem(
                "triporaSupportTickets",
                JSON.stringify(tickets)
            );

        } catch (error) {
            alert("Unable to save your request. Please check browser storage.");
            return;
        }

        // SHOW SUCCESS POPUP
        ticketIdElement.textContent = ticketId;
        successOverlay.classList.add("show");

        contactForm.reset();
        charCount.textContent = "0";

    });

    // RESET CHARACTER COUNT
    contactForm.addEventListener("reset", function () {
        setTimeout(function () {
            charCount.textContent = "0";
        }, 0);
    });

})();
