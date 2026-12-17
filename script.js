const openBtn = document.getElementById("openBtn");
const envelope = document.getElementById("envelope");
const coupleSection = document.getElementById("couple");

openBtn.addEventListener("click", function () {

    if (envelope.classList.contains("open")) return;

    envelope.classList.add("open");

    openBtn.disabled = true;
    openBtn.innerText = "OPENING YOUR INVITATION...";

    setTimeout(() => {

        coupleSection.classList.add("show");

        coupleSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        openBtn.innerText = "INVITATION OPENED";

    }, 2800);

});

// GRAND WEDDING INVITATION

const grandOpenBtn = document.getElementById("grandOpenBtn");

const grandEnvelope = document.getElementById("grandEnvelope");

grandOpenBtn.addEventListener("click", function () {

    if (grandEnvelope.classList.contains("open")) return;

    grandEnvelope.classList.add("open");

    grandOpenBtn.disabled = true;

    grandOpenBtn.innerText = "OPENING YOUR INVITATION...";

    setTimeout(() => {

        grandOpenBtn.innerText = "INVITATION OPENED";

    }, 2200);

});

// SCROLL REVEAL ANIMATION
const revealItems = document.querySelectorAll(
    ".family-card, .event-card"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

revealItems.forEach((item) => {
    revealObserver.observe(item);
});

// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// WEDDING PHOTO LIGHTBOX

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

galleryImages.forEach((img) => {
    img.addEventListener("click", function () {
        lightboxImage.src = this.src;
        lightbox.classList.add("active");
    });
});

lightboxClose.addEventListener("click", function () {
    lightbox.classList.remove("active");
});

lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }
});

// ACTIVE NAVIGATION HIGHLIGHT

const navLinks = document.querySelectorAll(".wedding-nav a");

const navSections = document.querySelectorAll(
    "#home, #couple, #loveStory, #families, #events, #venue, #invitation, #gallery"
);

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            navLinks.forEach((link) => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, {
    threshold: 0.3
});

navSections.forEach((section) => {
    navObserver.observe(section);
});

// WEDDING COUNTDOWN TIMER

const weddingDate = new Date("February 27, 2027 00:00:00").getTime();

const countdownTimer = setInterval(function () {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        clearInterval(countdownTimer);

        document.querySelector(".countdown-container").innerHTML =
            "<h2>শুভ বিবাহ! The Big Day is Here! ❤️</h2>";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

}, 1000);

// WEDDING WEBSITE LOADING SCREEN
window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("loadingScreen").classList.add("hide");
    }, 2000);
});