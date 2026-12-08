const mobileSectionQuery = window.matchMedia("(max-width: 600px)");
const contentSections = Array.from(document.querySelectorAll("main > section"));
const sectionLinks = document.querySelectorAll(
  ".site-header a[href^='#'], .site-footer a[href^='#']",
);

function setActiveMobileSection(section) {
  document.body.classList.add("mobile-section-mode");
  contentSections.forEach((contentSection) => {
    contentSection.classList.toggle("is-active", contentSection === section);
  });

  document.querySelectorAll(".site-header .site-nav a[href^='#']").forEach((link) => {
    if (link.hash === `#${section.id}`) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  document.querySelectorAll(".wordmark[href^='#']").forEach((link) => {
    if (section.id === "home") {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function syncMobileSections() {
  if (!mobileSectionQuery.matches) {
    document.body.classList.remove("mobile-section-mode");
    contentSections.forEach((section) => section.classList.remove("is-active"));
    document.querySelectorAll(
      ".site-header .site-nav a[aria-current='page'], .wordmark[aria-current='page']",
    ).forEach((element) => {
      element.removeAttribute("aria-current");
    });
    return;
  }

  const hashTarget = document.getElementById(window.location.hash.slice(1));
  const initialSection = contentSections.includes(hashTarget)
    ? hashTarget
    : document.getElementById("home");
  setActiveMobileSection(initialSection);
  window.scrollTo(0, 0);
}

sectionLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.getElementById(link.hash.slice(1));
    if (!mobileSectionQuery.matches || !contentSections.includes(target)) {
      return;
    }

    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(null, "", link.hash);
    }
    setActiveMobileSection(target);
    window.scrollTo(0, 0);

    const heading = target.querySelector("h1, h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  });
});

mobileSectionQuery.addEventListener("change", syncMobileSections);
window.addEventListener("popstate", syncMobileSections);
window.addEventListener("hashchange", syncMobileSections);
syncMobileSections();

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
