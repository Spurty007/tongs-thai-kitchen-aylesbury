const inquiryForms = document.querySelectorAll(".inquiry-form");

inquiryForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const isClassInquiry = form.dataset.inquiryType === "cooking-class";
    const subjectType = isClassInquiry ? "Cooking class" : "Booking";
    const groupLabel = isClassInquiry ? "Number of learners" : "Number of guests";
    const noteLabel = isClassInquiry ? "What you'd like to learn" : "Note for the chef";
    const subject = `${subjectType} inquiry from ${formData.get("name")}`;
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Preferred date: ${formData.get("date")}`,
      `${groupLabel}: ${formData.get("guests")}`,
      `${noteLabel}: ${formData.get("notes") || "None"}`,
    ].join("\n");
    const emailUrl = `mailto:bettsp520@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const formStatus = form.querySelector(".form-status");

    formStatus.textContent = "Your email app should open with the inquiry. Send the email to complete your request.";
    window.location.href = emailUrl;
  });
});
