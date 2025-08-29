// Smooth scrolling
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(e.target.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

// Contact form (demo)
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  alert("Thanks! Your message has been sent.");
  e.target.reset();
});

// Typed.js effect
new Typed("#typed", {
  strings: ["Badhya Naik", "passionate in Frontend Development."],
  typeSpeed: 80,
  backSpeed: 50,
  backDelay: 1500,
  loop: true
});
