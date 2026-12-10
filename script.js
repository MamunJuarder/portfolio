// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Close mobile menu after clicking a link
document.querySelectorAll("#menu a").forEach(link =>
  link.addEventListener("click", () => document.getElementById("menu").classList.remove("open"))
);

// Contact form → delivers to your inbox via Web3Forms (free).
// 1) Get a free access key at https://web3forms.com using mamunjuarder123@gmail.com
// 2) Paste it below. Until then, the form falls back to opening the visitor's email app.
const WEB3FORMS_KEY = "";
const CONTACT_EMAIL = "mamunjuarder123@gmail.com";
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");
const sendBtn = document.getElementById("sendBtn");
function setStatus(msg, ok) { statusEl.textContent = msg; statusEl.className = "form-status " + (ok ? "ok" : "err"); }
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (!form.checkValidity()) { setStatus("Please fill in your name, a valid email and a message.", false); return; }
  const data = Object.fromEntries(new FormData(form));
  if (data.botcheck) return;
  if (!WEB3FORMS_KEY) {
    const subject = encodeURIComponent("Portfolio contact from " + data.name);
    const body = encodeURIComponent(data.message + "\n\nFrom: " + data.name + " (" + data.email + ")");
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
    return;
  }
  sendBtn.disabled = true; sendBtn.textContent = "Sending…"; setStatus("", true);
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject: "Portfolio contact from " + data.name, from_name: "Portfolio website", name: data.name, email: data.email, message: data.message })
    });
    const out = await res.json();
    if (out.success) { form.reset(); setStatus("Thanks! Your message has been sent. I'll get back to you soon.", true); }
    else throw new Error(out.message);
  } catch (err) {
    setStatus("Sorry, the message couldn't be sent. Please email " + CONTACT_EMAIL + " directly.", false);
  } finally { sendBtn.disabled = false; sendBtn.textContent = "Send message"; }
});

// ===== 3D effects =====
const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Glass header after scrolling
const header = document.querySelector(".header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Fade-in for sections' content
document.querySelectorAll(".section .container, .highlights-grid").forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
