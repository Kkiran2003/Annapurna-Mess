// LANGUAGE TRANSLATIONS
const translations = {
    en: {
        title: "Create Account", subtitle: "Register to get started",
        fullname: "Full Name", fullnamePlaceholder: "Enter your full name",
        gender: "Gender", male: "Male", female: "Female", other: "Other",
        mobile: "Mobile Number", mobilePlaceholder: "10 digit mobile number",
        aadhaar: "Aadhaar Card Number (Optional)", aadhaarPlaceholder: "Enter 12 digit Aadhaar number",
        email: "Email Address", emailPlaceholder: "Enter your email",
        password: "Password", passwordPlaceholder: "Create password",
        confirm: "Confirm Password", confirmPlaceholder: "Confirm password",
        register: "Register", already: "Already have an account?", login: "Login"
    },
    mr: {
        title: "नवीन खाते तयार करा", subtitle: "नोंदणी करण्यासाठी माहिती भरा",
        fullname: "पूर्ण नाव", fullnamePlaceholder: "तुमचे पूर्ण नाव टाका",
        gender: "लिंग", male: "पुरुष", female: "स्त्री", other: "इतर",
        mobile: "मोबाईल नंबर", mobilePlaceholder: "१० अंकी मोबाईल नंबर",
        aadhaar: "आधार कार्ड क्रमांक (ऐच्छिक)", aadhaarPlaceholder: "१२ अंकी आधार क्रमांक टाका",
        email: "ईमेल पत्ता", emailPlaceholder: "तुमचा ईमेल टाका",
        password: "पासवर्ड", passwordPlaceholder: "पासवर्ड तयार करा",
        confirm: "पासवर्ड पुन्हा टाका", confirmPlaceholder: "पासवर्ड पुन्हा टाका",
        register: "नोंदणी करा", already: "आधीच खाते आहे?", login: "लॉगिन"
    },
    hi: {
        title: "नया खाता बनाएं", subtitle: "शुरू करने के लिए रजिस्टर करें",
        fullname: "पूरा नाम", fullnamePlaceholder: "अपना पूरा नाम दर्ज करें",
        gender: "लिंग", male: "पुरुष", female: "महिला", other: "अन्य",
        mobile: "मोबाइल नंबर", mobilePlaceholder: "10 अंकों का मोबाइल नंबर",
        aadhaar: "आधार कार्ड नंबर (वैकल्पिक)", aadhaarPlaceholder: "12 अंकों का आधार नंबर दर्ज करें",
        email: "ईमेल पता", emailPlaceholder: "अपना ईमेल दर्ज करें",
        password: "पासवर्ड", passwordPlaceholder: "पासवर्ड बनाएं",
        confirm: "पासवर्ड फिर से दर्ज करें", confirmPlaceholder: "पासवर्ड फिर से दर्ज करें",
        register: "रजिस्टर करें", already: "पहले से खाता है?", login: "लॉगिन"
    }
};

// CHANGE LANGUAGE
document.getElementById("language").addEventListener("change", function () {
    const lang = this.value;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent = translations[lang][element.dataset.i18n];
    });

    document.querySelectorAll("[data-placeholder]").forEach(element => {
        element.placeholder = translations[lang][element.dataset.placeholder];
    });
});

// REGISTER USER
document.getElementById("registerForm").addEventListener(
    "submit", async function (e) {

        e.preventDefault();

        // Get values from HTML
        const fullname = document.getElementById("fullname").value.trim();
        const mobile = document.getElementById("mobile").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        // Get selected gender
        const selectedGender =
            document.querySelector('input[name="gender"]:checked');

        // Validation
        if (!fullname) {
            alert("Please enter your full name.");
            return;
        }

        if (!selectedGender) {
            alert("Please select your gender.");
            return;
        }

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            alert("Enter a valid 10 digit mobile number.");
            return;
        }

        if (password.length < 8) {
            alert("Password must be at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        const registerButton = document.getElementById("registerBtn");
        registerButton.disabled = true;

        try {
            const userData = {
                fullname: fullname,
                gender: selectedGender.value, // "male", "female" or "other"
                mobile: mobile,
                email: email,
                password: password,
                confirmPassword: confirmPassword
            };

            const response = await fetch(
                "http://localhost:3000/api/auth/register",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(userData)
                }
            );

            const data = await response.json();

            alert(data.message);

            if (response.ok) {
                document.getElementById("registerForm").reset();
                window.location.href = "login.html";
            }

        } catch (error) {
            console.error("Registration Error:", error);
            alert("Unable to connect to server. Please try again.");

        } finally {
            registerButton.disabled = false;
        }
    }
);