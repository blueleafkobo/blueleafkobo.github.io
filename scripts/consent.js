(function () {
  "use strict";

  var STORAGE_KEY = "blk-cookie-consent";
  var GA_ID = "G-4QTT8FJ6RQ";
  var DISABLE_KEY = "ga-disable-" + GA_ID;
  var analyticsLoaded = false;

  function readConsent() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function writeConsent(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      // Storage unavailable; consent applies to this page view only.
    }
  }

  function loadAnalytics() {
    if (analyticsLoaded) {
      return;
    }
    analyticsLoaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID);

    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(script);
  }

  function expireCookie(name, domain) {
    var cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    if (domain) {
      cookie += "; domain=" + domain;
    }
    document.cookie = cookie;
  }

  function expireAnalyticsCookies() {
    var names = [];
    var parts = document.cookie ? document.cookie.split(";") : [];
    for (var i = 0; i < parts.length; i++) {
      var name = parts[i].split("=")[0].trim();
      if (name === "_ga" || name.indexOf("_ga_") === 0) {
        names.push(name);
      }
    }

    var hostname = window.location.hostname;
    var labels = hostname.split(".");
    var parentDomain = labels.length >= 2 ? "." + labels.slice(-2).join(".") : "";

    for (var j = 0; j < names.length; j++) {
      expireCookie(names[j], null);
      expireCookie(names[j], hostname);
      if (parentDomain) {
        expireCookie(names[j], parentDomain);
      }
    }
  }

  function removeBanner() {
    var existing = document.querySelector(".cookie-banner");
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }
  }

  function showBanner() {
    removeBanner();

    var banner = document.createElement("section");
    banner.className = "cookie-banner";
    banner.setAttribute("aria-label", "Cookie notice");

    var text = document.createElement("p");
    text.textContent =
      "This site uses Google Analytics cookies to count visits. They are only set if you accept.";

    var decline = document.createElement("button");
    decline.type = "button";
    decline.textContent = "Decline";

    var accept = document.createElement("button");
    accept.type = "button";
    accept.textContent = "Accept";

    decline.addEventListener("click", function () {
      writeConsent("declined");
      removeBanner();
      window[DISABLE_KEY] = true;
      expireAnalyticsCookies();
    });

    accept.addEventListener("click", function () {
      writeConsent("accepted");
      window[DISABLE_KEY] = false;
      loadAnalytics();
      removeBanner();
    });

    banner.appendChild(text);
    banner.appendChild(decline);
    banner.appendChild(accept);
    document.body.appendChild(banner);
  }

  function addSettingsButton() {
    var footer = document.querySelector("footer");
    if (!footer) {
      return;
    }
    var button = document.createElement("button");
    button.type = "button";
    button.className = "cookie-settings";
    button.textContent = "Cookie settings";
    button.addEventListener("click", showBanner);
    footer.appendChild(button);
  }

  function init() {
    var consent = readConsent();
    if (consent === "accepted") {
      window[DISABLE_KEY] = false;
      loadAnalytics();
    } else if (consent === "declined") {
      window[DISABLE_KEY] = true;
    } else {
      showBanner();
    }
    addSettingsButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
