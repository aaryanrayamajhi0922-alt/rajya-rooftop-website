/* =========================================
   RAJYA ROOFTOP
   PROFESSIONAL WEBSITE JAVASCRIPT
   ========================================= */

"use strict";


/* =========================================
   ELEMENT SELECTORS
   ========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const menuCategories = document.querySelectorAll(".menu-category");

const galleryItems = document.querySelectorAll(".gallery-item");
const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

const currentYear = document.getElementById("currentYear");


/* =========================================
   MOBILE NAVIGATION
   ========================================= */

function closeMobileMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("active");

    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
}

function toggleMobileMenu() {
    if (!menuToggle || !navLinks) return;

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
}

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", toggleMobileMenu);

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMobileMenu);
    });

    // Close menu when clicking outside navigation
    document.addEventListener("click", function (event) {
        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMobileMenu();
        }
    });

    // Close menu with Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });

    // Reset menu when switching to desktop layout
    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
}


/* =========================================
   MENU ACCORDION
   Only one category open at a time
   ========================================= */

menuCategories.forEach(function (category) {

    category.addEventListener("toggle", function () {

        if (!category.open) return;

        menuCategories.forEach(function (otherCategory) {

            if (otherCategory !== category) {
                otherCategory.open = false;
            }

        });

    });

});


/* =========================================
   GALLERY LIGHTBOX
   Uses existing HTML lightbox
   ========================================= */

let currentImageIndex = 0;
let previousFocusedElement = null;

const imageSources = Array.from(galleryImages).map(function (image) {
    return {
        src: image.getAttribute("src"),
        alt: image.getAttribute("alt") || "Rajya Rooftop gallery photo"
    };
});

function showGalleryImage(index) {

    if (!lightboxImage || imageSources.length === 0) return;

    currentImageIndex =
        (index + imageSources.length) % imageSources.length;

    lightboxImage.src = imageSources[currentImageIndex].src;
    lightboxImage.alt = imageSources[currentImageIndex].alt;
}

function openLightbox(index) {

    if (!lightbox || !lightboxImage || imageSources.length === 0) {
        return;
    }

    previousFocusedElement = document.activeElement;

    showGalleryImage(index);

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    if (lightboxClose) {
        lightboxClose.focus();
    }
}

function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (previousFocusedElement) {
        previousFocusedElement.focus();
    }
}

function showPreviousImage() {
    showGalleryImage(currentImageIndex - 1);
}

function showNextImage() {
    showGalleryImage(currentImageIndex + 1);
}


// Open gallery images
galleryItems.forEach(function (item, index) {

    item.addEventListener("click", function () {
        openLightbox(index);
    });

});


// Lightbox buttons
if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (lightboxPrev) {
    lightboxPrev.addEventListener("click", showPreviousImage);
}

if (lightboxNext) {
    lightboxNext.addEventListener("click", showNextImage);
}


// Close when clicking the dark background
if (lightbox) {

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

}


// Keyboard controls
document.addEventListener("keydown", function (event) {

    if (!lightbox || !lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        showNextImage();
    }

    if (event.key === "ArrowLeft") {
        showPreviousImage();
    }

});


/* =========================================
   FOOTER CURRENT YEAR
   ========================================= */

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   SMOOTH SCROLL
   ========================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetElement = document.querySelector(targetId);

        if (!targetElement) return;

        event.preventDefault();

        targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* =========================================
   IMAGE ERROR HANDLING
   ========================================= */

galleryImages.forEach(function (image) {

    image.addEventListener("error", function () {
        console.error("Gallery image could not load:", image.src);
    });

});


/* =========================================
   WEBSITE INITIALIZATION
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Rajya Rooftop website initialized successfully.");

});
