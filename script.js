// Select elements
const wrapper = document.querySelector(".wrapper");
const loginLink = document.querySelector(".login-link");
const registerLink = document.querySelector(".register-link");
const btnPopup = document.querySelector(".btnlogin-popup");
const iconClose = document.querySelector(".icon-close");

// Switch to Register form
registerLink.addEventListener("click", () => {
  wrapper.classList.add("active");
});

// back to Login form
loginLink.addEventListener("click", () => {
  wrapper.classList.remove("active");
});

// Show popup when "Login" button is clicked
btnPopup.addEventListener("click", () => {
  wrapper.classList.add("popup-active");
});

// Close popup when "X" is clicked
iconClose.addEventListener("click", () => {
  wrapper.classList.remove("popup-active");
  wrapper.classList.remove("active"); // reset to login
});
