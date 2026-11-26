/* =========================================================
   WORK PAGE - opens a work in a big window (the "lightbox")
   ========================================================= */

// We grab the HTML elements we need once, at the start
const lightbox = document.getElementById("lightbox");
const content = document.getElementById("lightbox-content");
const counter = document.getElementById("lightbox-counter");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

// For carousels: the list of slides and the one we are looking at
let slides = [];
let currentSlide = 0;


/* ---------- Open the lightbox ---------- */
function showLightbox() {
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden"; // stops the page from scrolling behind
}

/* ---------- One image ---------- */
function openImage(src) {
  slides = [];
  content.innerHTML = '<img src="' + src + '" alt="">';
  hideArrows();
  showLightbox();
}

/* ---------- One video ---------- */
function openVideo(src) {
  slides = [];
  content.innerHTML = '<video src="' + src + '" controls autoplay></video>';
  hideArrows();
  showLightbox();
}

/* ---------- A carousel (several images) ---------- */
function openCarousel(images) {
  slides = images;
  currentSlide = 0;
  prevBtn.style.display = "block";
  nextBtn.style.display = "block";
  showSlide();
  showLightbox();
}

function showSlide() {
  content.innerHTML = '<img src="' + slides[currentSlide] + '" alt="">';
  counter.textContent = (currentSlide + 1) + " / " + slides.length;
}

// direction is -1 (previous) or 1 (next)
function changeSlide(direction) {
  currentSlide = currentSlide + direction;

  // loop around: after the last slide we go back to the first one
  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }
  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  showSlide();
}

function hideArrows() {
  prevBtn.style.display = "none";
  nextBtn.style.display = "none";
  counter.textContent = "";
}


/* ---------- Close the lightbox ---------- */
function closeLightbox() {
  lightbox.classList.remove("open");
  content.innerHTML = ""; // removing the video also stops it
  document.body.style.overflow = "";
}

// Close only if we click on the dark background (not on the image itself)
function closeOnBackground(event) {
  if (event.target === lightbox) {
    closeLightbox();
  }
}


/* ---------- Keyboard: Escape to close, arrows to change slide ---------- */
document.addEventListener("keydown", function (event) {
  if (!lightbox.classList.contains("open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }
  if (event.key === "ArrowLeft" && slides.length > 0) {
    changeSlide(-1);
  }
  if (event.key === "ArrowRight" && slides.length > 0) {
    changeSlide(1);
  }
});
