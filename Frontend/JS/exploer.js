// Explore Forge button

const exploreForge = document.querySelector(".explorebtn");

exploreForge.addEventListener("click", function() {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
});