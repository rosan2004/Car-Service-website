const slides = document.querySelector('.slides');
let boxes = document.querySelectorAll('.response-box');
const totalSlides = boxes.length;
const dotsContainer = document.querySelector('.dots');

let slideIndex = 1; // start at first real slide
let interval;

// Clone first & last slides for infinite loop
const firstClone = boxes[0].cloneNode(true);
const lastClone = boxes[totalSlides - 1].cloneNode(true);

firstClone.id = "first-clone";
lastClone.id = "last-clone";

slides.appendChild(firstClone);
slides.insertBefore(lastClone, boxes[0]);

boxes = document.querySelectorAll('.response-box');
const updatedTotal = boxes.length;

// Create dots
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("span");
  dot.classList.add("dot");
  if (i === 0) dot.classList.add("active");
  // Move to the slide represented by this dot when it is selected.
  dot.addEventListener("click", () => {
    slideIndex = i + 1; // +1 because of clone
    updateSlide(true);
    resetInterval();
  });
  dotsContainer.appendChild(dot);
}
const dots = document.querySelectorAll(".dot");

// Set initial position
slides.style.transform = `translateX(-${slideIndex * 100}%)`;

// Next & Prev
// Advance the carousel when the next control is selected.
document.querySelector('.next').addEventListener('click', () => {
  moveToNextSlide();
  resetInterval();
});

// Move the carousel backward when the previous control is selected.
document.querySelector('.prev').addEventListener('click', () => {
  moveToPrevSlide();
  resetInterval();
});

/**
 * Advances one position in the carousel unless it is already at the boundary.
 */
function moveToNextSlide() {
  if (slideIndex >= updatedTotal - 1) return;
  slideIndex++;
  updateSlide();
}

/**
 * Moves back one position in the carousel unless it is already at the boundary.
 */
function moveToPrevSlide() {
  if (slideIndex <= 0) return;
  slideIndex--;
  updateSlide();
}

/**
 * Applies the current slide position and refreshes the active slide and dots.
 * @param {boolean} skipTransition Whether to move without a CSS transition.
 */
function updateSlide(skipTransition = false) {
  if (!skipTransition) {
    slides.style.transition = "transform 0.6s ease-in-out";
  } else {
    slides.style.transition = "none";
  }
  slides.style.transform = `translateX(-${slideIndex * 100}%)`;

  // Update active class after transition
  // Update slide highlighting after the current movement has started.
  setTimeout(() => {
    // Clear the previous highlight and activate the current slide.
    boxes.forEach(box => box.classList.remove("active"));
    boxes[slideIndex].classList.add("active");
    animateStars();
    updateDots();
  }, 100);
}

// Reposition the carousel without animation when it reaches a cloned slide.
slides.addEventListener('transitionend', () => {
  if (boxes[slideIndex].id === "first-clone") {
    slides.style.transition = "none";
    slideIndex = 1;
    slides.style.transform = `translateX(-${slideIndex * 100}%)`;
  }
  if (boxes[slideIndex].id === "last-clone") {
    slides.style.transition = "none";
    slideIndex = totalSlides;
    slides.style.transform = `translateX(-${slideIndex * 100}%)`;
  }
});

/**
 * Marks the dot corresponding to the current non-cloned review as active.
 */
function updateDots() {
  // Clear the old selection before marking the current dot.
  dots.forEach(dot => dot.classList.remove("active"));
  let current = slideIndex - 1;
  if (slideIndex === 0) current = totalSlides - 1;
  if (slideIndex === updatedTotal - 1) current = 0;
  dots[current].classList.add("active");
}

// Star Glow
/**
 * Restarts the glow animation on checked stars in the reviews section.
 */
function animateStars() {
  // Restart the glow animation on each checked review star.
  document.querySelectorAll('.reviews .fa-star.checked').forEach(star => {
    star.style.animation = "none";
    void star.offsetWidth;
    star.style.animation = "glow 0.5s forwards";
  });
}

// Auto-slide every 5s
/**
 * Starts the timer that advances the review carousel every five seconds.
 */
function startAutoSlide() {
  interval = setInterval(moveToNextSlide, 5000);
}

/**
 * Restarts the automatic slide timer after a user-initiated navigation.
 */
function resetInterval() {
  clearInterval(interval);
  startAutoSlide();
}

// Start
boxes[slideIndex].classList.add("active");
animateStars();
updateDots();
startAutoSlide();
