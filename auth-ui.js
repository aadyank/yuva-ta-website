(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var api = window.YUVA_TA_AUTH_API;
    if (!api || !api.isAuthenticated()) return;

    var navList = document.querySelector(".site-nav ul");
    if (!navList || document.querySelector(".auth-nav-item")) return;

    var li = document.createElement("li");
    li.className = "auth-nav-item";

    var who = document.createElement("span");
    who.className = "auth-user";
    var fn = api.getFirstName && api.getFirstName();
    who.textContent = fn ? "Hi, " + fn : "Hi";

    var out = document.createElement("button");
    out.type = "button";
    out.className = "auth-logout btn btn-ghost";
    out.textContent = "Log out";
    out.addEventListener("click", function () {
      api.logout();
      window.location.href = "login.html";
    });

    li.appendChild(who);
    li.appendChild(out);
    navList.appendChild(li);
  });
})();
