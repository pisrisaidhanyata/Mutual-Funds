

/* Highlight active navigation link */
const links = document.querySelectorAll(".link a");

links.forEach(link => {
    if (link.href === window.location.href) {
        link.style.textDecoration = "underline";
    }
});

/* Get Started button click */
const getStartedBtn = document.querySelector(".btn");

if (getStartedBtn) {
    getStartedBtn.addEventListener("click", () => {
        alert("Welcome to FundScope! Please login to continue.");
    });
}

/* Simple page load message (optional) */
window.addEventListener("load", () => {
    console.log("FundScope page loaded successfully");
});
