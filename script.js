// // Entrance Animation
// document.addEventListener("DOMContentLoaded", () => {
//   const cards = document.querySelectorAll(".doctor-card");

//   cards.forEach((card, index) => {
//     card.style.opacity = "0";
//     card.style.transform = "translateY(30px)";

//     setTimeout(() => {
//       card.style.transition = "all 0.6s ease";
//       card.style.opacity = "1";
//       card.style.transform = "translateY(0)";
//     }, index * 120);
//   });
// });

// theme toggle handling
const themeToggleBtn = document.getElementById("theme-toggle");

function updateVideoSource(isDark) {
  const bgVideo = document.querySelector(".bg-video source");
  if (bgVideo) {
    bgVideo.src = isDark ? "video/DNA1.mp4" : "video/DNA2.mp4";
    const videoElement = document.querySelector(".bg-video");
    if (videoElement) {
      videoElement.load();
    }
  }
}

function applyStoredTheme() {
  const icon = themeToggleBtn ? themeToggleBtn.querySelector("i") : null;
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    if (icon) icon.classList.replace("fa-sun", "fa-moon");
    updateVideoSource(true);
  } else {
    // ensure light icon for light
    if (icon) icon.classList.replace("fa-moon", "fa-sun");
    updateVideoSource(false);
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const icon = themeToggleBtn.querySelector("i");
    const isDarkMode = document.body.classList.contains("dark");
    if (isDarkMode) {
      // dark mode active -> show moon
      icon.classList.replace("fa-sun", "fa-moon");
      localStorage.setItem("theme", "dark");
      updateVideoSource(true);
    } else {
      // light mode active -> show sun
      icon.classList.replace("fa-moon", "fa-sun");
      localStorage.setItem("theme", "light");
      updateVideoSource(false);
    }
  });
}
applyStoredTheme();

// hovered button effects
document.querySelectorAll(".preview-btn").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0,0)";
  });
});

document.querySelectorAll(".doctor-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (y / rect.height - 0.5) * 12;
    const rotateY = (x / rect.width - 0.5) * -12;

    card.style.transform = `
      scale(1.05)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
      }
    });
  },
  { threshold: 0.15 },
);

document.querySelectorAll(".doctor-card").forEach((card) => {
  observer.observe(card);
});

const sound = document.getElementById("hover-sound");
document.querySelectorAll(".doctor-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    sound.currentTime = 0;
    sound.play();
  });
});

const intro = document.querySelector(".intro-section");

// window.addEventListener("scroll", () => {
//   if (window.scrollY > 20) {
//     intro.style.background = "rgba(31, 36, 45, 0.95)";
//   } else {
//     intro.style.background = "rgba(31, 36, 45, 0.85)";
//   }
// });

// ===== Specialization Filter and Experience Sorting =====
document.addEventListener("DOMContentLoaded", () => {
  const specializationButtons = document.querySelectorAll(
    ".specialization-filters .filter-btn",
  );
  const mostExperiencedBtn = document.querySelector(
    ".specialization-filters:nth-of-type(2) .filter-btn",
  );
  const cardsWrapper = document.querySelector(".cards-wrapper");
  let allDoctors = Array.from(document.querySelectorAll(".doctor-item"));

  // Helper function to sort doctors by experience (descending)
  const sortByExperience = (doctors) => {
    return [...doctors].sort((a, b) => {
      const expA = parseInt(a.getAttribute("data-experience")) || 0;
      const expB = parseInt(b.getAttribute("data-experience")) || 0;
      return expB - expA; // Descending order (most experienced first)
    });
  };

  // Helper function to reorder cards in DOM
  const reorderCards = (doctors) => {
    cardsWrapper.innerHTML = "";
    doctors.forEach((doctor) => {
      cardsWrapper.appendChild(doctor);
    });
  };

  // Handle specialization filter buttons
  specializationButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const specialization = btn.textContent.trim();

      // Remove active state from all buttons
      specializationButtons.forEach((b) => b.classList.remove("active"));
      // Add active state to clicked button
      btn.classList.add("active");

      // Filter doctors based on specialization
      let filteredDoctors = allDoctors.filter((doctor) => {
        if (specialization === "All Specializations") {
          return true;
        }
        const doctorSpec = doctor.getAttribute("data-specialization");
        return doctorSpec.toLowerCase().includes(specialization.toLowerCase());
      });

      // Sort filtered doctors by experience in descending order
      filteredDoctors = sortByExperience(filteredDoctors);

      // Reorder cards in DOM
      reorderCards(filteredDoctors);
    });
  });

  // Handle "Most Experienced" button
  if (mostExperiencedBtn) {
    mostExperiencedBtn.addEventListener("click", () => {
      // Sort all doctors by experience (descending)
      const sortedDoctors = sortByExperience(allDoctors);

      // Reorder cards in DOM
      reorderCards(sortedDoctors);

      // Reset specialization buttons active state
      specializationButtons.forEach((b) => b.classList.remove("active"));
    });
  }
});

// ===== Scroll Animations for Why Choose Us Cards =====
const cardsContainer = document.querySelector(".cards-container");
if (cardsContainer) {
  const cards = cardsContainer.querySelectorAll(".card");

  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Animate card
          entry.target.style.opacity = "1";

          // Animate text elements
          const h2 = entry.target.querySelector("h2");
          const p = entry.target.querySelector("p");

          if (h2) {
            h2.classList.add("scroll-animate");
          }
          if (p) {
            p.classList.add("scroll-animate");
          }
        }
      });
    },
    { threshold: 0.3 },
  );

  cards.forEach((card) => {
    card.style.opacity = "0";
    scrollObserver.observe(card);
  });

  // Parallax effect on scroll
  cardsContainer.addEventListener("scroll", () => {
    cards.forEach((card, index) => {
      const rect = card.getBoundingClientRect();
      const scrollProgress =
        (window.innerHeight - rect.top) / window.innerHeight;

      // Apply parallax to text
      const h2 = card.querySelector("h2");
      const p = card.querySelector("p");

      if (scrollProgress > 0 && scrollProgress < 1) {
        const offset = scrollProgress * 20;

        if (h2) {
          h2.style.transform = `translateY(${offset - 10}px)`;
        }
        if (p) {
          p.style.transform = `translateY(${offset}px)`;
        }
      }
    });
  });
}
// ===== Dashboard image slider controls =====
const sliderEl = document.querySelector(".Dashboard-images .slider");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");
let slideIndex = 0;
if (sliderEl && prevBtn && nextBtn) {
  const totalSlides = sliderEl.children.length;
  prevBtn.addEventListener("click", () => {
    slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
    const pct = (slideIndex / totalSlides) * 100;
    sliderEl.style.transform = `translateX(-${pct}%)`;
  });
  nextBtn.addEventListener("click", () => {
    slideIndex = (slideIndex + 1) % totalSlides;
    const pct = (slideIndex / totalSlides) * 100;
    sliderEl.style.transform = `translateX(-${pct}%)`;
  });
}
