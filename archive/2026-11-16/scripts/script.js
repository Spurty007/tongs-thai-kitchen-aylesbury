const bookingForm = document.querySelector("#booking-form");
const formStatus = document.querySelector("#form-status");

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!bookingForm.reportValidity()) {
    return;
  }

  const formData = new FormData(bookingForm);
  const subject = `Booking inquiry from ${formData.get("name")}`;
  const body = [
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Preferred date: ${formData.get("date")}`,
    `Number of guests: ${formData.get("guests")}`,
    `Note for the chef: ${formData.get("notes") || "None"}`,
  ].join("\n");
  const emailUrl = `mailto:bettsp520@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formStatus.textContent = "Your email app should open with the inquiry. Send the email to complete your request.";
  window.location.href = emailUrl;
});
