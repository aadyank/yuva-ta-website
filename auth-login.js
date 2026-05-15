(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var loginForm = document.getElementById("login-form");
    var signupForm = document.getElementById("signup-form");
    var err = document.getElementById("login-error");
    var signupErr = document.getElementById("signup-error");
    var ok = document.getElementById("signup-success");
    var api = window.YUVA_TA_AUTH_API;
    if (!api) return;

    function safeNext(raw) {
      if (!raw) return "index.html";
      var n = String(raw);
      if (n.indexOf("://") !== -1) return "index.html";
      if (n.indexOf("..") !== -1) return "index.html";
      if (n.length > 200) return "index.html";
      return n;
    }

    function clearErrors() {
      if (err) {
        err.textContent = "";
        err.hidden = true;
      }
      if (signupErr) {
        signupErr.textContent = "";
        signupErr.hidden = true;
      }
    }

    function showLoginError(msg) {
      if (err) {
        err.textContent = msg;
        err.hidden = false;
      }
    }

    function showSignupError(msg) {
      if (signupErr) {
        signupErr.textContent = msg;
        signupErr.hidden = false;
      }
    }

    var tabLogin = document.getElementById("tab-login");
    var tabSignup = document.getElementById("tab-signup");
    var panelLogin = document.getElementById("panel-login");
    var panelSignup = document.getElementById("panel-signup");

    function activateTab(which) {
      var loginActive = which === "login";
      if (tabLogin) {
        tabLogin.classList.toggle("login-tab-active", loginActive);
        tabLogin.setAttribute("aria-selected", loginActive ? "true" : "false");
      }
      if (tabSignup) {
        tabSignup.classList.toggle("login-tab-active", !loginActive);
        tabSignup.setAttribute("aria-selected", loginActive ? "false" : "true");
      }
      if (panelLogin) {
        panelLogin.hidden = !loginActive;
        panelLogin.classList.toggle("login-panel-active", loginActive);
      }
      if (panelSignup) {
        panelSignup.hidden = loginActive;
        panelSignup.classList.toggle("login-panel-active", !loginActive);
      }
      clearErrors();
      if (ok) ok.hidden = true;
    }

    if (tabLogin && tabSignup) {
      tabLogin.addEventListener("click", function () {
        activateTab("login");
      });
      tabSignup.addEventListener("click", function () {
        activateTab("signup");
      });
    }

    if (loginForm) {
      loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        clearErrors();
        if (ok) ok.hidden = true;

        var u = document.getElementById("login-user");
        var p = document.getElementById("login-pass");
        var user = u && u.value;
        var pass = p && p.value;

        if (!api.validateCredentials(user, pass)) {
          showLoginError("Incorrect username or password.");
          return;
        }

        api.login(String(user).trim());

        var params = new URLSearchParams(window.location.search);
        window.location.href = safeNext(params.get("next"));
      });
    }

    if (signupForm) {
      signupForm.addEventListener("submit", function (e) {
        e.preventDefault();
        clearErrors();
        if (ok) ok.hidden = true;

        var res = api.register({
          firstName: document.getElementById("su-first") && document.getElementById("su-first").value,
          lastName: document.getElementById("su-last") && document.getElementById("su-last").value,
          dob: document.getElementById("su-dob") && document.getElementById("su-dob").value,
          username: document.getElementById("su-user") && document.getElementById("su-user").value,
          password: document.getElementById("su-pass") && document.getElementById("su-pass").value,
          password2: document.getElementById("su-pass2") && document.getElementById("su-pass2").value,
        });

        if (!res.ok) {
          showSignupError(res.error || "Could not create account.");
          return;
        }

        if (ok) {
          ok.textContent =
            "Account saved on this device. You can log in now with your new username and password.";
          ok.hidden = false;
        }

        var lu = document.getElementById("login-user");
        var suUser = document.getElementById("su-user");
        if (lu && suUser) lu.value = suUser.value.trim();
        signupForm.reset();
        activateTab("login");
        if (lu) lu.focus();
      });
    }
  });
})();
