// Simple smooth scroll for navigation
document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function (e) {
        if (this.getAttribute("href").startsWith("#")) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Console message (just for fun 😄)
console.log("The Monal Website Loaded 🚀");