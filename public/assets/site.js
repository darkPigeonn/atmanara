(function () {
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  const header = document.getElementById("site-header");
  const syncHeader = () => {
    if (!header) return;
    const menuOpen = mobileMenu && !mobileMenu.classList.contains("hidden");
    const scrollTop = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
    header.classList.toggle("is-solid", scrollTop > 24 || menuOpen);
  };

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", String(!isHidden));
      syncHeader();
    });
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
        syncHeader();
      });
    });
  }

  window.addEventListener("scroll", syncHeader, { passive: true });
  document.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  const form = document.getElementById("consultation-form");
  const toast = document.getElementById("toast");
  const toastTitle = document.getElementById("toast-title");
  const toastDesc = document.getElementById("toast-desc");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("name").value.trim();
      const institution = document.getElementById("institution").value.trim();
      const contact = document.getElementById("contact").value.trim();
      const serviceInput = document.getElementById("service").value;
      const message = document.getElementById("message").value.trim();
      const text = [
        "Halo Atmanara, saya ingin konsultasi.",
        `Nama: ${nameInput}`,
        `Instansi: ${institution}`,
        `Kontak: ${contact}`,
        `Program: ${serviceInput}`,
        `Kebutuhan: ${message}`,
      ].join("\n");
      const wa = "https://wa.me/6285735071598?text=" + encodeURIComponent(text);

      if (toast && toastTitle && toastDesc) {
        toastTitle.textContent = `Terima kasih, ${nameInput}!`;
        toastDesc.textContent = `Permintaan program ${serviceInput} dibuka di WhatsApp.`;
        toast.classList.remove("translate-y-32", "opacity-0");
        toast.classList.add("translate-y-0", "opacity-100");
        setTimeout(() => {
          toast.classList.remove("translate-y-0", "opacity-100");
          toast.classList.add("translate-y-32", "opacity-0");
        }, 5000);
      }

      window.open(wa, "_blank", "noopener");
    });
  }

  const progress = document.getElementById("scroll-progress");
  const dots = document.querySelectorAll(".scroll-dots a");
  const tracked = new Set([...dots].map((dot) => dot.dataset.section));
  const sections = [...document.querySelectorAll("main section[id]")].filter((section) =>
    tracked.size ? tracked.has(section.id) : true
  );

  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    progress.style.width = value + "%";

    let current = sections[0]?.id;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.38) {
        current = section.id;
      }
    });
    dots.forEach((dot) => {
      dot.classList.toggle("is-active", dot.dataset.section === current);
    });
    syncHeader();
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const track = document.getElementById("team-track");
  const prevTeam = document.getElementById("team-prev");
  const nextTeam = document.getElementById("team-next");
  if (track && prevTeam && nextTeam) {
    const step = () => Math.min(320, track.clientWidth * 0.75);
    prevTeam.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    nextTeam.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  }

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  document.querySelectorAll(".team-reveal").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (canHover.matches) return;
      if (event.target.closest("a, button")) return;
      event.preventDefault();
      document.querySelectorAll(".team-reveal.is-open").forEach((open) => {
        if (open !== card) open.classList.remove("is-open");
      });
      card.classList.toggle("is-open");
    });
  });

  const revealEls = document.querySelectorAll(".reveal, .reveal-stagger");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => {
      io.observe(el);
      const box = el.getBoundingClientRect();
      if (box.top < window.innerHeight * 0.92 && box.bottom > 80) {
        el.classList.add("is-in");
      }
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }
})();
