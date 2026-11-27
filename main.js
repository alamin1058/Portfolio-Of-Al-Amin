document.addEventListener("DOMContentLoaded", () => {
  // Dynamic footer year
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  // Responsive navigation
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!opened));
      nav.classList.toggle("open", !opened);
      toggle.setAttribute("aria-label", opened ? "Open navigation" : "Close navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
    }));
  }

  // Subtle reveal animation for content as it enters the viewport
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // AJAX (Fetch API): load project records from a local JSON file on the Projects page.
  const status = document.getElementById("ajax-status");
  if (status) {
    fetch("assets/data/projects.json")
      .then(response => {
        if (!response.ok) throw new Error("Could not load project data");
        return response.json();
      })
      .then(data => {
        status.textContent = `AJAX successfully loaded ${data.length} project records from the JSON data file.`;
      })
      .catch(() => {
        status.textContent = "Project details are displayed above. The optional AJAX data request could not be completed in this environment.";
      });
  }

  // Contact form: validate and prepare an email draft; no backend is claimed.
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
      const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
      const status = document.getElementById("form-note");
      if (status) status.textContent = "Opening your email application with the message prepared…";
      window.location.href = `mailto:amin23105101058@diu.edu.bd?subject=${subject}&body=${body}`;
    });
  }
});