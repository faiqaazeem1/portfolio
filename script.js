// Module 1: Home and Professional Identity
const homeSection = document.getElementById("home");
if (homeSection) {
  const stickyArea = homeSection.querySelector(".stage");
  const chapters = homeSection.querySelectorAll(".chapter");
  const chapterDots = homeSection.querySelectorAll(".chapter-dots button");
  const redPulse = homeSection.querySelector(".beat-ghost");
  const scrollDownButton = document.getElementById("scroll-down-button");
  const lastChapter = chapters.length - 1;
  let currentChapter = 0;

  homeSection.classList.add("live");

  const scrollableLength = () => homeSection.offsetHeight - stickyArea.offsetHeight;
  const goToChapter = number => window.scrollTo({ top: homeSection.offsetTop + (number / lastChapter) * scrollableLength(), behavior: "smooth" });

  function updateStory() {
    const scrolledShare = Math.min(1, Math.max(0, -homeSection.getBoundingClientRect().top / scrollableLength()));
    currentChapter = Math.round(scrolledShare * lastChapter);
    chapters.forEach((chapter, number) => chapter.classList.toggle("active", number === currentChapter));
    chapterDots.forEach((dot, number) => dot.classList.toggle("on", number === currentChapter));
    scrollDownButton.textContent = currentChapter === lastChapter ? "Go to About \u2193" : "Scroll down \u2193";
    redPulse.style.strokeDashoffset = -scrolledShare * 0.88;
  }

  chapterDots.forEach((dot, number) => dot.addEventListener("click", () => goToChapter(number)));
  scrollDownButton.addEventListener("click", () => {
    if (currentChapter < lastChapter) goToChapter(currentChapter + 1);
    else document.getElementById("about").scrollIntoView();
  });
  window.addEventListener("scroll", updateStory);
  window.addEventListener("resize", updateStory);
  updateStory();
  requestAnimationFrame(() => homeSection.classList.add("ready"));
}

// Module 5: Education and Learning Achievements
const timeline = document.querySelector(".timeline");
if (timeline) {
  const timelineItems = timeline.querySelectorAll("li");
  function drawTimelineLine() {
    const box = timeline.getBoundingClientRect();
    const share = (window.innerHeight * 0.75 - box.top) / box.height;
    timeline.style.setProperty("--line-share", Math.min(1, Math.max(0, share)));
    timelineItems.forEach(item => {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.75) item.classList.add("shown");
    });
  }
  window.addEventListener("scroll", drawTimelineLine);
  window.addEventListener("resize", drawTimelineLine);
  drawTimelineLine();
}

// Module 6: Project Gallery
const projectCards = document.querySelectorAll(".project");
if (projectCards.length > 0) {
  const categoryButtons = document.querySelectorAll(".filters [data-category]");
  const technologySelect = document.getElementById("tech-filter");
  let chosenCategory = "All";

  function filterProjects() {
    let visibleCount = 0;
    projectCards.forEach(card => {
      const categoryMatches = chosenCategory === "All" || card.dataset.category === chosenCategory;
      const technologyMatches = technologySelect.value === "Any" || card.dataset.tech.split(",").includes(technologySelect.value);
      card.hidden = !(categoryMatches && technologyMatches);
      if (!card.hidden) visibleCount++;
    });
    document.getElementById("project-count").textContent = "Showing " + visibleCount + " of " + projectCards.length + " projects";
    document.getElementById("no-projects").hidden = visibleCount > 0;
    categoryButtons.forEach(button => button.setAttribute("aria-pressed", button.dataset.category === chosenCategory));
  }

  categoryButtons.forEach(button => button.addEventListener("click", () => { chosenCategory = button.dataset.category; filterProjects(); }));
  technologySelect.addEventListener("change", filterProjects);
  document.getElementById("reset-filters").addEventListener("click", () => { chosenCategory = "All"; technologySelect.value = "Any"; filterProjects(); });
  filterProjects();
}

// Module 7: Project Case Studies
document.querySelectorAll("video").forEach(video => video.addEventListener("click", event => {
  const clickedControlBar = event.offsetY > video.clientHeight - 50;
  const wasPaused = video.paused;
  setTimeout(() => {
    if (!clickedControlBar && video.paused === wasPaused) wasPaused ? video.play() : video.pause();
  }, 0);
}));

// Module 11: Contact
const FORM_ACCESS_KEY = "21746080-6c91-4d91-be7c-75164b1f2457";
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  const formResult = document.getElementById("form-result");
  const myEmail = "faiqaazeem2627@gmail.com";

  const fieldRules = {
    name: text => text.length < 2 ? "Please enter your name." : "",
    email: text => text === "" ? "Please enter your email address."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text) ? "This email address does not look right. Example: name@example.com" : "",
    subject: text => text.length < 3 ? "Please write a short subject." : "",
    message: text => text.length < 10 ? "Please write a message of at least 10 characters." : ""
  };

  async function sendMessage(fields) {
    const useWeb3Forms = FORM_ACCESS_KEY !== "";
    const response = await fetch(useWeb3Forms ? "https://api.web3forms.com/submit" : "https://formsubmit.co/ajax/" + myEmail, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(useWeb3Forms ? { ...fields, access_key: FORM_ACCESS_KEY } : { ...fields, _captcha: "false", _template: "table" })
    });
    const answer = await response.json();
    if (!response.ok || String(answer.success) !== "true") throw new Error(answer.message || "the service did not accept the message");
  }

  contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    formResult.hidden = true;

    let firstWrongField = null;
    for (const fieldName in fieldRules) {
      const field = contactForm.elements[fieldName];
      const errorText = fieldRules[fieldName](field.value.trim());
      document.getElementById("error-" + fieldName).textContent = errorText;
      field.setAttribute("aria-invalid", errorText !== "");
      if (errorText && !firstWrongField) firstWrongField = field;
    }
    if (firstWrongField) { firstWrongField.focus(); return; }

    const fields = Object.fromEntries(new FormData(contactForm));
    if (fields._honey !== "") return;
    delete fields._honey;

    const sendButton = document.getElementById("send-button");
    sendButton.disabled = true;
    sendButton.textContent = "Sending...";
    try {
      await sendMessage(fields);
      formResult.className = "ok";
      formResult.textContent = "Thank you. Your message was sent.";
      contactForm.reset();
    } catch (error) {
      console.warn("Contact form: not sent. Reason:", error.message);
      const reason = error.name === "TypeError" ? "the browser blocked the request. Open the site with Live Server or the GitHub link" : error.message;
      const mailLink = "mailto:" + myEmail + "?subject=" + encodeURIComponent(fields.subject) + "&body=" + encodeURIComponent(fields.message);
      const emailLink = document.createElement("a");
      emailLink.href = mailLink;
      emailLink.textContent = "open my email app";
      formResult.className = "bad";
      formResult.textContent = "Your message was not sent (" + reason + "). Please email me directly: ";
      formResult.append(emailLink, ", or write to " + myEmail + ".");
    }
    formResult.hidden = false;
    sendButton.disabled = false;
    sendButton.textContent = "Send message";
  });
}

// Module 12: Navigation and Site Utilities
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("nav");

function setMenuOpen(isOpen) {
  menu.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}
menuButton.addEventListener("click", () => setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", event => { if (event.target.tagName === "A") setMenuOpen(false); });
document.addEventListener("keydown", event => { if (event.key === "Escape") setMenuOpen(false); });

if (homeSection) {
  const menuLinks = document.querySelectorAll("#nav a");
  const sectionWatcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) menuLinks.forEach(link => link.classList.toggle("active", link.hash === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(section => sectionWatcher.observe(section));
}

document.documentElement.classList.add("js");
function checkAddress() {
  const notFoundNotice = document.getElementById("not-found");
  if (!notFoundNotice) return;
  const sectionName = decodeURIComponent(location.hash.slice(1));
  notFoundNotice.hidden = sectionName === "" || document.getElementById(sectionName) !== null;
}
window.addEventListener("hashchange", checkAddress);
checkAddress();
