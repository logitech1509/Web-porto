// ===== Navbar scroll effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

// ===== Hamburger menu =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});
// Close menu when link clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ===== Scroll Reveal =====
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate skill bars when their section is visible
      const fills = entry.target.querySelectorAll('.fill');
      fills.forEach(f => f.style.width = f.dataset.level + '%');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

// Animate skill bars separately (in case .skill itself has no .fill nested via reveal trigger)
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.fill');
      if (fill) fill.style.width = fill.dataset.level + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill').forEach(s => skillObserver.observe(s));

// ===== Modal Popup =====
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalIcon = document.getElementById('modalIcon');
const modalClose = document.getElementById('modalClose');
const modalCloseBtn = document.getElementById('modalCloseBtn');

function openModal(type, projectName) {
  if (type === 'demo') {
    modalIcon.textContent = '👀';
    modalTitle.textContent = 'Demo Belum Tersedia';
    modalText.textContent = `Demo untuk proyek "${projectName}" sedang dalam persiapan. Nantikan update-nya!`;
  } else {
    modalIcon.textContent = '💻';
    modalTitle.textContent = 'Repositori Belum Tersedia';
    modalText.textContent = `Kode untuk proyek "${projectName}" belum diunggah ke GitHub. Nantikan update-nya!`;
  }
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

document.querySelectorAll('.modal-trigger').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.type, btn.dataset.project));
});

modalClose.addEventListener('click', closeModal);
modalCloseBtn.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay.classList.contains('active')) closeModal();
});

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  if(document.body.classList.contains("light-mode")) {
    themeToggle.innerHTML = "☀️";
  } else {
    themeToggle.innerHTML = "🌙";
  }
});



// TYPING EFFECT
const text =
  "Bersemangat menciptakan solusi digital yang elegan, futuristik, dan interaktif.";

let i = 0;

function typing() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 50);
  }
}

typing();

// SCROLL PROGRESS
window.addEventListener("scroll", () => {
  let scroll =
    (window.scrollY /
      (document.body.scrollHeight - window.innerHeight)) *
    100;

  document.getElementById("progressBar").style.width =
    scroll + "%";
});

// COUNTER
const counters = document.querySelectorAll("[data-target]");

counters.forEach(counter => {
  let update = () => {
    let target = +counter.getAttribute("data-target");
    let count = +counter.innerText;

    let increment = target / 100;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(update, 20);
    } else {
      counter.innerText = target;
    }
  };

  update();
});

// FILTER PROJECT
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {

    document
      .querySelector(".filter-btn.active")
      .classList.remove("active");

    btn.classList.add("active");

    const filter = btn.dataset.filter;

    cards.forEach(card => {
      if (
        filter === "all" ||
        card.dataset.category === filter
      ) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// TOAST FORM
const form = document.querySelector(".contact-form");

form.addEventListener("submit", e => {
  e.preventDefault();

  const toast = document.getElementById("toast");

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);

  form.reset();
});

// MUSIC
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicToggle");

let playing = false;

musicBtn.addEventListener("click", () => {
  if (!playing) {
    music.play();
    musicBtn.innerHTML = "⏸";
  } else {
    music.pause();
    musicBtn.innerHTML = "🎵";
  }

  playing = !playing;
});

// CURSOR GLOW
const glow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", e => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
