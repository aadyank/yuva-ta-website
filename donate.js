(function () {
  var cfg = window.YUVA_TA_DONATE || {};
  var paypalEmail = (cfg.paypalEmail || "").trim();
  var contactEmail = (cfg.contactEmail || "hello@yuva-ta.org").trim();
  var org = cfg.organizationName || "YUVA-TA";

  function formatMoney(n) {
    var x = Number(n);
    if (!isFinite(x) || x <= 0) return "0";
    return x % 1 === 0 ? String(Math.round(x)) : String(Math.round(x * 100) / 100);
  }

  function mailtoUrl(amount, impactSummary) {
    var subject = encodeURIComponent(org + " donation — $" + formatMoney(amount));
    var body = encodeURIComponent(
      "Hello " +
        org +
        ",\n\n" +
        "I would like to make a gift of $" +
        formatMoney(amount) +
        ".\n\n" +
        "Intended impact (from your website): " +
        impactSummary +
        "\n\n" +
        "Please reply with the best way to complete my donation (check, Zelle, PayPal, etc.).\n\n" +
        "Thank you,\n"
    );
    return "mailto:" + contactEmail + "?subject=" + subject + "&body=" + body;
  }

  function paypalUrl(amount, itemName) {
    var params = new URLSearchParams();
    params.set("cmd", "_donations");
    params.set("business", paypalEmail);
    params.set("item_name", itemName);
    params.set("currency_code", "USD");
    params.set("amount", formatMoney(amount));
    return "https://www.paypal.com/cgi-bin/webscr?" + params.toString();
  }

  function donate(amount, impactSummary) {
    var itemName = org + " — " + impactSummary.slice(0, 120);
    if (paypalEmail) {
      window.open(paypalUrl(amount, itemName), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailtoUrl(amount, impactSummary);
    }
  }

  function bindAmountButtons() {
    document.querySelectorAll("[data-donate-amount]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var amount = Number.parseFloat(btn.getAttribute("data-donate-amount"));
        var impact = btn.getAttribute("data-donate-impact") || "General program support";
        donate(amount, impact);
      });
    });
  }

  function bindCustom() {
    var input = document.getElementById("donate-custom-amount");
    var note = document.getElementById("donate-custom-note");
    var go = document.getElementById("donate-custom-submit");
    if (!input || !go) return;

    go.addEventListener("click", function () {
      var raw = input.value.replace(/,/g, "").trim();
      var amount = Number.parseFloat(raw);
      if (!isFinite(amount) || amount < 5) {
        input.focus();
        input.setCustomValidity("Enter an amount of at least $5.");
        input.reportValidity();
        return;
      }
      input.setCustomValidity("");
      var extra = (note && note.value.trim()) || "Donor-directed support where the need is greatest.";
      donate(amount, extra);
    });
  }

  function bindRoutingHint() {
    var el = document.getElementById("donate-routing-hint");
    if (!el) return;
    if (paypalEmail) {
      el.textContent =
        "You will complete checkout on PayPal in a new tab. YUVA-TA receives your gift minus any standard PayPal processing fees.";
    } else {
      el.textContent =
        "Payments open your email with a donation request to " +
        contactEmail +
        ". Add your PayPal email in donate-config.js to enable one-click PayPal instead.";
    }
  }

  bindAmountButtons();
  bindCustom();
  bindRoutingHint();
})();
