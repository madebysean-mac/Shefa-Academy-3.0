const images = [
    "images/hero/hero-slide-1.jpg",
    "images/hero/hero-slide-2.jpg",
    "images/hero/hero-slide-3.jpg",
    "images/hero/hero-slide-4.jpg",
    "images/hero/hero-slide-5.jpg",
    "images/hero/hero-slide-6.jpg",
    "images/hero/hero-slide-7.jpg",
    "images/hero/hero-slide-8.jpg",
    "images/hero/hero-slide-9.jpg",
    "images/hero/hero-slide-10.jpg"
];
const preloadedImages = images.map(function(imageUrl) {
    return new Promise(function(resolve) {
        const image = new Image();

        image.onload = resolve;
        image.onerror = resolve;

        image.src = imageUrl;
    });
});
let currentimage = 0;

let activeSlide = 0;

let isAnimating = false;

const slides = document.querySelectorAll(".slide");

slides[0].style.backgroundImage = `url("${images[0]}")`;

function changeimage(direction = 1) {

    if (isAnimating) {
        return;
    }

    isAnimating = true;

    let nextimage = currentimage + direction;

    if (nextimage >= images.length) {
        nextimage = 0;
    }

    if (nextimage < 0) {
        nextimage = images.length - 1;
    }

    let nextSlide = 1 - activeSlide;

    let currentSlide = slides[activeSlide];

    slides[nextSlide].style.backgroundImage = `url("${images[nextimage]}")`;
slides[nextSlide].style.transition = "none";

slides[nextSlide].style.transform =
    direction === 1 ? "translateX(100%)" : "translateX(-100%)";

requestAnimationFrame(function() {
    requestAnimationFrame(function() {

        slides[nextSlide].style.transition = "transform 0.8s ease-in-out";

        currentSlide.style.transform =
            direction === 1 ? "translateX(-100%)" : "translateX(100%)";

        slides[nextSlide].style.transform = "translateX(0)";

    });
});

    currentimage = nextimage;

    activeSlide = nextSlide;

    setTimeout(function() {
        isAnimating = false;
    }, 800);
}

setInterval(function() {
    changeimage(1);
}, 5000);

document.querySelector(".next-arrow").addEventListener("click", function() {
    changeimage(1);
});

document.querySelector(".prev-arrow").addEventListener("click", function() {
    changeimage(-1);
});

// SIDE MENU
const menuToggles = document.querySelectorAll(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const sideMenu = document.querySelector(".side-menu");
const menuOverlay = document.querySelector(".menu-overlay");

// OPEN MENU
menuToggles.forEach((button) => {
  button.addEventListener("click", () => {
    sideMenu.classList.add("active");
    menuOverlay.classList.add("active");
  });
});

// CLOSE MENU
function closeMenu() {
  sideMenu.classList.remove("active");
  menuOverlay.classList.remove("active");
}

menuClose.addEventListener("click", closeMenu);
menuOverlay.addEventListener("click", closeMenu);

// SUBMENU TOGGLES
const submenuToggles = document.querySelectorAll(".submenu-toggle");

submenuToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const parent = toggle.parentElement;
    const icon = toggle.querySelector(".submenu-icon");

    parent.classList.toggle("open");

    if (parent.classList.contains("open")) {
      icon.textContent = "−";
    } else {
      icon.textContent = "+";
    }
  });
});


// MAIN PAGE NAVIGATION

function hideAllPages() {
    document.getElementById("homePage").style.display = "none";
    document.getElementById("academiaPage").style.display = "none";
    document.getElementById("ourSchoolsPage").style.display = "none";
    document.getElementById("termDatesPage").style.display = "none";
    document.getElementById("facilitiesPage").style.display = "none";

    const applyPage = document.getElementById("applyOnlinePage");

    if (applyPage) {
        applyPage.style.display = "none";
    }
}

function showHome() {
    hideAllPages();
    document.getElementById("homePage").style.display = "block";

    closeMenu();
    window.scrollTo(0, 0);
}

function showAcademia() {
    hideAllPages();
    document.getElementById("academiaPage").style.display = "block";

    closeMenu();
    window.scrollTo(0, 0);
}

function showOurSchools() {
    hideAllPages();
    document.getElementById("ourSchoolsPage").style.display = "block";

    closeMenu();
    window.scrollTo(0, 0);
}

function showTermDates() {
    hideAllPages();
    document.getElementById("termDatesPage").style.display = "block";

    closeMenu();
    window.scrollTo(0, 0);
}

function showFacilities() {
    hideAllPages();
    document.getElementById("facilitiesPage").style.display = "block";

    closeMenu();
    window.scrollTo(0, 0);
}

function showApplyOnline() {
    hideAllPages();
    document.getElementById("applyOnlinePage").style.display = "block";

    closeMenu();
    window.scrollTo(0, 0);
}
// ACADEMIC STAGE SWITCHING

const stageButtons = document.querySelectorAll(".stage-button");
const stageContents = document.querySelectorAll(".stage-content");

stageButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedStage = button.dataset.stage;

        // Remove active state from all buttons
        stageButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        // Remove active state from all content panels
        stageContents.forEach(function(content) {
            content.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        // Display selected academic content
        document.getElementById(selectedStage).classList.add("active");

    });

});
//
// OUR SCHOOLS STAGE SWITCHING

const schoolButtons = document.querySelectorAll(".school-button");
const schoolContents = document.querySelectorAll(".school-content");
const schoolHero = document.querySelector(".our-schools-hero");

const earlyYearsExtra = document.querySelector(".early-years-extra");
const prepExtra = document.querySelector(".prep-extra");
const highSchoolExtra = document.querySelector(".high-school-extra");
const highSchoolCurriculumExtra =
    document.querySelector(".high-school-curriculum-extra");

const schoolGallery = document.querySelector(".school-gallery");
schoolButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const selectedSchool = button.dataset.school;
        const selectedBanner = button.dataset.banner;

        schoolButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        schoolContents.forEach(function(content) {
            content.classList.remove("active");
        });

        button.classList.add("active");

        document.getElementById(selectedSchool).classList.add("active");

        schoolHero.style.backgroundImage = `url("${selectedBanner}")`;
       // EARLY YEARS CONTENT
if (earlyYearsExtra) {
    earlyYearsExtra.style.display =
        selectedSchool === "early-school" ? "block" : "none";
}

// PREP CONTENT
if (prepExtra) {
    prepExtra.style.display =
        selectedSchool === "prep-school" ? "block" : "none";
}
// HIGH SCHOOL WHY CHOOSE PANEL
if (highSchoolExtra) {
    highSchoolExtra.style.display =
        selectedSchool === "high-school" ? "block" : "none";
}
// HIGH SCHOOL CURRICULUM
if (highSchoolCurriculumExtra) {
    highSchoolCurriculumExtra.style.display =
        selectedSchool === "high-school" ? "block" : "none";
}
// HIGH SCHOOL CURRICULUM
if (highSchoolCurriculumExtra) {
    highSchoolCurriculumExtra.style.display =
        selectedSchool === "high-school" ? "block" : "none";
}
// EARLY YEARS GALLERY
if (schoolGallery) {
    schoolGallery.style.display =
        selectedSchool === "early-school" ? "grid" : "none";
}

        if (selectedSchool === "early-school") {
            window.location.hash = "early-years";
        } else if (selectedSchool === "prep-school") {
            window.location.hash = "prep";
        } else if (selectedSchool === "high-school") {
            window.location.hash = "high-school";
        }

    });
});

// BROWSER BACK AND FORWARD BUTTONS

window.addEventListener("hashchange", function() {

    const schoolMap = {
        "#early-years": "early-school",
        "#prep": "prep-school",
        "#high-school": "high-school"
    };

    const selectedSchool = schoolMap[window.location.hash];

    if (selectedSchool) {
        const button = document.querySelector(
            `.school-button[data-school="${selectedSchool}"]`
        );

        if (button) {
            button.click();
        }
    }

});
// OPEN SCHOOL STAGE DIRECTLY FROM URL

function openSchoolFromURL() {

    const schoolMap = {
        "#early-years": "early-school",
        "#prep": "prep-school",
        "#high-school": "high-school"
    };

    const selectedSchool = schoolMap[window.location.hash];

    if (selectedSchool) {

        document.getElementById("homePage").style.display = "none";
        document.getElementById("academiaPage").style.display = "none";
        document.getElementById("ourSchoolsPage").style.display = "block";

        const button = document.querySelector(
            `.school-button[data-school="${selectedSchool}"]`
        );

        if (button) {
            button.click();
        }
    }
}
// CLEAR SCHOOL HASH WHEN WEBSITE LOADS
if (window.location.hash === "#prep" ||
    window.location.hash === "#early-years" ||
    window.location.hash === "#high-school") {
    history.replaceState(null, "", window.location.pathname);
}

