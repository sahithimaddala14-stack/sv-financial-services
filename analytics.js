
(function () {
    "use strict";

    const GA_ID = "G-52HF4W21MY";
    const CONSENT_KEY = "sv_cookie_consent";
    const DISABLE_KEY = "ga-disable-" + GA_ID;

    const CLEAN_URL = window.location.origin + "/";
    const PAGE_TITLE = "S V Financial Services";

    let analyticsLoaded = false;

    window[DISABLE_KEY] = true;

    function hasConsent() {
        try {
            return localStorage.getItem(CONSENT_KEY) === "accepted";
        } catch (error) {
            return false;
        }
    }

    function loadAnalytics() {

        if (!hasConsent() || analyticsLoaded) return;

        analyticsLoaded = true;
        window[DISABLE_KEY] = false;

        window.dataLayer = window.dataLayer || [];

        window.gtag = function () {
            window.dataLayer.push(arguments);
        };

        // Default privacy settings
        gtag("consent", "default", {
            analytics_storage: "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        });

        // Enable analytics only after acceptance
        gtag("consent", "update", {
            analytics_storage: "granted",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
        });

        gtag("js", new Date());

        // Global privacy configuration
        gtag("set", {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: CLEAN_URL,
            page_referrer: CLEAN_URL,
            page_title: PAGE_TITLE
        });

        // Configure Google Analytics
        gtag("config", GA_ID, {
            send_page_view: false,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: CLEAN_URL,
            page_referrer: CLEAN_URL,
            page_title: PAGE_TITLE
        });

        // Send a controlled page-view event
        gtag("event", "page_view", {
            send_to: GA_ID,
            page_location: CLEAN_URL,
            page_referrer: CLEAN_URL,
            page_title: PAGE_TITLE
        });

        // Load Google Analytics only after consent
        const script = document.createElement("script");

        script.async = true;

        script.src =
            "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;

        script.referrerPolicy = "no-referrer";

        document.head.appendChild(script);
    }

    function disableAnalytics() {

        window[DISABLE_KEY] = true;

        if (analyticsLoaded && typeof window.gtag === "function") {
            gtag("consent", "update", {
                analytics_storage: "denied",
                ad_storage: "denied",
                ad_user_data: "denied",
                ad_personalization: "denied"
            });
        }

        const hostname = window.location.hostname;
        const parts = hostname.split(".");
        const domains = [];

        for (let i = 0; i < parts.length - 1; i++) {
            domains.push(parts.slice(i).join("."));
        }

        // Remove existing Google Analytics cookies
        document.cookie.split(";").forEach(function (cookie) {

            const name = cookie.split("=")[0].trim();

            if (name === "_ga" || name.startsWith("_ga_")) {

                document.cookie =
                    name + "=; Max-Age=0; path=/; SameSite=Lax; Secure";

                domains.forEach(function (domain) {

                    document.cookie =
                        name + "=; Max-Age=0; path=/; domain=" +
                        domain + "; SameSite=Lax; Secure";

                });
            }
        });

        if (analyticsLoaded) {
            window.location.reload();
        }
    }

    // Respond to cookie preference changes
    window.addEventListener("svConsentChanged", function (event) {

        if (event.detail.analytics && hasConsent()) {
            loadAnalytics();
        } else {
            disableAnalytics();
        }

    });

    // Synchronise consent across browser tabs
    window.addEventListener("storage", function (event) {

        if (event.key === CONSENT_KEY || event.key === null) {

            if (hasConsent()) {
                loadAnalytics();
            } else {
                disableAnalytics();
            }

        }

    });

    // Check saved consent on page load
    if (hasConsent()) {
        loadAnalytics();
    } else {
        disableAnalytics();
    }

})();

