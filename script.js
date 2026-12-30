
// Agricultural Innovation Portfolio

console.log("Welcome to Benjamin's Portfolio!");

// Display the current year automatically
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML =
        `<p>© ${new Date().getFullYear()} Benjamin | Agricultural Innovation Portfolio</p>`;
}

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
