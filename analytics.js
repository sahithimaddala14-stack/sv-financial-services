(function () {
    "use strict";

    const GA_ID = "G-52HF4W21MY";
    const CONSENT_KEY = "sv_cookie_consent";
    const DISABLE_KEY = "ga-disable-" + GA_ID;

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

        gtag("js", new Date());

        gtag("config", GA_ID, {
            send_page_view: false,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: window.location.origin + "/",
            page_referrer: "",
            page_title: "S V Financial Services"
        });

        gtag("event", "page_view");

        const script = document.createElement("script");
        script.async = true;
        script.src =
            "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
        script.referrerPolicy = "no-referrer";

        document.head.appendChild(script);
    }

    function disableAnalytics() {
        window[DISABLE_KEY] = true;

        document.cookie.split(";").forEach(function (cookie) {
            const name = cookie.split("=")[0].trim();

            if (name === "_ga" || name.startsWith("_ga_")) {
                document.cookie =
                    name + "=; Max-Age=0; path=/; SameSite=Lax";
                document.cookie =
                    name + "=; Max-Age=0; path=/; domain=" +
                    window.location.hostname + "; SameSite=Lax";
            }
        });

        if (analyticsLoaded) {
            window.location.reload();
        }
    }

    window.addEventListener("svConsentChanged", function (event) {
        if (event.detail.analytics && hasConsent()) {
            loadAnalytics();
        } else {
            disableAnalytics();
        }
    });

    if (hasConsent()) {
        loadAnalytics();
    }
})();
