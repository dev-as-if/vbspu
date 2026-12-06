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
const expectedDob = "2002-01-04";
const form = document.querySelector("#lookup-form");
const captchaChallenge = document.querySelector("#captcha-challenge");
const captchaEntry = document.querySelector("#captcha-entry");
const message = document.querySelector("#form-message");
const resultDetails = document.querySelector("#result-details");
const selectedSemesterType = new URLSearchParams(window.location.search).get("SemesterType");
const selectedSession = new URLSearchParams(window.location.search).get("Session");
const supportsSampleLookup =
  selectedSemesterType === "Even" && selectedSession === "2025-26";
const courseSession = document.querySelector("#course-session");

courseSession.textContent = `Result Session ${selectedSession || "—"}`;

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

  if (
    !supportsSampleLookup ||
    rollNumber !== expectedRollNumber ||
    dob !== expectedDob
  ) {
    message.textContent = "Result not found for the selected semester and entered details.";
    refreshCaptcha();
    return;
  }

  message.className = "form-message success";
  message.textContent = "Result loaded. This is an official result.";
  resultDetails.hidden = false;
  resultDetails.scrollIntoView({ behavior: "smooth", block: "start" });
});

refreshCaptcha();
