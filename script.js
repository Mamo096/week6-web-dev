// script.js

document.getElementById("messageBtn").addEventListener("click", function() {
  document.getElementById("message").innerText = "Hello! 🎉 You clicked the button.";
});



const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

let counter = 0;
document.getElementById("incrementBtn").addEventListener("click", () => {
  counter++;
  document.getElementById("counter").innerText = counter;
});
document.getElementById("resetBtn").addEventListener("click", () => {
  counter = 0;
  document.getElementById("counter").innerText = counter;
});


const faqQuestions = document.querySelectorAll(".faq-question");
faqQuestions.forEach(question => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});

const form = document.getElementById("signupForm");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Stop form from submitting

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  
  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");
  let formSuccess = document.getElementById("formSuccess");

  
  nameError.innerText = "";
  emailError.innerText = "";
  passwordError.innerText = "";
  formSuccess.innerText = "";

  let valid = true;

  
  if (name === "") {
    nameError.innerText = "Name is required.";
    valid = false;
  }

  
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    emailError.innerText = "Enter a valid email address.";
    valid = false;
  }

  
  if (password.length < 6) {
    passwordError.innerText = "Password must be at least 6 characters.";
    valid = false;
  }

  
  if (valid) {
    formSuccess.innerText = "✅ Form submitted successfully!";
    form.reset();
  }
});