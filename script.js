/* ================================================
   GOOGLE APPS SCRIPT API URL
================================================ */
const API_URL = "https://script.google.com/macros/s/AKfycbzgUrjDSSHFYfxIpSRa_P0S8I6H5wlSSCkTSItZSnaoD3G-Ma2axx3p4PzVoZI8Ibj4NQ/exechttps://script.google.com/macros/s/AKfycbzVnw7MxwuvZTDQwgopWbvKSxX2RT-NXlxbZTi8oMRx/dev";

/* ================================================
   TOAST NOTIFICATION
================================================ */
const toastEl  = document.getElementById("toast");
const toastMsg = document.getElementById("toast-msg");
let toastTimer = null;

function showToast(message, type = "success") {
    toastEl.className = "";
    toastEl.classList.add(type);

    // Swap icon based on type
    const icon = toastEl.querySelector("i");
    icon.className = type === "success"
        ? "fa-solid fa-circle-check"
        : "fa-solid fa-circle-xmark";

    toastMsg.textContent = message;
    toastEl.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 4000);
}

/* ================================================
   TYPING EFFECT
================================================ */
const words = [
    "Frontend Developer",
    "AI Enthusiast",
    "React Developer",
    "Java Programmer",
    "Problem Solver"
];

const typingEl = document.querySelector(".typing-text");
let wordIndex  = 0;
let charIndex  = 0;
let deleting   = false;

function typeEffect() {
    const current = words[wordIndex];

    if (!deleting) {
        typingEl.textContent = current.substring(0, charIndex++);
        if (charIndex > current.length) {
            deleting = true;
            setTimeout(typeEffect, 1400);
            return;
        }
    } else {
        typingEl.textContent = current.substring(0, charIndex--);
        if (charIndex < 0) {
            deleting   = false;
            wordIndex  = (wordIndex + 1) % words.length;
        }
    }
    setTimeout(typeEffect, deleting ? 45 : 95);
}

typeEffect();

/* ================================================
   CURSOR GLOW
================================================ */
const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top  = e.clientY + "px";
});

/* ================================================
   FLOATING PARTICLES
================================================ */
const particleContainer = document.querySelector(".floating-particles");

for (let i = 0; i < 55; i++) {
    const p = document.createElement("div");
    p.classList.add("particle");
    p.style.left              = Math.random() * 100 + "%";
    p.style.animationDuration = (9 + Math.random() * 13) + "s";
    p.style.animationDelay    = (Math.random() * 10) + "s";
    p.style.opacity           = (0.2 + Math.random() * 0.5).toFixed(2);
    p.style.transform         = `scale(${0.4 + Math.random() * 0.8})`;
    particleContainer.appendChild(p);
}

/* ================================================
   HERO ORB TILT
================================================ */
const orb = document.querySelector(".hero-orb");

document.addEventListener("mousemove", (e) => {
    const x = (window.innerWidth  / 2 - e.clientX) / 28;
    const y = (window.innerHeight / 2 - e.clientY) / 28;
    orb.style.transform = `rotateY(${-x}deg) rotateX(${y}deg)`;
});

/* ================================================
   THEME TOGGLE
================================================ */
const themeBtn = document.getElementById("theme-toggle");

// Restore saved theme on load
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    themeBtn.textContent = isLight ? "☀️" : "🌙";
});

/* ================================================
   NAVBAR SCROLL SHADOW
================================================ */
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 40) {
        navbar.style.boxShadow = "0 8px 40px rgba(0,0,0,.35)";
    } else {
        navbar.style.boxShadow = "none";
    }
});

/* ================================================
   CONTACT FORM — SEND TO GOOGLE SHEETS
================================================ */
const contactForm = document.getElementById("contact-form");
const submitBtn   = contactForm.querySelector("button[type='submit']");

contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
        name:      document.getElementById("name").value.trim(),
        email:     document.getElementById("email").value.trim(),
        phone:     document.getElementById("phone").value.trim(),
        message:   document.getElementById("message").value.trim(),
        timestamp: new Date().toLocaleString()
    };

    // Basic validation
    if (!payload.name || !payload.email || !payload.message) {
        showToast("Please fill in all required fields.", "error");
        return;
    }

    // Loading state
    submitBtn.disabled  = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Sending...';

    // Build form-encoded body — Apps Script reads this via e.parameter
    const formData = new URLSearchParams();
    formData.append("name",      payload.name);
    formData.append("email",     payload.email);
    formData.append("phone",     payload.phone);
    formData.append("message",   payload.message);
    formData.append("timestamp", payload.timestamp);

    try {
        // no-cors avoids preflight; Apps Script accepts form-encoded POST
        await fetch(API_URL, {
            method: "POST",
            mode:   "no-cors",
            body:   formData
        });

        showToast("Message sent successfully! I'll get back to you soon. 🎉", "success");
        contactForm.reset();
    } catch (err) {
        console.error("Form submit error:", err);
        showToast("Something went wrong. Please try again.", "error");
    } finally {
        submitBtn.disabled  = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
    }
});

/* ================================================
   ADMIN LOGIN
================================================ */
const loginBox    = document.getElementById("login-box");
const dashboard   = document.getElementById("admin-dashboard");
const loginBtn    = document.getElementById("login-btn");
const logoutBtn   = document.getElementById("logout-btn");
const responsesEl = document.getElementById("responses-container");
const countBadge  = document.getElementById("response-count");

loginBtn.addEventListener("click", handleLogin);

// Allow Enter key in password field to trigger login
document.getElementById("password").addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleLogin();
});

function handleLogin() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "admin" && password === "1234") {
        loginBox.classList.add("hidden");
        dashboard.classList.remove("hidden");
        loadResponses();
    } else {
        showToast("Invalid username or password.", "error");
        document.getElementById("password").value = "";
        document.getElementById("password").focus();
    }
}

logoutBtn.addEventListener("click", () => {
    dashboard.classList.add("hidden");
    loginBox.classList.remove("hidden");
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
});

/* ================================================
   LOAD RESPONSES — JSONP (bypasses CORS on GET)
   Apps Script supports ?callback=fnName natively.
   We inject a <script> tag; Apps Script wraps the
   JSON array in fnName(...) and the browser calls it.
================================================ */
function loadResponses() {
    responsesEl.innerHTML = `
        <div style="text-align:center;padding:40px;color:var(--text2)">
            <i class="fa-solid fa-circle-notch fa-spin"
               style="font-size:2rem;color:var(--primary);display:block;margin-bottom:14px"></i>
            <p>Loading responses...</p>
        </div>`;

    // Unique callback name to avoid collisions on repeated loads
    const cbName = "gsCallback_" + Date.now();

    // Timeout — if Apps Script doesn't respond in 10s, show error
    const timer = setTimeout(() => {
        cleanup();
        showResponseError("Request timed out. Check your Apps Script deployment.");
    }, 10000);

    // Cleanup helper — remove script tag + global callback
    function cleanup() {
        clearTimeout(timer);
        delete window[cbName];
        const old = document.getElementById("jsonp-script");
        if (old) old.remove();
    }

    // Global callback that Apps Script will call
    window[cbName] = function(data) {
        cleanup();
        renderResponses(data);
    };

    // Inject script tag
    const script = document.createElement("script");
    script.id  = "jsonp-script";
    script.src = API_URL + "?callback=" + cbName;
    script.onerror = function() {
        cleanup();
        showResponseError("Failed to reach Apps Script. Check the URL or redeploy.");
    };
    document.body.appendChild(script);
}

function renderResponses(data) {
    if (!Array.isArray(data) || data.length === 0) {
        responsesEl.innerHTML = `
            <div style="text-align:center;padding:50px;color:var(--text2)">
                <i class="fa-solid fa-inbox"
                   style="font-size:2.5rem;color:var(--primary);display:block;margin-bottom:16px"></i>
                <p>No responses yet. Submit the contact form to see entries here.</p>
            </div>`;
        countBadge.textContent = "0 messages";
        return;
    }

    countBadge.textContent = `${data.length} message${data.length !== 1 ? "s" : ""}`;
    responsesEl.innerHTML  = "";

    // Show newest first
    [...data].reverse().forEach((item) => {
        const card = document.createElement("div");
        card.className = "response-card";
        card.innerHTML = `
            <div class="response-card-header">
                <h4>
                    <i class="fa-solid fa-user" style="margin-right:8px"></i>
                    ${escapeHtml(item.name || "—")}
                </h4>
                <span class="response-timestamp">
                    <i class="fa-regular fa-clock" style="margin-right:4px"></i>
                    ${escapeHtml(item.timestamp || "No timestamp")}
                </span>
            </div>
            <p><strong>Email:</strong> ${escapeHtml(item.email || "—")}</p>
            <p><strong>Phone:</strong> ${escapeHtml(item.phone || "—")}</p>
            <div class="response-message">${escapeHtml(item.message || "—")}</div>
        `;
        responsesEl.appendChild(card);
    });
}

function showResponseError(msg) {
    responsesEl.innerHTML = `
        <div style="text-align:center;padding:40px;color:var(--text2)">
            <i class="fa-solid fa-triangle-exclamation"
               style="font-size:2rem;color:var(--pink);display:block;margin-bottom:14px"></i>
            <p>${escapeHtml(msg)}</p>
        </div>`;
    countBadge.textContent = "Error";
}

/* ================================================
   UTILITY — ESCAPE HTML (XSS PREVENTION)
================================================ */
function escapeHtml(str) {
    return String(str)
        .replace(/&/g,  "&amp;")
        .replace(/</g,  "&lt;")
        .replace(/>/g,  "&gt;")
        .replace(/"/g,  "&quot;")
        .replace(/'/g,  "&#39;");
}

/* ================================================
   SCROLL REVEAL — FADE IN SECTIONS
================================================ */
const revealTargets = document.querySelectorAll(
    ".skill-card, .project-card, .timeline-item, .experience-card, .info-card"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity   = "1";
            entry.target.style.transform = "translateY(0)";
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealTargets.forEach(el => {
    el.style.opacity   = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = "opacity .55s ease, transform .55s ease";
    revealObserver.observe(el);
});
