/* ============================================
   SUDHARSAN K — Portfolio JavaScript
   Dark Futuristic · Matrix Green · Glassmorphism
   ============================================ */

/* ---- TYPEWRITER ---- */
const roles = [
  "Web Developer",
  "Network Engineer",
  "Prompt Engineer",
  "Flutter Developer",
  "Problem Solver",
  "AI Enthusiast"
];
let rIndex = 0, cIndex = 0, isDeleting = false;
const twEl = document.getElementById("typewriter-text");

function typewrite() {
  const current = roles[rIndex];
  if (isDeleting) {
    twEl.textContent = current.substring(0, cIndex--);
  } else {
    twEl.textContent = current.substring(0, cIndex++);
  }
  let speed = isDeleting ? 60 : 100;
  if (!isDeleting && cIndex === current.length + 1) {
    speed = 1800; isDeleting = true;
  } else if (isDeleting && cIndex < 0) {
    isDeleting = false;
    rIndex = (rIndex + 1) % roles.length;
    speed = 400;
  }
  setTimeout(typewrite, speed);
}
typewrite();

/* ---- SCROLL PROGRESS ---- */
window.addEventListener("scroll", () => {
  const scrolled = window.scrollY;
  const total = document.body.scrollHeight - window.innerHeight;
  document.getElementById("scroll-bar").style.width = (scrolled / total * 100) + "%";

  const btn = document.getElementById("back-top");
  btn.classList.toggle("show", scrolled > 400);

  const nav = document.getElementById("navbar");
  nav.style.boxShadow = scrolled > 50 ? "0 4px 32px rgba(0,0,0,0.5)" : "none";
});

/* ---- BACK TO TOP ---- */
document.getElementById("back-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---- HAMBURGER MENU ---- */
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => mobileMenu.classList.toggle("open"));
mobileMenu.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => mobileMenu.classList.remove("open"));
});

/* ---- MATRIX RAIN CANVAS ---- */
const canvas = document.getElementById("matrix-canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const chars = "01アイウエオカキクケコサシスセソ$#@%&";
const fontSize = 16;
let columns = Math.floor(canvas.width / fontSize);
let drops = Array(columns).fill(1);

window.addEventListener("resize", () => {
  columns = Math.floor(canvas.width / fontSize);
  drops = Array(columns).fill(1);
});

function drawMatrix() {
  ctx.fillStyle = "rgba(0,0,0,0.06)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ff66";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}
setInterval(drawMatrix, 50);

/* ---- SCROLL REVEAL ---- */
const revealEls = document.querySelectorAll(
  "section, .about-card, .skill-tag, .project-card, .timeline-item, .cert-card, .contact-card, .section-heading"
);
revealEls.forEach(el => el.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add("visible"), i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

/* ---- ACTIVE NAV LINK ---- */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(a => a.style.color = "");
      const active = document.querySelector(`.nav-links a[href="#${section.id}"]`);
      if (active) active.style.color = "var(--m-1)";
    }
  });
});

/* ---- FOOTER YEAR ---- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---- CERT LIGHTBOX (PDF Viewer) ---- */
const certLightbox = document.getElementById("cert-lightbox");
const certLightboxFrame = document.getElementById("cert-lightbox-frame");
const certLightboxTitle = document.getElementById("cert-lightbox-title");
const certLightboxClose = document.getElementById("cert-lightbox-close");

document.querySelectorAll(".cert-card").forEach(card => {
  card.addEventListener("click", () => {
    const pdf = card.getAttribute("data-cert-pdf");
    const title = card.getAttribute("data-cert-title");
    certLightboxFrame.src = pdf;
    certLightboxTitle.textContent = title;
    certLightbox.classList.add("open");
  });
});

certLightboxClose.addEventListener("click", () => {
  certLightbox.classList.remove("open");
  certLightboxFrame.src = "";
});
certLightbox.addEventListener("click", e => {
  if (e.target === certLightbox) {
    certLightbox.classList.remove("open");
    certLightboxFrame.src = "";
  }
});

/* ---- AI CHATBOT ---- */
const aiToggle = document.getElementById("ai-toggle");
const aiWindow = document.getElementById("ai-window");
const aiClose = document.getElementById("ai-close");
const aiInput = document.getElementById("ai-input");
const aiSend = document.getElementById("ai-send");
const aiMessages = document.getElementById("ai-messages");

aiToggle.addEventListener("click", () => {
  aiWindow.classList.toggle("open");
  if (aiWindow.classList.contains("open") && aiMessages.children.length === 0) {
    addBotMsg("👋 Hi! I'm Sudharsan's AI assistant. Ask me anything about his skills, projects, or experience!");
  }
});
aiClose.addEventListener("click", () => aiWindow.classList.remove("open"));

function addBotMsg(text) {
  const div = document.createElement("div");
  div.className = "ai-msg bot";
  div.textContent = text;
  aiMessages.appendChild(div);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function addUserMsg(text) {
  const div = document.createElement("div");
  div.className = "ai-msg user";
  div.textContent = text;
  aiMessages.appendChild(div);
  aiMessages.scrollTop = aiMessages.scrollHeight;
}

function addTyping() {
  const div = document.createElement("div");
  div.className = "ai-msg bot";
  div.id = "typing-indicator";
  div.textContent = "Thinking...";
  aiMessages.appendChild(div);
  aiMessages.scrollTop = aiMessages.scrollHeight;
  return div;
}

async function sendMessage() {
  const msg = aiInput.value.trim();
  if (!msg) return;
  aiInput.value = "";
  addUserMsg(msg);
  const typing = addTyping();

  try {
    const response = await fetch("/api/gemini", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: buildPrompt(msg) })
    });

    typing.remove();

    if (!response.ok) {
      addBotMsg("Sorry, I'm having trouble connecting right now. Please try again!");
      return;
    }

    const data = await response.json();
    addBotMsg(data.response || "Sorry, I couldn't get a response.");
  } catch (err) {
    typing.remove();
    addBotMsg("Connection error. Please try again in a moment.");
  }
}

function buildPrompt(userMsg) {
  return `You are SK Assistant, an AI chatbot on Sudharsan K's portfolio website.

ABOUT SUDHARSAN:
- Full Name: Sudharsan K
- Role: Web Developer, Network Engineer, Prompt Engineer
- Education: B.E. CSE (Final Year) at Karpagam College of Engineering, Coimbatore
- Schooling: Bharani Park Matriculation HSS, Karur (Class 12); Velammal Matric HSS, Karur (Class 10)
- Email: sudharsan1242006@gmail.com
- Phone: +91 8637464634
- GitHub: github.com/sudharsan-1212
- LinkedIn: linkedin.com/in/sudharsan-k-04720a29a
- LeetCode: leetcode.com/u/n0UHYjWACI

SKILLS:
- Languages: Python, Java, JavaScript, Dart
- Frontend: HTML5, CSS3, React, Flutter
- Database: SQL, MySQL, DBMS, MongoDB
- Tools: VS Code, Figma, AWS, Power BI, Cisco Packet Tracer

PROJECTS:
1. Quiz Website — HTML, CSS, JavaScript
   Responsive quiz app with timer and auto score calculation
2. Karpagam Foodcourt — Flutter
   Mobile app with screen navigation and dynamic list rendering

CERTIFICATIONS:
- Cryptography
- Deep Learning — Cognitive Class
- Introduction to Industry 4.0 and Industrial Internet of Things (NPTEL)
- MongoDB AI Fundamentals
- Networking Basics (Cisco)
- NPTEL Certification

RULES:
- Only answer questions about Sudharsan or general tech topics
- Be helpful, friendly, and concise (max 3-4 sentences)
- If asked off-topic questions, politely redirect to Sudharsan's portfolio info

User question: ${userMsg}`;
}

aiSend.addEventListener("click", sendMessage);
aiInput.addEventListener("keydown", e => { if (e.key === "Enter") sendMessage(); });