(function () {
  "use strict";
  if (window.__srpRecruitmentGoalsInstalled) return;
  window.__srpRecruitmentGoalsInstalled = true;

  var COUNTER_ID = 114132098;
  var CONSENT_KEY = "srp_analytics_consent_v1";

  function analyticsAllowed() {
    try {
      return window.__srpMetrikaStarted === true &&
        typeof window.ym === "function" &&
        window.localStorage.getItem(CONSENT_KEY) === "accepted";
    } catch (error) {
      return false;
    }
  }

  function goalForHref(href) {
    if (!href) return null;
    if (/^tel:/i.test(href)) return "srp_phone_click";
    var url;
    try {
      url = new URL(href, window.location.href);
    } catch (error) {
      return null;
    }
    if (url.origin === window.location.origin &&
        (url.pathname === "/" || url.pathname === "/index.html") &&
        url.hash === "#join") {
      return "srp_trial_click";
    }
    if ((url.protocol === "https:" || url.protocol === "http:") &&
        (url.hostname === "vk.com" || url.hostname === "vk.ru" ||
         url.hostname === "www.vk.com" || url.hostname === "www.vk.ru") &&
        url.pathname.replace(/\/+$/, "").toLowerCase() === "/srpkids") {
      return "srp_vk_click";
    }
    return null;
  }

  document.addEventListener("click", function (event) {
    if (!analyticsAllowed()) return;
    var target = event.target;
    if (!target || !target.closest) return;
    var link = target.closest("a[href]");
    var goal = link && goalForHref(link.getAttribute("href"));
    if (goal) window.ym(COUNTER_ID, "reachGoal", goal);
  });
})();
