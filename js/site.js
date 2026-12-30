(function () {
  function store() {
    return window.AWAKENED_PARENTING_STORE || null;
  }

  function productRecord(slug) {
    var config = store();
    return config && config.products ? config.products[slug] : null;
  }

  function isHttpsUrl(value) {
    return typeof value === "string" && /^https:\/\//i.test(value.trim());
  }

  function buyUrl(product) {
    if (!product) {
      return null;
    }
    if (isHttpsUrl(product.stripePaymentLink)) {
      return product.stripePaymentLink.trim();
    }
    if (product.status === "available" && isHttpsUrl(product.url)) {
      return product.url.trim();
    }
    return null;
  }

  function applyBuyButtons() {
    document.querySelectorAll("[data-buy-product]").forEach(function (slot) {
      var slug = slot.getAttribute("data-buy-product");
      var product = productRecord(slug);
      var url = buyUrl(product);
      var waitlistHref = slot.getAttribute("data-waitlist-href") || "join/";
      slot.innerHTML = "";

      if (url) {
        var buy = document.createElement("a");
        buy.className = "button";
        buy.href = url;
        buy.rel = "noopener noreferrer";
        buy.textContent = slot.getAttribute("data-buy-label") || "Buy";
        if (!buy.textContent || buy.textContent === "Buy") {
          buy.textContent = "Buy the workbook";
        }
        slot.appendChild(buy);
        return;
      }

      var badge = document.createElement("p");
      badge.className = "badge";
      badge.textContent = "Coming soon";
      slot.appendChild(badge);

      var note = document.createElement("p");
      note.className = "meta";
      note.textContent = "Checkout for this offer is not open yet.";
      slot.appendChild(note);

      var wait = document.createElement("a");
      wait.className = "button button-secondary";
      wait.href = waitlistHref;
      wait.textContent = "Join the waitlist";
      slot.appendChild(wait);
    });
  }

  function applyGuideSlot() {
    var config = store();
    document.querySelectorAll("[data-guide-slot]").forEach(function (slot) {
      var file = config && config.freeGuide ? config.freeGuide.file : null;
      slot.innerHTML = "";
      if (isHttpsUrl(file) || (typeof file === "string" && file.trim() && file.indexOf("://") === -1)) {
        var link = document.createElement("a");
        link.className = "button";
        link.href = file;
        link.setAttribute("download", "");
        link.textContent = "Download the free guide (PDF)";
        slot.appendChild(link);
        return;
      }
      var pending = document.createElement("p");
      pending.textContent =
        "The free Five-Minute Connection Rituals guide is not posted here yet. A download will appear in this slot when the finished file is ready.";
      slot.appendChild(pending);
    });
  }

  function field(name, label, type, required) {
    var wrap = document.createElement("p");
    wrap.className = "form-field";
    var lab = document.createElement("label");
    lab.setAttribute("for", name);
    lab.textContent = label + (required ? " *" : "");
    var input = type === "textarea" ? document.createElement("textarea") : document.createElement("input");
    input.id = name;
    input.name = name;
    if (type !== "textarea") {
      input.type = type;
    } else {
      input.rows = 6;
    }
    if (required) {
      input.required = true;
    }
    wrap.appendChild(lab);
    wrap.appendChild(input);
    return wrap;
  }

  function renderForm(slot, endpoint, kind) {
    slot.innerHTML = "";
    var form = document.createElement("form");
    form.method = "post";
    form.action = endpoint;
    form.className = "site-form";

    if (kind === "waitlist") {
      form.appendChild(field("email", "Email address", "email", true));
      form.appendChild(field("first_name", "First name", "text", false));
    } else {
      form.appendChild(field("name", "Name", "text", true));
      form.appendChild(field("email", "Email", "email", true));
      form.appendChild(field("subject", "Subject", "text", false));
      form.appendChild(field("message", "Message", "textarea", true));
    }

    var submit = document.createElement("button");
    submit.className = "button";
    submit.type = "submit";
    submit.textContent = kind === "waitlist" ? "Join the waitlist" : "Send message";
    form.appendChild(submit);
    slot.appendChild(form);
  }

  function applyForms() {
    var config = store();
    var forms = config && config.forms ? config.forms : {};
    document.querySelectorAll("[data-form-slot]").forEach(function (slot) {
      var kind = slot.getAttribute("data-form-slot");
      var endpoint = kind === "waitlist" ? forms.waitlistEndpoint : forms.contactEndpoint;
      if (isHttpsUrl(endpoint)) {
        renderForm(slot, endpoint.trim(), kind);
        return;
      }
      slot.innerHTML = "";
      var box = document.createElement("div");
      box.className = "signup-placeholder";
      var p = document.createElement("p");
      p.textContent =
        kind === "waitlist"
          ? "The waitlist form is not connected yet, so this page does not collect an email address. Check back after a form service is added to the site config."
          : "The contact form is not connected yet, so this page does not collect a message. Use the contact details in the footer once they are published, or check back after a form service is added to the site config.";
      box.appendChild(p);
      slot.appendChild(box);
    });
  }

  function bindNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (!toggle || !nav) {
      return;
    }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function ready() {
    applyBuyButtons();
    applyGuideSlot();
    applyForms();
    bindNav();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ready);
  } else {
    ready();
  }
})();
