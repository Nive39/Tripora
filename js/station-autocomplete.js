
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // STATION DATA
    // =====================================

    const stations = [
        { city: "Chennai", station: "MGR Chennai Central", code: "MAS" },
        { city: "Coimbatore", station: "Coimbatore Junction", code: "CBE" },
        { city: "Madurai", station: "Madurai Junction", code: "MDU" },
        { city: "Trichy", station: "Tiruchirappalli Junction", code: "TPJ" },
        { city: "Salem", station: "Salem Junction", code: "SA" },
        { city: "Thanjavur", station: "Thanjavur Junction", code: "TJ" },
        { city: "Bengaluru", station: "KSR Bengaluru", code: "SBC" },
        { city: "Hyderabad", station: "Hyderabad Deccan", code: "HYB" },
        { city: "Kochi", station: "Ernakulam Junction", code: "ERS" },
        { city: "Thiruvananthapuram", station: "Thiruvananthapuram Central", code: "TVC" },
        { city: "Delhi", station: "New Delhi", code: "NDLS" },
        { city: "Kolkata", station: "Howrah Junction", code: "HWH" },
        { city: "Visakhapatnam", station: "Visakhapatnam Junction", code: "VSKP" },
        { city: "Mumbai", station: "Mumbai Central", code: "MMCT" },
        { city: "Pune", station: "Pune Junction", code: "PUNE" },
        { city: "Erode", station: "Erode Junction", code: "ED" },
        { city: "Tirunelveli", station: "Tirunelveli Junction", code: "TEN" },
        { city: "Vellore", station: "Katpadi Junction", code: "KPD" },
        { city: "Dindigul", station: "Dindigul Junction", code: "DG" },
        { city: "Tiruppur", station: "Tiruppur Railway Station", code: "TUP" }
    ];

    // =====================================
    // AUTOCOMPLETE FUNCTION
    // =====================================

    function setupAutocomplete(inputId, dropdownId) {

        const input = document.getElementById(inputId);
        const dropdown = document.getElementById(dropdownId);

        if (!input || !dropdown) return;

        // Show matching suggestions only while typing

        function showSuggestions() {

            const searchText = input.value.trim().toLowerCase();

            dropdown.innerHTML = "";

            // Empty input: hide dropdown

            if (searchText.length === 0) {
                dropdown.classList.remove("show");
                return;
            }

            // Find matching places

            const filteredStations = stations.filter(function (item) {

                return (
                    item.city.toLowerCase().includes(searchText) ||
                    item.station.toLowerCase().includes(searchText) ||
                    item.code.toLowerCase().includes(searchText)
                );

            });

            // No matching places

            if (filteredStations.length === 0) {

                const noResult = document.createElement("div");

                noResult.className = "no-station";
                noResult.textContent = "No places found";

                dropdown.appendChild(noResult);

                dropdown.classList.add("show");

                return;
            }

            // Create dropdown items

            filteredStations.forEach(function (item) {

                const option = document.createElement("button");

                option.type = "button";
                option.className = "station-option";

                const city = document.createElement("strong");

                city.textContent = item.city;

                const details = document.createElement("small");

                details.textContent =
                    item.station + " · " + item.code;

                option.appendChild(city);
                option.appendChild(details);

                // Select station

                option.addEventListener("click", function () {

                    input.value = item.city;

                    dropdown.classList.remove("show");
                    dropdown.innerHTML = "";

                });

                dropdown.appendChild(option);

            });

            dropdown.classList.add("show");

        }

        // IMPORTANT: Only input event.
        // Do not show dropdown on focus.

        input.addEventListener("input", showSuggestions);

        // Close dropdown when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !input.contains(event.target) &&
                !dropdown.contains(event.target)
            ) {

                dropdown.classList.remove("show");

            }

        });

        // Escape key closes dropdown

        input.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                dropdown.classList.remove("show");

            }

        });

    }

    // =====================================
    // BUS AND TRAIN INPUTS
    // =====================================

    setupAutocomplete("from", "fromSuggestions");

    setupAutocomplete("to", "toSuggestions");

});
