const form = document.getElementById("myForm");
const popup = document.getElementById("popup");
const button = document.getElementById("submitBtn");

function showError(message) {
    popup.innerText = message;
    popup.style.display = "block";

    setTimeout(() => {
        popup.style.display = "none";
    }, 3000);
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value.trim();

    button.disabled = true;
    button.innerText = "Checking...";

    setTimeout(() => {

        // Name validation
        if(name.length < 3) {
            showError("Name must be at least 3 characters long");
            resetButton();
            return;
        }

        // Email validation
        if(!email.includes("@")) {
            showError("Enter a valid email address");
            resetButton();
            return;
        }

        // Phone validation (10 digits only)
        const phoneRegex = /^[0-9]{10}$/;
        if(!phoneRegex.test(phone)) {
            showError("Phone number must be exactly 10 digits");
            resetButton();
            return;
        }

        // Password validation
        if(password.length < 6) {
            showError("Password must be at least 6 characters");
            resetButton();
            return;
        }

        alert("Form Submitted Successfully ✅");
        form.reset();
        resetButton();

    }, 800);
});

function resetButton() {
    button.disabled = false;
    button.innerText = "Submit";
}
