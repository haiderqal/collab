import { initTheme } from "./theme.js";

// Initialize theme
initTheme();

// Calculator functionality
const display = document.getElementById("display");
let displayValue = "0";

function updateDisplay() {
  display.textContent = displayValue;
}
updateDisplay();

// Making the buttons interactive
const buttons = document.querySelectorAll("button");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    console.log("you clicked:", button.textContent);
  });
});

// ========== DROPDOWN MENU FUNCTIONALITY ==========
const menuBtn = document.getElementById("menu-btn");
const dropdownMenu = document.getElementById("dropdown-menu");

// Toggle dropdown when calculator icon is clicked
menuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdownMenu.classList.toggle("show");
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!menuBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.classList.remove("show");
  }
});

// Handle dropdown item clicks
const dropdownItems = document.querySelectorAll(".dropdown-item");
dropdownItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    const action = item.dataset.action;

    if (action) {
      e.preventDefault();

      switch (action) {
        case "basic":
          console.log("Basic Calculator selected");
          break;
        case "scientific":
          console.log("Scientific Calculator selected");
          break;
        case "notes":
          console.log("Math Notes selected");
          break;
        case "conversion":
          console.log("Conversion Rate selected");
          break;
      }

      dropdownMenu.classList.remove("show");
    }
  });
});

// Close dropdown when pressing Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    dropdownMenu.classList.remove("show");
  }
});

// Making calculations for the calculator:
let num1 = 0;
let num2 = 0;
let op
