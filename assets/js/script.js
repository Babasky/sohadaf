// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// Language and country switcher functionality
document.addEventListener("DOMContentLoaded", function () {
  // This would be replaced with actual language/country switching logic
  const languageDropdown = document.getElementById("languageDropdown");
  const countryDropdown = document.getElementById("countryDropdown");

  // Example: Change flag icon based on selected language
  const languageItems = document.querySelectorAll(
    "#languageDropdown + .dropdown-menu .dropdown-item"
  );
  languageItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      const text = this.textContent.trim();
      languageDropdown.innerHTML = `<i class="fas fa-language me-1"></i> ${text}`;
    });
  });

  // Example: Change flag icon based on selected country
  const countryItems = document.querySelectorAll(
    "#countryDropdown + .dropdown-menu .dropdown-item"
  );
  countryItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      const icon = this.querySelector("i").cloneNode(true);
      const text = this.textContent.trim();
      countryDropdown.innerHTML = "";
      countryDropdown.appendChild(icon);
      countryDropdown.appendChild(
        document.createTextNode(" " + text.replace(/^[^ ]+ /, ""))
      );
    });
  });
});
