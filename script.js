// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// DARK MODE

const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// BOOKING FORM

const bookingForm = document.querySelector(".booking-form");

bookingForm.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Ride Reserved Successfully!");

  bookingForm.reset();

});