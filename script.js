// ==================== Portfolio JavaScript ====================

// ✅ Mobile menu toggle
(function () {
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.contains("hidden");
      mobileMenu.classList.toggle("hidden");
      menuBtn.setAttribute("aria-expanded", String(isHidden));
    });
  }
})();

// ✅ Resume download handlers
(function () {
  const resumeUrl = "Assets/resume.pdf"; 
  const buttons = ["resumeTop", "resumeTopMobile", "heroCtaResume", "resumeCta"].map(
    (id) => document.getElementById(id)
  );

  buttons.forEach((btn) => {
    if (!btn) return;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (!resumeUrl || resumeUrl === "#") {
        alert("Resume link not set yet. Please check back soon.");
        return;
      }
      window.open(resumeUrl, "_blank", "noopener");
    });
  });
})();

// ✅ Contact form mailto fallback
(function () {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const message = document.getElementById("message")?.value.trim() || "";
    const to = "abdzawad00007@gmail.com";

    const subject = encodeURIComponent("Website inquiry from " + name);
    const body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
    );

    const mailtoLink = `mailto:${to}?subject=${subject}&body=${body}`;

    if (status) {
      status.textContent = "Opening your email client…";
    }
    window.location.href = mailtoLink;

    setTimeout(() => {
      if (status) {
        status.textContent =
          "If your email client didn’t open, please email me directly at " + to;
      }
    }, 2000);
  });
})();

// ✅ Year auto-update
(function () {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

// ✅ Simple smooth scroll
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      const target = document.querySelector(targetId);

      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});


// ==================== Scroll Effects ====================
class ScrollEffects {
  constructor() {
    this.ticking = false;
    this.init();
  }

  init() {
    window.addEventListener("scroll", () => {
      if (!this.ticking) {
        requestAnimationFrame(() => {
          this.handleScroll();
          this.ticking = false;
        });
        this.ticking = true;
      }
    });
  }

  handleScroll() {
    const scrolled = window.pageYOffset;
    const header = document.querySelector("header");
    if (header) {
      header.classList.toggle("scrolled", scrolled > 10);
    }
  }
}

// ==================== Form Enhancements ====================
class FormEnhancements {
  constructor() {
    this.init();
  }

  init() {
    const inputs = document.querySelectorAll(".form-input");
    inputs.forEach((input) => {
      input.addEventListener("focus", (e) => {
        e.target.parentElement.classList.add("focused");
      });
      input.addEventListener("blur", (e) => {
        const parent = e.target.parentElement;
        parent.classList.remove("focused");
        parent.classList.toggle("filled", !!e.target.value);
      });
    });
  }
}


// ==================== Init All ====================
document.addEventListener("DOMContentLoaded", () => {
  new ScrollEffects();
  new FormEnhancements();
  console.log("✅ Portfolio JavaScript initialized successfully!");
});

// ==================== Export (optional for modules) ====================
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    ScrollEffects,
    FormEnhancements,
  };
}
/***********************
  Review CRUD
***********************/

// --- data & elements ---
let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
const reviewForm = document.getElementById("reviewForm");
const reviewList = document.getElementById("reviewList");

// --- render ---
function renderReviews() {
  if (!reviewList) return;
  reviewList.innerHTML = "";

  reviews.forEach((r, i) => {
    const card = document.createElement("div");
    card.className = "p-4 bg-white rounded-lg shadow flex justify-between items-start review-card";
    card.innerHTML = `
      <div>
        <h3 class="font-semibold text-slate-800">${escapeHtml(r.name)}</h3>
        <p class="text-yellow-500">${"⭐".repeat(Number(r.rating) || 0)}</p>
        <p class="text-slate-600 mt-1">${escapeHtml(r.comment)}</p>
      </div>
    `;
    reviewList.appendChild(card);
  });
}

// --- add review ---
if (reviewForm) {
  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("clientName");
    const ratingInput = document.getElementById("clientRating");
    const commentInput = document.getElementById("clientComment");

    const name = (nameInput?.value || "").trim();
    const rating = parseInt((ratingInput?.value || "0"), 10);
    const comment = (commentInput?.value || "").trim();

    if (!name || !rating || !comment) return alert("Please fill all fields!");

    reviews.push({ name, rating, comment });
    localStorage.setItem("reviews", JSON.stringify(reviews));
    reviewForm.reset();
    renderReviews();
  });
}


// --- small helper to escape HTML to avoid injection when users type markup ---
function escapeHtml(unsafe) {
  return String(unsafe)
    .replaceAll('&', "&amp;")
    .replaceAll('<', "&lt;")
    .replaceAll('>', "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// --- init render on page load ---
document.addEventListener("DOMContentLoaded", () => {
  renderReviews();
});
