/* Sand Grains Residences — site behaviour */
(function () {
  "use strict";

  var WA = "256770900082";

  /* mobile navigation */
  var burger = document.querySelector(".burger");
  var mobileNav = document.querySelector(".mobile-nav");
  if (burger && mobileNav) {
    burger.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* scroll reveal */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* booking form -> WhatsApp */
  var form = document.getElementById("booking-form");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var get = function (name) {
        var el = form.elements[name];
        return el && el.value ? el.value.trim() : "";
      };
      var lines = ["Hello Sand Grains Residences, I would like to book a stay."];
      var building = get("building");
      var stay = get("stay");
      var checkin = get("checkin");
      var checkout = get("checkout");
      var name = get("name");
      var phone = get("phone");
      var guests = get("guests");
      var notes = get("notes");

      if (building) lines.push("Block: " + building);
      if (stay) lines.push("Length of stay: " + stay);
      if (checkin) lines.push("Check-in: " + checkin);
      if (checkout) lines.push("Check-out: " + checkout);
      if (guests) lines.push("Guests: " + guests);
      if (name) lines.push("Name: " + name);
      if (phone) lines.push("Phone: " + phone);
      if (notes) lines.push("Notes: " + notes);

      window.open(
        "https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")),
        "_blank",
        "noopener"
      );
    });
  }

  /* default stay dates: today + 7 days */
  var ci = document.getElementById("checkin");
  var co = document.getElementById("checkout");
  if (ci && co) {
    var pad = function (n) { return String(n).padStart(2, "0"); };
    var iso = function (d) {
      return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    };
    var today = new Date();
    var later = new Date(today.getTime() + 7 * 864e5);
    ci.min = iso(today);
    co.min = iso(today);
    ci.addEventListener("change", function () { if (ci.value) co.min = ci.value; });
  }

  /* footer year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
