// Developed by Pandurang
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let mobile = document.getElementById("mobile").value.trim();
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    // Mobile number validation
    let mobilePattern = /^[6-9]\d{9}$/;

    if (!mobilePattern.test(mobile)) {
        message.style.color = "red";
        message.innerText = "Please enter a valid 10-digit mobile number.";
        return;
    }

    if (password.length < 6) {
        message.style.color = "red";
        message.innerText = "Password must be at least 6 characters.";
        return;
    }

    message.style.color = "green";
    message.innerText = "Login successful!";

});
