// TOGGLE MENU
function toggleMenu() {
    let menu = document.getElementById("nav-menu");

    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
    }
}

// FORM VALIDATION
document.getElementById("contactForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    let error = document.getElementById("error");

    if (name === "" || email === "" || message === "") {
        error.style.color = "red";
        error.textContent = "Please fill all fields!";
    } else {
        error.style.color = "green";
        error.textContent = "Message sent successfully!";
    }
});