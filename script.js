// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    
    const form = document.querySelector("#signup-form");
    const usernameInput = document.querySelector("#username");
    const emailInput = document.querySelector("#email");
    const passwordInput = document.querySelector("#password");
    const termsBox = document.querySelector("#terms");

    const usernameError = document.querySelector("#error-username");
    const emailError = document.querySelector("#error-email");
    const passwordError = document.querySelector("#error-password");
    const termsError = document.querySelector("#error-terms");

    const galleryThumbs = document.querySelectorAll(".thumb");
    const caption = document.querySelector("#image-caption");

    [usernameInput, emailInput, passwordInput].forEach(input => {
        input.addEventListener("focus", () => input.style.backgroundColor = "#fffae0");
        input.addEventListener("blur", () => input.style.backgroundColor = "white");
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // stop page reload
        let isValid = true;

        if (usernameInput.value.trim() === "") {
            usernameError.textContent = "Username is required";
            usernameError.style.display = "block";
            usernameInput.classList.add("error-border");
            isValid = false;
        } else {
            usernameError.textContent = "";
            usernameError.style.display = "none";
            usernameInput.classList.remove("error-border");
        }

        const emailValue = emailInput.value.trim();
        if (emailValue === "" || !emailValue.includes("@") || !emailValue.includes(".")) {
            emailError.textContent = "Enter a valid email address";
            emailError.style.display = "block";
            emailInput.classList.add("error-border");
            isValid = false;
        } else {
            emailError.textContent = "";
            emailError.style.display = "none";
            emailInput.classList.remove("error-border");
        }

        if (passwordInput.value.length < 8) {
            passwordError.textContent = "Password must be at least 8 characters";
            passwordError.style.display = "block";
            passwordInput.classList.add("error-border");
            isValid = false;
        } else {
            passwordError.textContent = "";
            passwordError.style.display = "none";
            passwordInput.classList.remove("error-border");
        }

        if (!termsBox.checked) {
            termsError.textContent = "You must accept the terms";
            termsError.style.display = "block";
            termsBox.classList.add("error-border");
            isValid = false;
        } else {
            termsError.textContent = "";
            termsError.style.display = "none";
            termsBox.classList.remove("error-border");
        }

        if (isValid) {
            // For now, just log success
            console.log("Form submitted successfully!");
            // You could also show an alert or insert a message on the page
        }
    });

    galleryThumbs.forEach(thumb => {

        // Click event
        thumb.addEventListener("click", () => {
            // Remove expanded from all
            galleryThumbs.forEach(t => t.classList.remove("expanded"));
            // Expand clicked
            thumb.classList.add("expanded");
            // Update caption
            caption.textContent = `You selected: ${thumb.dataset.city}`;
        });

        // Keyboard support (Enter key)
        thumb.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                thumb.click();
            }
        });
    });

});
