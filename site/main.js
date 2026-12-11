// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Contact form: client-side validation only (no backend — this is a demo).
const form = document.getElementById("contact-form");
const status = form.querySelector(".form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  for (const field of form.querySelectorAll("[required]")) {
    const ok = field.value.trim() !== "" && field.checkValidity();
    field.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  }

  status.classList.remove("ok", "err");
  if (!valid) {
    status.textContent = "Please fill in all fields with a valid email.";
    status.classList.add("err");
    return;
  }

  const name = form.elements.name.value.trim();
  status.textContent = `Thanks, ${name}! We'll be in touch soon.`;
  status.classList.add("ok");
  form.reset();
});
