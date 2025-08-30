// pricing-toggle.js
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("billingToggle"); // Toggle input
  const prices = document.querySelectorAll(".pricing-card .price"); // All price elements
  const labels = document.querySelectorAll(".toggle-label"); // Monthly / Yearly labels

  // Store original prices for both plans (could also be done via data-* attributes)
  const planPrices = [
    { monthly: "$0/mo", yearly: "$0/yr" },
    { monthly: "$14.99/mo", yearly: "$143.99/yr" }, // 20% off yearly
    { monthly: "$29.99/mo", yearly: "$287.99/yr" }
  ];

  toggle.addEventListener("change", function () {
    prices.forEach((price, index) => {
      price.textContent = this.checked
        ? planPrices[index].yearly
        : planPrices[index].monthly;
    });

    // Update label highlighting
    labels[0].classList.toggle("active", !this.checked); // Monthly active when unchecked
    labels[1].classList.toggle("active", this.checked);  // Yearly active when checked
  });
});
