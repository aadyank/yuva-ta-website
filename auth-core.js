(function () {
  var SESSION_KEY = "yuva_ta_session";
  var ACCOUNTS_KEY = "yuva_ta_accounts_v1";
  var DAYS = 30;

  function normalizeBuiltinEntry(entry) {
    if (typeof entry === "string") {
      return { password: entry, firstName: "Member", lastName: "", dob: "" };
    }
    return {
      password: String(entry.password || ""),
      firstName: String(entry.firstName || "Member").trim() || "Member",
      lastName: String(entry.lastName || "").trim(),
      dob: String(entry.dob || "").trim(),
    };
  }

  function getBuiltinMap() {
    var raw = (window.YUVA_TA_AUTH && window.YUVA_TA_AUTH.users) || {};
    var out = {};
    Object.keys(raw).forEach(function (k) {
      var lo = k.toLowerCase();
      var n = normalizeBuiltinEntry(raw[k]);
      out[lo] = {
        username: k,
        usernameLower: lo,
        password: n.password,
        firstName: n.firstName,
        lastName: n.lastName,
        dob: n.dob,
        builtin: true,
      };
    });
    return out;
  }

  function getStoredList() {
    try {
      var j = localStorage.getItem(ACCOUNTS_KEY);
      if (!j) return [];
      var arr = JSON.parse(j);
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveStoredList(list) {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(list));
  }

  function findRecord(username) {
    var raw = String(username || "").trim();
    if (!raw) return null;
    var lo = raw.toLowerCase();
    var builtins = getBuiltinMap();
    if (builtins[lo]) return builtins[lo];
    var list = getStoredList();
    for (var i = 0; i < list.length; i++) {
      if (list[i].usernameLower === lo) return list[i];
    }
    return null;
  }

  function parseSession() {
    try {
      var s = localStorage.getItem(SESSION_KEY);
      if (!s) return null;
      var o = JSON.parse(s);
      if (!o || typeof o !== "object") return null;
      if (o.exp && Date.now() > o.exp) {
        localStorage.removeItem(SESSION_KEY);
        return null;
      }
      return o;
    } catch (e) {
      return null;
    }
  }

  function isAuthenticated() {
    return !!parseSession();
  }

  function getUser() {
    var s = parseSession();
    return s && s.user ? String(s.user) : "";
  }

  function getFirstName() {
    var s = parseSession();
    if (s && s.firstName) return String(s.firstName).trim();
    var u = getUser();
    return u ? u.charAt(0).toUpperCase() + u.slice(1) : "";
  }

  function loginWithRecord(rec) {
    if (!rec) return;
    var exp = Date.now() + DAYS * 24 * 60 * 60 * 1000;
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        user: rec.username,
        firstName: rec.firstName,
        lastName: rec.lastName,
        dob: rec.dob,
        exp: exp,
      })
    );
  }

  function login(username) {
    var rec = findRecord(username);
    if (rec) loginWithRecord(rec);
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  function validateCredentials(username, password) {
    var rec = findRecord(username);
    if (!rec) return false;
    return rec.password === String(password || "");
  }

  function register(payload) {
    var firstName = String(payload.firstName || "").trim();
    var lastName = String(payload.lastName || "").trim();
    var dob = String(payload.dob || "").trim();
    var username = String(payload.username || "").trim();
    var password = String(payload.password || "");
    var password2 = String(payload.password2 || "");

    if (firstName.length < 1 || firstName.length > 60) {
      return { ok: false, error: "Please enter a valid first name." };
    }
    if (lastName.length < 1 || lastName.length > 60) {
      return { ok: false, error: "Please enter a valid last name." };
    }
    if (!dob) {
      return { ok: false, error: "Please enter your date of birth." };
    }
    var dobDate = new Date(dob + "T12:00:00");
    if (isNaN(dobDate.getTime()) || dobDate > new Date()) {
      return { ok: false, error: "Please enter a valid date of birth." };
    }
    var ageMs = Date.now() - dobDate.getTime();
    var ageYears = ageMs / (365.25 * 24 * 60 * 60 * 1000);
    if (ageYears > 120) {
      return { ok: false, error: "Please double-check your date of birth." };
    }

    if (!/^[a-zA-Z0-9_]{3,24}$/.test(username)) {
      return {
        ok: false,
        error: "Username must be 3–24 characters (letters, numbers, underscore).",
      };
    }
    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters." };
    }
    if (password !== password2) {
      return { ok: false, error: "Passwords do not match." };
    }

    var lo = username.toLowerCase();
    if (findRecord(lo)) {
      return { ok: false, error: "That username is already taken. Try another or log in." };
    }

    var row = {
      username: username,
      usernameLower: lo,
      password: password,
      firstName: firstName,
      lastName: lastName,
      dob: dob,
      createdAt: new Date().toISOString(),
    };

    var list = getStoredList();
    list.push(row);
    saveStoredList(list);
    return { ok: true };
  }

  window.YUVA_TA_AUTH_API = {
    isAuthenticated: isAuthenticated,
    getUser: getUser,
    getFirstName: getFirstName,
    login: login,
    logout: logout,
    validateCredentials: validateCredentials,
    register: register,
    findRecord: findRecord,
    loginWithRecord: loginWithRecord,
  };
})();
