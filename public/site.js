const darkModeButton = document.getElementById("darkMode");
const storageKey = "aidan-website-theme";
const emailLink = document.getElementById("contact-email");
const content = window.siteContent || {};

function setText(id, value) {
  const element = document.getElementById(id);
  if (element && value) {
    element.textContent = value;
  }
}

function renderParagraphs(id, paragraphs) {
  const container = document.getElementById(id);
  if (!container || !Array.isArray(paragraphs)) {
    return;
  }

  container.innerHTML = paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("");
}

function renderCards(id, cards, headingTag) {
  const container = document.getElementById(id);
  if (!container || !Array.isArray(cards)) {
    return;
  }

  container.innerHTML = cards
    .map(
      (card) => `
        <article class="info-card">
          <${headingTag}>${card.title}</${headingTag}>
          <p>${card.body}</p>
        </article>
      `
    )
    .join("");
}

function renderPublications(id, publications) {
  const container = document.getElementById(id);
  if (!container || !Array.isArray(publications)) {
    return;
  }

  container.innerHTML = publications
    .map(
      (publication) => `
        <article class="publication">
          <p>${publication}</p>
        </article>
      `
    )
    .join("");
}

function renderPageContent() {
  setText("home-hero-body", content.home?.heroBody);
  renderParagraphs("home-about-content", content.home?.about);
  renderCards("home-glance-cards", content.home?.glanceCards, "h3");

  renderParagraphs("research-intro-content", content.research?.intro);
  renderParagraphs("research-ecohydrology-content", content.research?.ecohydrology);
  renderParagraphs("research-geochem-content", content.research?.geochemicalCycles);
  renderParagraphs("research-land-content", content.research?.landAtmosphere);
  renderPublications("research-publications", content.research?.publications);

  renderParagraphs("tutoring-intro-content", content.tutoring?.intro);
  renderCards("tutoring-topics", content.tutoring?.topics, "h4");
  renderParagraphs("tutoring-contact-content", content.tutoring?.contact);
}

function applyTheme(theme) {
  document.body.classList.toggle("dark-mode", theme === "dark");
}

const storedTheme = window.localStorage.getItem(storageKey);
if (storedTheme === "dark" || storedTheme === "light") {
  applyTheme(storedTheme);
}

renderPageContent();

if (darkModeButton) {
  darkModeButton.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    applyTheme(nextTheme);
    window.localStorage.setItem(storageKey, nextTheme);
  });
}

if (emailLink) {
  const user = "amatthews";
  const domain = "g.harvard.edu";
  const email = `${user}@${domain}`;
  emailLink.href = `mailto:${email}`;
  emailLink.textContent = email;
}
