

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

let slideInterval;

function showSlide(n) {
    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Handle wrapping
    currentSlide = n;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;

    // Show current slide and dot
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function changeSlide(n) {
    showSlide(currentSlide + n);
    resetTimer();
}

function goToSlide(n) {
    showSlide(n);
    resetTimer();
}

function resetTimer() {
    // Clear the existing timer
    clearInterval(slideInterval);
    // Start a new timer
    startTimer();
}

function startTimer() {
    // Change slide every 5 seconds
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 10000);
}

// Start the automatic slideshow
startTimer();

// Pause slideshow when hovering over the slider
document.querySelector('.slider-container').addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

// Resume slideshow when mouse leaves the slider
document.querySelector('.slider-container').addEventListener('mouseleave', () => {
    startTimer();
});
