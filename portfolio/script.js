const header=document.getElementById('header');const menuToggle=document.getElementById('menuToggle');const navLinks=document.getElementById('navLinks');document.getElementById('year').textContent=new Date().getFullYear();window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>20));menuToggle.addEventListener('click',()=>{const o=navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(o))});document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.14});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));


// Cursor personalizado: segue o mouse suavemente em dispositivos com ponteiro preciso.
const customCursor = document.getElementById("customCursor");
const cursorDot = document.getElementById("cursorDot");

if (window.matchMedia("(pointer: fine)").matches && customCursor && cursorDot) {
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  document.addEventListener("mousedown", () => customCursor.classList.add("cursor-click"));
  document.addEventListener("mouseup", () => customCursor.classList.remove("cursor-click"));

  const animateCursor = () => {
    cursorX += (mouseX - cursorX) * 0.18;
    cursorY += (mouseY - cursorY) * 0.18;
    customCursor.style.left = `${cursorX}px`;
    customCursor.style.top = `${cursorY}px`;
    requestAnimationFrame(animateCursor);
  };
  animateCursor();

  document.querySelectorAll("a, button, .tech-card, .project-card").forEach((element) => {
    element.addEventListener("mouseenter", () => customCursor.classList.add("cursor-hover"));
    element.addEventListener("mouseleave", () => customCursor.classList.remove("cursor-hover"));
  });
}

// Exit intent: exibe uma notificação quando o mouse sai pelo topo da página.
const exitModal = document.getElementById("exitModal");
const exitProjects = document.getElementById("exitProjects");
let exitShown = sessionStorage.getItem("enzoExitIntentShown") === "true";

function openExitModal() {
  if (!exitModal || exitShown) return;
  exitShown = true;
  sessionStorage.setItem("enzoExitIntentShown", "true");
  exitModal.classList.add("open");
  exitModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeExitModal() {
  if (!exitModal) return;
  exitModal.classList.remove("open");
  exitModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.addEventListener("mouseout", (event) => {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  const leavingAtTop = event.clientY <= 8;
  const leavingWindow = !event.relatedTarget && !event.toElement;
  if (leavingAtTop && leavingWindow) openExitModal();
});

document.querySelectorAll("[data-close-exit]").forEach((element) => {
  element.addEventListener("click", closeExitModal);
});

exitProjects?.addEventListener("click", closeExitModal);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeExitModal();
});


// Torna todo o card do SpinBank acessível por mouse e teclado.
document.querySelectorAll("[data-project-url]").forEach((card) => {
  const openProject = () => window.open(card.dataset.projectUrl, "_blank", "noopener,noreferrer");
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    openProject();
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject();
    }
  });
});

// ========================= V4 Optimized interactions =========================
document.body.classList.add("is-loading");

window.addEventListener("load", () => {
  window.setTimeout(() => {
    document.getElementById("pageLoader")?.classList.add("is-hidden");
    document.body.classList.remove("is-loading");
  }, 280);
}, { once: true });

const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
const sections = [...document.querySelectorAll("main section[id]")];
const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];

let scrollTicking = false;

function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

  if (scrollProgress) {
    scrollProgress.style.transform = `scaleX(${percent / 100})`;
  }

  backToTop?.classList.toggle("show", window.scrollY > 650);

  let current = "";
  for (const section of sections) {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  }

  for (const link of navAnchors) {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  }

  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    requestAnimationFrame(updateScrollUI);
    scrollTicking = true;
  }
}, { passive: true });

updateScrollUI();

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const typingRole = document.getElementById("typingRole");
const roles = ["Backend Developer", "Python Developer", "FastAPI Student"];
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;
let typingTimer;

function typeRoles() {
  if (!typingRole || document.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const word = roles[roleIndex];
  charIndex += deleting ? -1 : 1;
  typingRole.textContent = word.slice(0, charIndex);

  let delay = deleting ? 55 : 90;

  if (!deleting && charIndex === word.length) {
    deleting = true;
    delay = 1800;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 450;
  }

  typingTimer = window.setTimeout(typeRoles, delay);
}

document.addEventListener("visibilitychange", () => {
  clearTimeout(typingTimer);
  if (!document.hidden) typeRoles();
});

window.setTimeout(typeRoles, 1300);

const heroVisual = document.querySelector(".hero-visual");
const terminalCard = document.querySelector(".terminal-card");

if (
  heroVisual &&
  terminalCard &&
  window.matchMedia("(pointer:fine)").matches &&
  window.innerWidth > 1024 &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  let pointerFrame;

  heroVisual.addEventListener("pointermove", (event) => {
    if (pointerFrame) return;

    pointerFrame = requestAnimationFrame(() => {
      const rect = heroVisual.getBoundingClientRect();
      const rx = ((event.clientY - rect.top) / rect.height - 0.5) * -4;
      const ry = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
      terminalCard.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      pointerFrame = null;
    });
  });

  heroVisual.addEventListener("pointerleave", () => {
    terminalCard.style.transform = "";
  });
}

const counterObserver = new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;

    const element = entry.target;
    const target = Number(element.dataset.counter || 0);
    const started = performance.now();
    const duration = 700;

    function animate(now) {
      const progress = Math.min((now - started) / duration, 1);
      element.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
    observer.unobserve(element);
  }
}, { threshold: 0.6 });

document.querySelectorAll("[data-counter]").forEach((element) => {
  counterObserver.observe(element);
});
