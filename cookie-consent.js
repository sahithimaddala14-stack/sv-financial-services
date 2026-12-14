
(function () {
    "use strict";

    const CONSENT_KEY = "sv_cookie_consent";

    function getConsent() {
        try {
            return localStorage.getItem(CONSENT_KEY);
        } catch (error) {
            return null;
        }
    }

    function saveConsent(value) {
        try {
            localStorage.setItem(CONSENT_KEY, value);
        } catch (error) {
            console.warn("Unable to save privacy preference.");
        }
    }

    function initializeConsent() {

        if (document.getElementById("sv-cookie-banner")) {
            return;
        }

        const banner = document.createElement("section");

        banner.id = "sv-cookie-banner";
        banner.className = "sv-cookie-banner";
        banner.setAttribute("role", "region");
        banner.setAttribute("aria-label", "Cookie preferences");
        banner.hidden = true;

        banner.innerHTML = `
            <div class="sv-cookie-content">

                <h2>Your Privacy Matters</h2>

                <p>
                   <p>
    Help us enhance your digital experience with optional analytics cookies.
</p>
                </p>

                <a href="/privacy-policy"
                   class="sv-cookie-policy">
                    Privacy Policy
                </a>

                <div class="sv-cookie-actions">

                    <button type="button"
                            id="sv-cookie-reject"
                            class="sv-cookie-reject">
                        Reject Optional
                    </button>

                    <button type="button"
                            id="sv-cookie-accept"
                            class="sv-cookie-accept">
                        Accept Analytics
                    </button>

                </div>

            </div>
        `;

        document.body.appendChild(banner);

        const preferencesButton = document.getElementById("sv-cookie-preferences");

        function updateConsent(value) {

            saveConsent(value);

            banner.hidden = true;

            window.dispatchEvent(
                new CustomEvent("svConsentChanged", {
                    detail: {
                        analytics: value === "accepted"
                    }
                })
            );
        }

        document
            .getElementById("sv-cookie-accept")
            .addEventListener("click", function () {
                updateConsent("accepted");
            });

        document
            .getElementById("sv-cookie-reject")
            .addEventListener("click", function () {
                updateConsent("rejected");
            });

        if (preferencesButton) {
    preferencesButton.addEventListener("click", function (event) {
        event.preventDefault();
        banner.hidden = false;
    });
}
    
            }
        );

        const savedConsent = getConsent();

        if (
            savedConsent === "accepted" ||
            savedConsent === "rejected"
        ) {
            banner.hidden = true;
          
        } else {
            banner.hidden = false;
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeConsent
        );
    } else {
        initializeConsent();
    }

})();
