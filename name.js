// script.js

// Alert when page loads
window.onload = function () {
  alert("Welcome to the CSK Match Highlight page!");
};

// Toggle caption visibility when button clicked
const toggleBtn = document.getElementById("toggleBtn");
const caption = document.getElementById("caption");

toggleBtn.addEventListener("click", function () {
  if (caption.style.display === "none") {
    caption.style.display = "block";
    toggleBtn.textContent = "Hide Caption";
  } else {
    caption.style.display = "none";
    toggleBtn.textContent = "Show Caption";
  }
});
