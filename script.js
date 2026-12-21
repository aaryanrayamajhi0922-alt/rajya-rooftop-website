
/* =========================================
   RAJYA ROOFTOP
   Website JavaScript
   ========================================= */


/* =========================================
   MOBILE NAVIGATION
   ========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    // Open and close mobile navigation
    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close navigation after clicking a link
    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =========================================
   MENU ACCORDION
   ========================================= */

// Allow only one menu category to remain open
const menuCategories = document.querySelectorAll(".menu-category");

menuCategories.forEach(function (category) {

    category.addEventListener("toggle", function () {

        if (category.open) {

            menuCategories.forEach(function (otherCategory) {

                if (otherCategory !== category) {
                    otherCategory.open = false;
                }

            });

        }

    });

});


/* =========================================
   GALLERY LIGHTBOX
   ========================================= */

// Create the lightbox automatically
const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.createElement("div");

lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close image">×</button>
    <button class="lightbox-prev" aria-label="Previous image">‹</button>
    <img class="lightbox-image" src="" alt="Rajya Rooftop gallery image">
    <button class="lightbox-next" aria-label="Next image">›</button>
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const closeButton = lightbox.querySelector(".lightbox-close");
const previousButton = lightbox.querySelector(".lightbox-prev");
const nextButton = lightbox.querySelector(".lightbox-next");

let currentImageIndex = 0;

const imageSources = Array.from(galleryImages).map(function (image) {
    return {
        src: image.src,
        alt: image.alt
    };
});

function showGalleryImage(index) {

    if (imageSources.length === 0) return;

    currentImageIndex =
        (index + imageSources.length) % imageSources.length;

    lightboxImage.src = imageSources[currentImageIndex].src;
    lightboxImage.alt = imageSources[currentImageIndex].alt;

}

function openLightbox(index) {

    showGalleryImage(index);

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";

}

function closeLightbox() {

    lightbox.classList.remove("active");
    document.body.style.overflow = "";

}

galleryImages.forEach(function (image, index) {

    image.style.cursor = "pointer";

    image.addEventListener("click", function () {

        openLightbox(index);

    });

});

closeButton.addEventListener("click", closeLightbox);

previousButton.addEventListener("click", function () {

    showGalleryImage(currentImageIndex - 1);

});

nextButton.addEventListener("click", function () {

    showGalleryImage(currentImageIndex + 1);

});

// Close lightbox when clicking outside the image
lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

// Keyboard controls
document.addEventListener("keydown", function (event) {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        showGalleryImage(currentImageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showGalleryImage(currentImageIndex - 1);
    }

});


/* =========================================
   FOOTER CURRENT YEAR
   ========================================= */

const footerCopyright = document.querySelector(".footer-bottom p");

if (footerCopyright) {

    footerCopyright.textContent =
        `© ${new Date().getFullYear()} Rajya Rooftop. All Rights Reserved.`;

}


/* =========================================
   SMOOTH SCROLL
   ========================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================
   WEBSITE READY
   ========================================= */

console.log("Rajya Rooftop website is ready!");
