
/* =====================================
   TRIPORA - SCROLL REVEAL ANIMATION
===================================== */

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {

    // Elements to reveal
    const revealElements = document.querySelectorAll(`
        section,
        .section-title,
        h1, h2, h3,
        p,
        .booking-glass-card,
        .route-card,
        .offer-card,
        .service-card,
        .destination-card,
        .feature-card,
        .testimonial-card,
        .footer,
        .hero-content
    `);

    revealElements.forEach(element => {

        // Avoid duplicate reveal classes
        if (
            element.closest(".reveal-stagger") ||
            element.classList.contains("reveal")
        ) {
            return;
        }

        element.classList.add("reveal");
    });

    // Stagger card collections
    const cardGroups = document.querySelectorAll(`
        .cards-container,
        .offers-container,
        .destinations-container,
        .features-container,
        .services-container
    `);

    cardGroups.forEach(group => {
        group.classList.add("reveal-stagger");
    });

    // Image reveal
    document.querySelectorAll("section img").forEach(image => {
        if (!image.classList.contains("reveal")) {
            image.classList.add("reveal-image");
        }
    });

    // Intersection Observer
    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
            } else {
                // Reset when scrolling away
                entry.target.classList.remove("is-visible");
            }

        });

    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    });

    document.querySelectorAll(`
        .reveal,
        .reveal-stagger,
        .reveal-image
    `).forEach(element => {
        observer.observe(element);
    });

});
