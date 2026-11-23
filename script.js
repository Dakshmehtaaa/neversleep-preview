// Mobile Nav Toggle
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => navMenu.classList.toggle("open"));
  navMenu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navMenu.classList.remove("open"))
  );
}

// Interactive Royalty Estimator (Exact Brochure v24 Slabs)
const slider = document.getElementById("salesSlider");
const salesVal = document.getElementById("salesVal");
const royaltyOut = document.getElementById("royaltyOut");
const royaltyNote = document.getElementById("royaltyNote");
const grossOut = document.getElementById("grossOut");

function updateCalc() {
  if (!slider) return;
  const lakhs = parseFloat(slider.value);
  const salesRs = lakhs * 100000;
  salesVal.textContent = `₹${lakhs.toFixed(1)} Lakhs`;

  let royalty = 0;
  let note = "0% — Free up to ₹6L sales/mo";
  if (lakhs <= 6) {
    royalty = 0;
    note = "0% — ₹0 royalty up to ₹6L/mo";
  } else if (lakhs <= 10) {
    royalty = Math.round(salesRs * 0.03);
    note = "3% slab (₹6L – ₹10L monthly sales)";
  } else {
    royalty = Math.round(30000 + (salesRs - 1000000) * 0.01);
    note = "₹30,000 + 1% above ₹10L monthly sales";
  }

  royaltyOut.textContent = royalty === 0 ? "₹0" : `₹${royalty.toLocaleString("en-IN")}`;
  royaltyNote.textContent = note;
  grossOut.textContent = `₹${((salesRs * 0.305) / 100000).toFixed(2)}L`;
}

if (slider) {
  slider.addEventListener("input", updateCalc);
  updateCalc();
}

// Franchise Application -> Direct Pre-filled WhatsApp Message to Harsh
const form = document.getElementById("franchiseForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const lines = [
      "Hi Harsh, I'm applying for a Never Sleep 24x7 Franchise:",
      `• Name: ${d.get("name") || ""}`,
      `• Phone: ${d.get("phone") || ""}`,
      `• City & Area: ${d.get("city") || ""}`,
      `• Space Status: ${d.get("space") || ""}`,
      d.get("notes") ? `• Notes: ${d.get("notes")}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/919255570777?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  });
}
