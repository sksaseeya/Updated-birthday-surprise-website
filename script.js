/* PASSWORD CHECK */

function unlockWebsite() {

    const password = document.getElementById("site-password").value;

    if (password === "Nuthaisasee") {

        document.getElementById("password-screen").style.display = "none";

    } else {

        document.getElementById("password-error").textContent =
            "Wrong password! Try again ❤️";

    }

}


/* ALLOW ENTER KEY */

document.addEventListener("DOMContentLoaded", function () {

    const input = document.getElementById("site-password");

    input.addEventListener("keypress", function (event) {

        if (event.key === "Enter") {

            unlockWebsite();

        }

    });

});


/* PAGE NAVIGATION */

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(function (page) {

        page.classList.add("hidden");

    });

    document.getElementById(pageId).classList.remove("hidden");

}


/* PAGE 1 TO PAGE 2 */

function startJourney() {

    showPage("journeyPage");

}


/* PAGE 2 TO PAGE 3 */

function showLetter() {

    showPage("letterPage");

}


/* PAGE 3 TO PAGE 4 */

function openLetter() {

    showPage("messagePage");

}


/* PAGE 4 TO PAGE 5 */

function finalWelcome() {

    showPage("finalPage");

}