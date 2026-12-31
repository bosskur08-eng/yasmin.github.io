
/* FUNCTION TO CHANGE SECTION */

function showSection(sectionId) {

    // Hide all sections
    const sections = document.querySelectorAll("section");

    sections.forEach(function(section) {
        section.classList.remove("active");
    });

    // Show selected section
    document.getElementById(sectionId).classList.add("active");

    // Update navigation link
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + sectionId) {
            link.classList.add("active");
        }

    });

    // Update URL
    history.pushState(null, "", "#" + sectionId);

    // Close mobile navigation
    const navbar = document.getElementById("navbarNav");

    if (navbar.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navbar).hide();
    }

}


/* FUNCTION FOR BROWSER BACK AND FORWARD BUTTON */

function showSectionWithoutHistory(sectionId) {

    // Hide all sections
    document.querySelectorAll("section").forEach(function(section) {
        section.classList.remove("active");
    });

    // Show selected section
    document.getElementById(sectionId).classList.add("active");

    // Update navigation link
    document.querySelectorAll(".nav-link").forEach(function(link) {

        if (link.getAttribute("href") === "#" + sectionId) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });

}


/* FUNCTION TO CHANGE DARK MODE AND LIGHT MODE */

function changeMode() {

    document.body.classList.toggle("light-mode");

    const themeButton = document.getElementById("themeButton");

    if (document.body.classList.contains("light-mode")) {

        themeButton.innerHTML = "Dark Mode";

    } else {

        themeButton.innerHTML = "Light Mode";

    }

}


/* FUNCTION FOR COMMENT BUTTON */

function submitComment() {

    alert("Thank you for your comment!");

}


/* WHEN PAGE IS LOADED */

window.addEventListener("DOMContentLoaded", function() {

    // Get section from URL
    const sectionId = window.location.hash.replace("#", "") || "home";

    // Check whether section exists
    if (document.getElementById(sectionId)) {

        showSectionWithoutHistory(sectionId);

    } else {

        showSectionWithoutHistory("home");

    }

});


/* SUPPORT BROWSER BACK AND FORWARD BUTTON */

window.addEventListener("popstate", function() {

    const sectionId = window.location.hash.replace("#", "") || "home";

    if (document.getElementById(sectionId)) {

        showSectionWithoutHistory(sectionId);

    }

});


/* FUNCTION TO OPEN GALLERY */

function showGallery(category) {

    document.getElementById("galleryCategory").style.display = "none";

    if (category === "school") {

        document.getElementById("schoolGallery").style.display = "block";

    } else {

        document.getElementById("poliGallery").style.display = "block";

    }

}


/* FUNCTION TO BACK TO GALLERY */

function backToGallery() {

    document.getElementById("galleryCategory").style.display = "block";

    document.getElementById("schoolGallery").style.display = "none";

    document.getElementById("poliGallery").style.display = "none";

}


/* REAL TIME CLOCK AND DATE */

function updateDateTime() {

    // Get current date and time
    const now = new Date();

    // Get current time
    let time = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    // Get current date
    let date = now.toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    // Display time
    document.getElementById("realTime").innerHTML = time;

    // Display date
    document.getElementById("realDate").innerHTML = date;

}

// Update every second
updateDateTime();

setInterval(updateDateTime, 1000);


/* WELCOME POPUP */

window.addEventListener("load", function() {

    document.getElementById("welcomePopup").style.display = "flex";

});


/* CLOSE WELCOME POPUP */

function closeWelcome() {

    document.getElementById("welcomePopup").style.display = "none";

}

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function() {

    if (music.paused) {

        music.play();
        musicButton.textContent = "⏸ Pause Music";

    } else {

        music.pause();
        musicButton.textContent = "🎵 Play Music";

    }

});