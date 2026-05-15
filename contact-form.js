(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var site = window.YUVA_TA_SITE || {};
    var email = (site.formSubmitEmail || "hello@yuva-ta.org").trim();
    var base = (site.publicSiteUrl || "").replace(/\/$/, "");
    var form = document.getElementById("contact-form");
    if (!form || !email) return;

    form.setAttribute("action", "https://formsubmit.co/" + encodeURIComponent(email));
    form.setAttribute("method", "POST");

    var next = document.getElementById("form-next");
    if (next && base) {
      next.value = base + "/thank-you.html";
    }
  });
})();
