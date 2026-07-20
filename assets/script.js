
const header = document.querySelector(".header");
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

window.addEventListener("scroll", () => {
  header?.classList.toggle("scrolled", window.scrollY > 20);
});

toggle?.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".menu a").forEach(link => {
  link.addEventListener("click", () => {
    menu?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const element = entry.target;
    const target = Number(element.dataset.counter || 0);
    const duration = 1200;
    const start = performance.now();

    function animate(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(target * (1 - Math.pow(1 - progress, 3)));
      element.textContent = value + (target === 31 || target === 96 ? "%" : "");
      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
    counterObserver.unobserve(element);
  });
}, { threshold: .5 });

document.querySelectorAll("[data-counter]").forEach(counter => counterObserver.observe(counter));

const form = document.getElementById("premiumForm");

form?.addEventListener("submit", event => {
  event.preventDefault();

  const data = new FormData(form);

  const message =
`Olá! Gostaria de conversar sobre uma possível consultoria.

Nome: ${data.get("nome")}
Cargo: ${data.get("cargo")}
Empresa: ${data.get("empresa")}
Telefone: ${data.get("telefone")}
E-mail: ${data.get("email")}
Desafio: ${data.get("desafio")}

Contexto:
${data.get("contexto")}`;

  window.open(`https://wa.me/5585999999999?text=${encodeURIComponent(message)}`, "_blank");
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
