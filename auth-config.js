/**
 * Demo accounts — NOT secure (visible in source). For production use real server auth.
 * Passwords for built-in users are plain strings here; signed-up users are stored in the browser.
 */
window.YUVA_TA_AUTH = {
  users: {
    yuva: {
      password: "guest123",
      firstName: "Yuva",
      lastName: "Demo",
      dob: "2005-06-15",
    },
    admin: {
      password: "changeme",
      firstName: "Site",
      lastName: "Admin",
      dob: "1990-01-01",
    },
  },
};
