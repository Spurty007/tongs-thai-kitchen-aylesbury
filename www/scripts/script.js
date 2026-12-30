const mobileSectionQuery = window.matchMedia("(max-width: 600px)");
const contentSections = Array.from(document.querySelectorAll("main > section"));
const sectionLinks = document.querySelectorAll(
  ".site-header a[href^='#'], .site-footer a[href^='#'], .menu-section a[href^='#']",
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
  const hashSection = hashTarget?.closest("main > section");
  const initialSection = contentSections.includes(hashSection)
    ? hashSection
    : document.getElementById("home");
  setActiveMobileSection(initialSection);
  if (hashTarget && hashTarget !== initialSection) {
    hashTarget.scrollIntoView({ block: "start" });
  } else {
    window.scrollTo(0, 0);
  }
}

sectionLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.getElementById(link.hash.slice(1));
    const targetSection = target?.closest("main > section");
    if (!mobileSectionQuery.matches || !contentSections.includes(targetSection)) {
      return;
    }

    event.preventDefault();
    if (window.location.hash !== link.hash) {
      window.history.pushState(null, "", link.hash);
    }
    setActiveMobileSection(targetSection);
    if (target === targetSection) {
      window.scrollTo(0, 0);
    } else {
      target.scrollIntoView({ block: "start" });
    }

    const focusTarget = target === targetSection
      ? target.querySelector("h1, h2")
      : target;
    focusTarget?.focus({ preventScroll: true });
  });
});

mobileSectionQuery.addEventListener("change", syncMobileSections);
window.addEventListener("popstate", syncMobileSections);
window.addEventListener("hashchange", syncMobileSections);
syncMobileSections();

document.querySelectorAll(".dish-card img[data-placeholder-src]").forEach((image) => {
  image.addEventListener("error", () => {
    const placeholderSrc = image.dataset.placeholderSrc;
    const photoLink = image.closest(".dish-photo-link");
    photoLink?.setAttribute("href", placeholderSrc);
    photoLink?.setAttribute(
      "aria-label",
      `View full-size placeholder for ${image.alt}`,
    );
    image.removeAttribute("data-placeholder-src");
    image.src = placeholderSrc;
  }, { once: true });
});

const dishLightbox = document.getElementById("dish-lightbox");
const dishLightboxImage = dishLightbox.querySelector(".dish-lightbox-image");
const dishLightboxCaption = dishLightbox.querySelector(".dish-lightbox-caption");
const dishLightboxClose = dishLightbox.querySelector(".dish-lightbox-close");
let dishLightboxOpener = null;

function closeDishLightbox() {
  dishLightbox.hidden = true;
  document.body.classList.remove("dish-lightbox-open");
  dishLightboxImage.removeAttribute("src");
  dishLightboxOpener?.focus();
  dishLightboxOpener = null;
}

document.querySelectorAll(".dish-photo-link").forEach((link) => {
  link.removeAttribute("target");
  link.removeAttribute("rel");

  link.addEventListener("click", (event) => {
    event.preventDefault();
    const card = link.closest(".dish-card");
    const thumbnail = card.querySelector("img");
    dishLightboxOpener = link;
    dishLightboxImage.alt = thumbnail.alt;
    dishLightboxImage.src = link.getAttribute("href");
    dishLightboxCaption.textContent =
      card.querySelector("h3")?.textContent.trim() || thumbnail.alt;
    dishLightbox.hidden = false;
    document.body.classList.add("dish-lightbox-open");
    dishLightboxClose.focus();

    dishLightboxImage.onerror = () => {
      dishLightboxImage.onerror = null;
      dishLightboxImage.src =
        thumbnail.dataset.placeholderSrc || thumbnail.src;
    };
  });
});

dishLightboxClose.addEventListener("click", closeDishLightbox);
dishLightbox.addEventListener("click", (event) => {
  if (event.target === dishLightbox) {
    closeDishLightbox();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !dishLightbox.hidden) {
    closeDishLightbox();
  }
});

const inquiryForms = document.querySelectorAll(".inquiry-form");

inquiryForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formStatus = form.querySelector(".form-status");
    const formData = new FormData(form);
    const isClassInquiry = form.dataset.inquiryType === "cooking-class";
    const isCateringInquiry = form.dataset.inquiryType === "catering";
    const subject = isClassInquiry
      ? "Cooking class inquiry"
      : isCateringInquiry
        ? "Catering inquiry"
        : "Meal booking inquiry";
    const body = [
      `Name: ${formData.get("name")}`,
      `Email: ${formData.get("email")}`,
      `Mobile number: ${formData.get("mobile") || "Not provided"}`,
      `${isCateringInquiry ? "Event date" : "Preferred date"}: ${formData.get("date")}`,
      `${isClassInquiry ? "Number of learners" : "Number of guests"}: ${formData.get("guests")}`,
      "",
      "Note:",
      formData.get("notes") || "None",
    ].join("\n");

    formStatus.textContent =
      "Your email app will open with the inquiry details ready to send.";
    window.location.href =
      `mailto:tongs.thai.kitchen.aylesbury@gmail.com` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
  });
});
