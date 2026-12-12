// Scroll reveal animation using Intersection Observer
// Initialize scroll-reveal behavior once the service page is ready.
document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");

  // Activate visible elements and stop observing each after its first reveal.
  const observer = new IntersectionObserver((entries, obs) => {
    // Handle every element reported by the visibility observer.
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        obs.unobserve(entry.target); // animate once
      }
    });
  }, { threshold: 0.2 });

  reveals.forEach(reveal => observer.observe(reveal));
});
