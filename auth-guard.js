(function () {
  var path = window.location.pathname || "";
  if (path.indexOf("login.html") !== -1) return;
  if (path.indexOf("thank-you.html") !== -1) return;

  var api = window.YUVA_TA_AUTH_API;
  if (api && api.isAuthenticated()) return;

  var next = path + (window.location.search || "");
  if (!next || next === "/" || path.endsWith("/")) {
    next = "index.html";
  }
  window.location.replace("login.html?next=" + encodeURIComponent(next));
})();
