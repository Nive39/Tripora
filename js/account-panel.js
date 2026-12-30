
// ==========================================
// TRIPORA PREMIUM ACCOUNT PANEL
// ENGLISH ONLY
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const panel = document.getElementById("accountPanel");
    const overlay = document.getElementById("accountOverlay");
    const accountOpen = document.getElementById("accountOpen");
    const accountClose = document.getElementById("accountClose");

    const guest = document.getElementById("guestAccount");
    const member = document.getElementById("memberAccount");
    const userName = document.getElementById("navUserName");

    const bookingsOpen = document.getElementById("bookingsOpen");

    if (!panel || !overlay || !accountOpen) return;

    // ======================================
    // FORCE ENGLISH
    // ======================================

    localStorage.setItem("triporaLanguage", "en");

    if (typeof applyTriporaLanguage === "function") {
        applyTriporaLanguage("en");
    }

    const accountText = {
        member: "TRIPORA MEMBER",
        activity: "My Activity",
        bookings: "My Bookings",
        bookingDesc: "Upcoming & past journeys",
        settings: "Account Settings",
        personal: "Personal Information",
        personalDesc: "Edit your profile details",
        language: "Language",
        country: "Country",
        help: "Help & Support",
        helpDesc: "FAQs and booking assistance",
        logout: "Logout",
        personalTitle: "Personal Information",
        fullName: "Full Name",
        email: "Email Address",
        mobile: "Mobile Number",
        mobilePlaceholder: "Enter mobile number",
        gender: "Gender",
        selectGender: "Select gender",
        female: "Female",
        male: "Male",
        other: "Other",
        preferNot: "Prefer not to say",
        save: "Save Changes",
        cancel: "Cancel",
        countryTitle: "Country Preference",
        selectCountry: "Select your country",
        countryNote: "Your country preference will be saved.",
        logoutTitle: "Confirm Logout",
        logoutMessage: "Are you sure you want to logout from your Tripora account?",
        personalSaved: "Personal information updated",
        countrySaved: "Country preference saved"
    };

    function tr(key) {
        return accountText[key] || key;
    }

    // ======================================
    // LOGIN STATUS
    // ======================================

    const isLoggedIn =
        sessionStorage.getItem("triporaLoggedIn") === "true";

    const email =
        sessionStorage.getItem("triporaUserEmail") || "";

    let profileKey = "triporaProfile_" + (email || "user");

    let savedProfile = {};

    try {
        savedProfile = JSON.parse(
            localStorage.getItem(profileKey) || "{}"
        ) || {};
    } catch (error) {
        savedProfile = {};
    }

    let profile = {
        name: savedProfile.name ||
            sessionStorage.getItem("triporaUserName") || "User",

        email: email,
        mobile: savedProfile.mobile || "",

        gender: savedProfile.gender ||
            sessionStorage.getItem("triporaUserGender") || "",

        language: "en",
        country: savedProfile.country || "India"
    };

    const countries = [
        "India",
        "United States",
        "United Kingdom",
        "Canada",
        "Australia",
        "Singapore",
        "Malaysia",
        "United Arab Emirates",
        "Sri Lanka",
        "Nepal",
        "Bangladesh",
        "Other"
    ];

    if (guest) guest.hidden = isLoggedIn;
    if (member) member.hidden = !isLoggedIn;

    // ======================================
    // OPEN AND CLOSE PANEL
    // ======================================

    function openPanel() {
        panel.hidden = false;
        overlay.hidden = false;

        accountOpen.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";

        accountClose?.focus();
    }

    function closePanel() {
        panel.hidden = true;
        overlay.hidden = true;

        accountOpen.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";

        accountOpen.focus();
    }

    accountOpen.addEventListener("click", openPanel);
    accountClose?.addEventListener("click", closePanel);
    overlay.addEventListener("click", closePanel);

    // ======================================
    // AVATAR
    // ======================================

    function getAvatar() {
        const gender = profile.gender.toLowerCase();

        if (gender === "female") return "👩🏻";
        if (gender === "male") return "👨🏻";

        return "👤";
    }

    function updateNavbar() {
        if (!userName || !isLoggedIn) return;

        const avatar = document.createElement("span");
        avatar.className = "user-avatar";
        avatar.textContent = getAvatar();

        const name = document.createElement("span");
        name.className = "user-display-name";
        name.textContent = profile.name;

        userName.replaceChildren(avatar, name);
    }

    // ======================================
    // SAVE PROFILE
    // ======================================

    function saveProfile() {
        profile.language = "en";

        localStorage.setItem(
            profileKey,
            JSON.stringify(profile)
        );

        sessionStorage.setItem("triporaUserName", profile.name);
        sessionStorage.setItem("triporaUserEmail", profile.email);
        sessionStorage.setItem("triporaUserGender", profile.gender);

        updateNavbar();
        renderMember();
    }

    // ======================================
    // MEMBER ACCOUNT PANEL
    // ======================================

    function renderMember() {
        if (!member || !isLoggedIn) return;

        member.innerHTML = `

            <div class="premium-profile">

                <div class="profile-avatar" id="profileAvatar"></div>

                <div class="profile-text">

                    <span class="member-label">
                        ${tr("member")}
                    </span>

                    <h3 id="profileName"></h3>

                    <p id="profileEmail"></p>

                </div>

            </div>

            <div class="account-section-title">
                ${tr("activity")}
            </div>

            <a class="premium-account-item" id="panelBookings">

                <span class="item-icon">🎟️</span>

                <span class="item-text">
                    <strong>${tr("bookings")}</strong>
                    <small>${tr("bookingDesc")}</small>
                </span>

                <span class="item-arrow">›</span>

            </a>

            <div class="account-section-title">
                ${tr("settings")}
            </div>

            <button class="premium-account-item" id="personalInfo">

                <span class="item-icon">👤</span>

                <span class="item-text">
                    <strong>${tr("personal")}</strong>
                    <small>${tr("personalDesc")}</small>
                </span>

                <span class="item-arrow">›</span>

            </button>

            <div class="premium-account-item">

                <span class="item-icon">🌐</span>

                <span class="item-text">
                    <strong>${tr("language")}</strong>
                    <small>English</small>
                </span>

                <span class="item-arrow">›</span>

            </div>

            <button class="premium-account-item" id="countrySetting">

                <span class="item-icon">📍</span>

                <span class="item-text">
                    <strong>${tr("country")}</strong>
                    <small id="currentCountry"></small>
                </span>

                <span class="item-arrow">›</span>

            </button>

            <a class="premium-account-item" id="panelHelp">

                <span class="item-icon">🎧</span>

                <span class="item-text">
                    <strong>${tr("help")}</strong>
                    <small>${tr("helpDesc")}</small>
                </span>

                <span class="item-arrow">›</span>

            </a>

            <button class="premium-logout" id="accountLogout">
                ${tr("logout")}
            </button>
        `;

        document.getElementById("profileAvatar").textContent =
            getAvatar();

        document.getElementById("profileName").textContent =
            profile.name;

        document.getElementById("profileEmail").textContent =
            profile.email;

        document.getElementById("currentCountry").textContent =
            profile.country;

        document.getElementById("panelBookings").href =
            "pages/bookings.html";

        document.getElementById("panelHelp").href =
            "pages/help.html";

        document.getElementById("personalInfo")
            .addEventListener("click", openPersonalEditor);

        document.getElementById("countrySetting")
            .addEventListener("click", openCountryEditor);

        document.getElementById("accountLogout")
            .addEventListener("click", confirmLogout);
    }

    // ======================================
    // CREATE EDIT POPUP
    // ======================================

    const editor = document.createElement("div");

    editor.id = "accountEditorOverlay";
    editor.hidden = true;

    editor.innerHTML = `

        <div class="account-editor"
             role="dialog"
             aria-modal="true"
             aria-labelledby="editorTitle">

            <div class="editor-header">

                <h2 id="editorTitle"></h2>

                <button type="button"
                        id="editorClose"
                        aria-label="Close">
                    ×
                </button>

            </div>

            <form id="accountEditorForm">

                <div id="editorFields"></div>

                <div class="editor-actions">

                    <button type="button" id="editorCancel">
                        ${tr("cancel")}
                    </button>

                    <button type="submit" id="editorSave">
                        ${tr("save")}
                    </button>

                </div>

            </form>

        </div>
    `;

    document.body.appendChild(editor);

    const editorTitle = document.getElementById("editorTitle");
    const editorFields = document.getElementById("editorFields");
    const editorForm = document.getElementById("accountEditorForm");
    const editorSave = document.getElementById("editorSave");
    const editorCancel = document.getElementById("editorCancel");

    let editorAction = null;
    let previousFocus = null;

    function showEditor(title, action, buttonText) {
        previousFocus = document.activeElement;

        editorTitle.textContent = title;
        editorSave.textContent = buttonText || tr("save");
        editorCancel.textContent = tr("cancel");

        editorAction = action;
        editor.hidden = false;

        editor.querySelector("input, select, button")?.focus();
    }

    function closeEditor() {
        editor.hidden = true;
        editorAction = null;

        previousFocus?.focus();
    }

    document.getElementById("editorClose")
        .addEventListener("click", closeEditor);

    editorCancel.addEventListener("click", closeEditor);

    editor.addEventListener("click", function (event) {
        if (event.target === editor) {
            closeEditor();
        }
    });

    editorForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (editorAction) {
            editorAction();
        }
    });

    // ======================================
    // PERSONAL INFORMATION
    // ======================================

    function openPersonalEditor() {

        editorFields.innerHTML = `

            <label for="editName">${tr("fullName")}</label>

            <input id="editName"
                   type="text"
                   required
                   maxlength="60">

            <label for="editEmail">${tr("email")}</label>

            <input id="editEmail"
                   type="email"
                   required>

            <label for="editMobile">${tr("mobile")}</label>

            <input id="editMobile"
                   type="tel"
                   placeholder="${tr("mobilePlaceholder")}"
                   maxlength="20"
                   pattern="[+0-9 ()-]{7,20}">

            <label for="editGender">${tr("gender")}</label>

            <select id="editGender">

                <option value="">${tr("selectGender")}</option>
                <option value="Female">${tr("female")}</option>
                <option value="Male">${tr("male")}</option>
                <option value="Other">${tr("other")}</option>
                <option value="Prefer not to say">${tr("preferNot")}</option>

            </select>
        `;

        document.getElementById("editName").value = profile.name;
        document.getElementById("editEmail").value = profile.email;
        document.getElementById("editMobile").value = profile.mobile;
        document.getElementById("editGender").value = profile.gender;

        showEditor(tr("personalTitle"), function () {

            const name = document.getElementById("editName")
                .value.trim();

            if (!name) return;

            const oldKey = profileKey;

            profile.name = name;

            profile.email = document.getElementById("editEmail")
                .value.trim();

            profile.mobile = document.getElementById("editMobile")
                .value.trim();

            profile.gender = document.getElementById("editGender").value;

            profileKey = "triporaProfile_" + (profile.email || "user");

            if (oldKey !== profileKey) {
                localStorage.removeItem(oldKey);
            }

            closeEditor();
            saveProfile();

            showToast("Personal information updated");
        });
    }

    // ======================================
    // COUNTRY SELECTION
    // ======================================

    function openCountryEditor() {

        editorFields.innerHTML = `

            <label for="selectCountry">
                ${tr("selectCountry")}
            </label>

            <select id="selectCountry"></select>

            <p class="editor-note">
                ${tr("countryNote")}
            </p>
        `;

        const select = document.getElementById("selectCountry");

        countries.forEach(function (country) {
            select.add(new Option(country, country));
        });

        select.value = profile.country;

        showEditor(tr("countryTitle"), function () {

            profile.country = select.value;

            closeEditor();
            saveProfile();

            showToast(tr("countrySaved"));
        });
    }

    // ======================================
    // LOGOUT CONFIRMATION
    // ======================================

    function confirmLogout() {

        editorFields.innerHTML = `

            <p class="logout-message">
                ${tr("logoutMessage")}
            </p>
        `;

        showEditor(tr("logoutTitle"), function () {

            sessionStorage.removeItem("triporaLoggedIn");
            sessionStorage.removeItem("triporaUserName");
            sessionStorage.removeItem("triporaUserEmail");
            sessionStorage.removeItem("triporaUserGender");

            window.location.href = "login.html";

        }, tr("logout"));
    }

    // ======================================
    // SUCCESS MESSAGE
    // ======================================

    function showToast(message) {

        const toast = document.createElement("div");

        toast.className = "account-toast";
        toast.textContent = message;

        panel.appendChild(toast);

        setTimeout(function () {
            toast.remove();
        }, 2500);
    }

    // ======================================
    // ESCAPE KEY
    // ======================================

    document.addEventListener("keydown", function (event) {

        if (event.key !== "Escape") return;

        if (!editor.hidden) {
            closeEditor();
        } else if (!panel.hidden) {
            closePanel();
        }
    });

    // ======================================
    // BOOKING LOGIN CHECK
    // ======================================

    function checkBookingLogin(event) {

        if (!isLoggedIn) {
            event.preventDefault();
            openPanel();
        }
    }

    bookingsOpen?.addEventListener("click", checkBookingLogin);

    // ======================================
    // INITIALIZE
    // ======================================

    if (isLoggedIn) {
        updateNavbar();
        renderMember();
    }

    profile.language = "en";
    saveProfile();

    // ======================================
    // BOOKING FORM LOGIN CHECK
    // ======================================

    const bookingForm = document.getElementById("searchForm");

    bookingForm?.addEventListener("submit", function (event) {

        if (!isLoggedIn) {
            event.preventDefault();
            event.stopImmediatePropagation();

            openPanel();
        }

    }, true);

});
