(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var site = window.YUVA_TA_SITE || {};
    var social = site.social || {};

    var map = {
      instagram: social.instagram,
      facebook: social.facebook,
      youtube: social.youtube,
    };

    document.querySelectorAll("#footer-social a[data-social]").forEach(function (a) {
      var key = a.getAttribute("data-social");
      var url = map[key];
      if (url && String(url).trim()) {
        a.href = String(url).trim();
        a.setAttribute("rel", "noopener noreferrer");
        a.setAttribute("target", "_blank");
      } else {
        a.addEventListener("click", function (e) {
          e.preventDefault();
        });
        a.setAttribute("title", "Add this link in site-config.js when ready.");
      }
    });

    var nu = site.newsletterUrl;
    var ncta = document.getElementById("newsletter-cta");
    if (ncta && nu && String(nu).trim()) {
      ncta.href = String(nu).trim();
      ncta.textContent = "Join the email list";
    }
  });
})();
