const captchaValues = [
  "K7P4Q",
  "N2V8C",
  "R5M3X",
  "B9T6H",
  "D4W8J",
  "F2L7P",
  "C6Y3N",
  "H8Q5S",
  "M4Z9K",
  "P3G6V"
];

const expectedRollNumber = "27877211";
const expectedDob = "01/01/2000";
const form = document.querySelector("#lookup-form");
const captchaChallenge = document.querySelector("#captcha-challenge");
const captchaEntry = document.querySelector("#captcha-entry");
const message = document.querySelector("#form-message");
const resultDetails = document.querySelector("#result-details");

let activeCaptcha = "";

function refreshCaptcha() {
  const choices = captchaValues.filter((value) => value !== activeCaptcha);
  activeCaptcha = choices[Math.floor(Math.random() * choices.length)];
  captchaChallenge.textContent = activeCaptcha;
  captchaEntry.value = "";
}

document.querySelector("#refresh-captcha").addEventListener("click", refreshCaptcha);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  resultDetails.hidden = true;
  message.hidden = false;
  message.className = "form-message error";

  const rollNumber = form.elements.rollNumber.value.trim();
  const dob = form.elements.dob.value.trim();
  const enteredCaptcha = captchaEntry.value.trim().toUpperCase();

  if (!rollNumber || !dob || !enteredCaptcha) {
    message.textContent = "Enter the roll number, DOB, and CAPTCHA.";
    return;
  }

  if (enteredCaptcha !== activeCaptcha) {
    message.textContent = "The CAPTCHA does not match. Please try again.";
    refreshCaptcha();
    return;
  }

  if (rollNumber !== expectedRollNumber || dob !== expectedDob) {
    message.textContent = "No sample result matches those details.";
    refreshCaptcha();
    return;
  }

  message.className = "form-message success";
  message.textContent = "Fictional sample result loaded. This is not an official result.";
  resultDetails.hidden = false;
  resultDetails.scrollIntoView({ behavior: "smooth", block: "start" });
});

refreshCaptcha();
