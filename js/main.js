"use strict";

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");

if (toggle && nav) {
  const mobile = window.matchMedia("(max-width: 760px)");
  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    toggle.textContent = open ? "×" : "☰";
  };

  document.documentElement.classList.add("js");
  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.querySelectorAll("a, button").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener("change", () => setOpen(false));
}

// Keep the navigation CAR button and the native garage disclosure in sync.
// A second press closes the exact same car. The summary also works without JS.
const carButton = document.querySelector("#nav-car-toggle");
const garageDetails = document.querySelector("#garage-details");
const garageSection = document.querySelector("#cars");

if (carButton && garageDetails && garageSection) {
  const syncCar = () => {
    carButton.setAttribute("aria-expanded", String(garageDetails.open));
  };
  syncCar();
  garageDetails.addEventListener("toggle", syncCar);
  carButton.addEventListener("click", () => {
    garageDetails.open = !garageDetails.open;
    syncCar();
    if (garageDetails.open) {
      garageSection.scrollIntoView({ block: "start" });
    }
  });
}
