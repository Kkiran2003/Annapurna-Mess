
import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

import {
    getAuth,
    RecaptchaVerifier,
    signInWithPhoneNumber,
    EmailAuthProvider,
    linkWithCredential,
    updateProfile
} from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

// 1. Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let confirmationResult = null;
let isVerified = false;

// 2. Language translations
const translations = {
    en: {
        title: "Create Account",
        subtitle: "Register to get started",
        fullname: "Full Name",
        mobile: "Mobile Number",
        sendotp: "Send OTP",
        otp: "Enter OTP",
        verify: "Verify OTP",
        aadhaar: "Aadhaar Card Number (Optional)",
        email: "Email Address",
        password: "Password",
        confirm: "Confirm Password",
        register: "Register",
        already: "Already have an account?",
        login: "Login"
    },

    mr: {
        title: "नवीन खाते तयार करा",
        subtitle: "नोंदणी करण्यासाठी माहिती भरा",
        fullname: "पूर्ण नाव",
        mobile: "मोबाईल नंबर",
        sendotp: "OTP पाठवा",
        otp: "OTP टाका",
        verify: "OTP तपासा",
        aadhaar: "आधार कार्ड क्रमांक (ऐच्छिक)",
        email: "ईमेल पत्ता",
        password: "पासवर्ड",
        confirm: "पासवर्ड पुन्हा टाका",
        register: "नोंदणी करा",
        already: "आधीच खाते आहे?",
        login: "लॉगिन"
    },

    hi: {
        title: "नया खाता बनाएं",
        subtitle: "शुरू करने के लिए रजिस्टर करें",
        fullname: "पूरा नाम",
        mobile: "मोबाइल नंबर",
        sendotp: "OTP भेजें",
        otp: "OTP दर्ज करें",
        verify: "OTP सत्यापित करें",
        aadhaar: "आधार कार्ड नंबर (वैकल्पिक)",
        email: "ईमेल पता",
        password: "पासवर्ड",
        confirm: "पासवर्ड फिर से दर्ज करें",
        register: "रजिस्टर करें",
        already: "पहले से खाता है?",
        login: "लॉगिन"
    }
};

// 3. Change language
document.getElementById("language").addEventListener(
    "change", function () {

        const lang = this.value;

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;
            element.textContent = translations[lang][key];
        });

        document.getElementById("fullname").placeholder =
            lang === "mr" ? "तुमचे पूर्ण नाव टाका" :
            lang === "hi" ? "अपना पूरा नाम दर्ज करें" :
            "Enter your full name";

        document.getElementById("mobile").placeholder =
            lang === "mr" ? "१० अंकी मोबाईल नंबर" :
            lang === "hi" ? "10 अंकों का मोबाइल नंबर" :
            "10 digit mobile number";

        document.getElementById("otp").placeholder =
            lang === "mr" ? "६ अंकी OTP टाका" :
            lang === "hi" ? "6 अंकों का OTP दर्ज करें" :
            "Enter 6 digit OTP";
    }
);

// 4. Send OTP
document.getElementById("sendOtp").addEventListener(
    "click", async () => {

        const mobile = document.getElementById("mobile").value.trim();
        const status = document.getElementById("otpStatus");

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            alert("Enter a valid 10 digit Indian mobile number.");
            return;
        }

        try {
            if (!window.recaptchaVerifier) {
                window.recaptchaVerifier = new RecaptchaVerifier(
                    auth,
                    "recaptcha-container",
                    { size: "normal" }
                );
            }

            confirmationResult = await signInWithPhoneNumber(
                auth,
                "+91" + mobile,
                window.recaptchaVerifier
            );

            status.textContent = "OTP sent successfully!";
            status.style.color = "green";

        } catch (error) {
            console.error(error);
            status.textContent = error.message;
            status.style.color = "red";

            if (window.recaptchaVerifier) {
                window.recaptchaVerifier.clear();
                window.recaptchaVerifier = null;
            }
        }
    }
);

// 5. Verify OTP
document.getElementById("verifyOtp").addEventListener(
    "click", async () => {

        const otp = document.getElementById("otp").value.trim();

        if (!confirmationResult) {
            alert("Please send OTP first.");
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            alert("Enter valid 6 digit OTP.");
            return;
        }

        try {
            await confirmationResult.confirm(otp);

            isVerified = true;

            document.getElementById("otpStatus").textContent =
                "Mobile number verified successfully!";

            document.getElementById("otpStatus").style.color = "green";

            document.getElementById("mobile").readOnly = true;
            document.getElementById("sendOtp").disabled = true;
            document.getElementById("verifyOtp").disabled = true;

        } catch (error) {
            alert("Invalid OTP. Please try again.");
            console.error(error);
        }
    }
);

// 6. Register user
document.getElementById("registerForm").addEventListener(
    "submit", async function(e) {

        e.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const aadhaar = document.getElementById("aadhaar").value.trim();

        if (!fullname) {
            alert("Please enter your full name.");
            return;
        }

        if (!isVerified || !auth.currentUser) {
            alert("Please verify your mobile number first.");
            return;
        }

        if (aadhaar && !/^\d{12}$/.test(aadhaar)) {
            alert("Enter a valid 12 digit Aadhaar number.");
            return;
        }

        if (password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        try {
            const credential = EmailAuthProvider.credential(
                email,
                password
            );

            await linkWithCredential(auth.currentUser, credential);

            await updateProfile(auth.currentUser, {
                displayName: fullname
            });

            alert("Registration successful!");

            document.getElementById("registerForm").reset();

        } catch (error) {
            console.error(error);
            alert("Registration failed: " + error.message);
        }
    }
);

import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

import {
    getAuth,
    RecaptchaVerifier,
    signInWithPhoneNumber,
    EmailAuthProvider,
    linkWithCredential,
    updateProfile
} from
"https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";

// FIREBASE CONFIGURATION
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// VARIABLES
let confirmationResult = null;
let recaptchaVerifier = null;
let isVerified = false;
let verifiedMobile = "";

// TRANSLATIONS
const translations = {

    en: {
        title: "Create Account",
        subtitle: "Register to get started",
        fullname: "Full Name",
        mobile: "Mobile Number",
        sendotp: "Send OTP",
        otp: "Enter OTP",
        verify: "Verify OTP",
        aadhaar: "Aadhaar Card Number (Optional)",
        email: "Email Address",
        password: "Password",
        confirm: "Confirm Password",
        register: "Register",
        already: "Already have an account?",
        login: "Login",

        fullnamePlaceholder: "Enter your full name",
        mobilePlaceholder: "10 digit mobile number",
        otpPlaceholder: "Enter 6 digit OTP",
        aadhaarPlaceholder: "Enter 12 digit Aadhaar number",
        emailPlaceholder: "Enter your email",
        passwordPlaceholder: "Create password",
        confirmPlaceholder: "Confirm password",

        invalidMobile: "Enter valid 10 digit mobile number.",
        otpSent: "OTP sent successfully!",
        otpFailed: "Failed to send OTP. Try again.",
        enterOtp: "Enter valid 6 digit OTP.",
        sendFirst: "Please send OTP first.",
        otpSuccess: "Mobile number verified successfully!",
        otpFailedVerify: "Invalid OTP. Please try again.",
        verifyFirst: "Please verify your mobile number first.",
        invalidAadhaar: "Enter valid 12 digit Aadhaar number.",
        invalidPassword: "Password must contain at least 8 characters.",
        passwordMismatch: "Passwords do not match.",
        success: "Registration successful!",
        registrationFailed: "Registration failed: ",
        mobileChanged: "Mobile number changed. Please verify again."
    },

    mr: {
        title: "नवीन खाते तयार करा",
        subtitle: "नोंदणी करण्यासाठी माहिती भरा",
        fullname: "पूर्ण नाव",
        mobile: "मोबाईल नंबर",
        sendotp: "OTP पाठवा",
        otp: "OTP टाका",
        verify: "OTP तपासा",
        aadhaar: "आधार कार्ड क्रमांक (ऐच्छिक)",
        email: "ईमेल पत्ता",
        password: "पासवर्ड",
        confirm: "पासवर्ड पुन्हा टाका",
        register: "नोंदणी करा",
        already: "आधीच खाते आहे?",
        login: "लॉगिन",

        fullnamePlaceholder: "तुमचे पूर्ण नाव टाका",
        mobilePlaceholder: "१० अंकी मोबाईल नंबर",
        otpPlaceholder: "६ अंकी OTP टाका",
        aadhaarPlaceholder: "१२ अंकी आधार क्रमांक टाका",
        emailPlaceholder: "तुमचा ईमेल टाका",
        passwordPlaceholder: "पासवर्ड तयार करा",
        confirmPlaceholder: "पासवर्ड पुन्हा टाका",

        invalidMobile: "योग्य १० अंकी मोबाईल नंबर टाका.",
        otpSent: "OTP यशस्वीरित्या पाठवला!",
        otpFailed: "OTP पाठवता आला नाही. पुन्हा प्रयत्न करा.",
        enterOtp: "योग्य ६ अंकी OTP टाका.",
        sendFirst: "कृपया आधी OTP पाठवा.",
        otpSuccess: "मोबाईल नंबर यशस्वीरित्या सत्यापित झाला!",
        otpFailedVerify: "चुकीचा OTP. पुन्हा प्रयत्न करा.",
        verifyFirst: "कृपया आधी मोबाईल नंबर सत्यापित करा.",
        invalidAadhaar: "योग्य १२ अंकी आधार क्रमांक टाका.",
        invalidPassword: "पासवर्ड किमान ८ अक्षरांचा असावा.",
        passwordMismatch: "दोन्ही पासवर्ड जुळत नाहीत.",
        success: "नोंदणी यशस्वीरित्या पूर्ण झाली!",
        registrationFailed: "नोंदणी अयशस्वी: ",
        mobileChanged: "मोबाईल नंबर बदलला आहे. पुन्हा सत्यापित करा."
    },

    hi: {
        title: "नया खाता बनाएं",
        subtitle: "शुरू करने के लिए रजिस्टर करें",
        fullname: "पूरा नाम",
        mobile: "मोबाइल नंबर",
        sendotp: "OTP भेजें",
        otp: "OTP दर्ज करें",
        verify: "OTP सत्यापित करें",
        aadhaar: "आधार कार्ड नंबर (वैकल्पिक)",
        email: "ईमेल पता",
        password: "पासवर्ड",
        confirm: "पासवर्ड फिर से दर्ज करें",
        register: "रजिस्टर करें",
        already: "पहले से खाता है?",
        login: "लॉगिन",

        fullnamePlaceholder: "अपना पूरा नाम दर्ज करें",
        mobilePlaceholder: "10 अंकों का मोबाइल नंबर",
        otpPlaceholder: "6 अंकों का OTP दर्ज करें",
        aadhaarPlaceholder: "12 अंकों का आधार नंबर दर्ज करें",
        emailPlaceholder: "अपना ईमेल दर्ज करें",
        passwordPlaceholder: "पासवर्ड बनाएं",
        confirmPlaceholder: "पासवर्ड फिर से दर्ज करें",

        invalidMobile: "सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
        otpSent: "OTP सफलतापूर्वक भेज दिया गया!",
        otpFailed: "OTP नहीं भेजा जा सका। दोबारा प्रयास करें।",
        enterOtp: "सही 6 अंकों का OTP दर्ज करें।",
        sendFirst: "कृपया पहले OTP भेजें।",
        otpSuccess: "मोबाइल नंबर सफलतापूर्वक सत्यापित हुआ!",
        otpFailedVerify: "गलत OTP। दोबारा प्रयास करें।",
        verifyFirst: "कृपया पहले मोबाइल नंबर सत्यापित करें।",
        invalidAadhaar: "सही 12 अंकों का आधार नंबर दर्ज करें।",
        invalidPassword: "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।",
        passwordMismatch: "दोनों पासवर्ड मेल नहीं खाते।",
        success: "रजिस्ट्रेशन सफलतापूर्वक पूरा हुआ!",
        registrationFailed: "रजिस्ट्रेशन असफल: ",
        mobileChanged: "मोबाइल नंबर बदल गया है। फिर से सत्यापित करें।"
    }
};

// CURRENT LANGUAGE
let currentLanguage =
    localStorage.getItem("selectedLanguage") || "en";

function t(key) {
    return translations[currentLanguage][key] ||
           translations.en[key] || key;
}

// CHANGE LANGUAGE
function changeLanguage(lang) {

    if (!translations[lang]) return;

    currentLanguage = lang;

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll("[data-placeholder]").forEach(element => {

        const key = element.dataset.placeholder;

        if (translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });

    localStorage.setItem("selectedLanguage", lang);
}

// LANGUAGE EVENT
document.getElementById("language").addEventListener(
    "change", function () {
        changeLanguage(this.value);
    }
);

// RESTORE LANGUAGE
changeLanguage(currentLanguage);
document.getElementById("language").value = currentLanguage;


// RESET OTP WHEN MOBILE CHANGES
document.getElementById("mobile").addEventListener("input", () => {

    if (isVerified || confirmationResult) {

        isVerified = false;
        confirmationResult = null;
        verifiedMobile = "";

        document.getElementById("mobile").readOnly = false;
        document.getElementById("sendOtp").disabled = false;
        document.getElementById("verifyOtp").disabled = false;

        document.getElementById("otpStatus").textContent =
            t("mobileChanged");
        document.getElementById("otpStatus").style.color = "red";
    }
});


// SEND OTP
document.getElementById("sendOtp").addEventListener(
    "click", async () => {

        const mobile =
            document.getElementById("mobile").value.trim();

        const status = document.getElementById("otpStatus");
        const sendButton = document.getElementById("sendOtp");

        if (!/^[6-9]\d{9}$/.test(mobile)) {
            alert(t("invalidMobile"));
            return;
        }

        sendButton.disabled = true;

        try {

            if (!recaptchaVerifier) {

                recaptchaVerifier = new RecaptchaVerifier(
                    auth,
                    "recaptcha-container",
                    {
                        size: "normal"
                    }
                );

                await recaptchaVerifier.render();
            }

            confirmationResult = await signInWithPhoneNumber(
                auth,
                "+91" + mobile,
                recaptchaVerifier
            );

            verifiedMobile = mobile;

            status.textContent = t("otpSent");
            status.style.color = "green";

        } catch (error) {

            console.error(error);

            status.textContent =
                t("otpFailed") + " " + error.message;

            status.style.color = "red";

            confirmationResult = null;

            if (recaptchaVerifier) {
                recaptchaVerifier.clear();
                recaptchaVerifier = null;
            }

        } finally {
            sendButton.disabled = false;
        }
    }
);


// VERIFY OTP
document.getElementById("verifyOtp").addEventListener(
    "click", async () => {

        const otp =
            document.getElementById("otp").value.trim();

        const mobile =
            document.getElementById("mobile").value.trim();

        const status = document.getElementById("otpStatus");

        if (!confirmationResult) {
            alert(t("sendFirst"));
            return;
        }

        if (mobile !== verifiedMobile) {
            alert(t("mobileChanged"));
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            alert(t("enterOtp"));
            return;
        }

        try {

            await confirmationResult.confirm(otp);

            isVerified = true;

            status.textContent = t("otpSuccess");
            status.style.color = "green";

            document.getElementById("mobile").readOnly = true;
            document.getElementById("sendOtp").disabled = true;
            document.getElementById("verifyOtp").disabled = true;

        } catch (error) {

            console.error(error);

            alert(t("otpFailedVerify"));
        }
    }
);


// REGISTER USER
document.getElementById("registerForm").addEventListener(
    "submit", async function(e) {

        e.preventDefault();

        const fullname =
            document.getElementById("fullname").value.trim();

        const mobile =
            document.getElementById("mobile").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const aadhaar =
            document.getElementById("aadhaar").value.trim();

        if (!fullname) {
            alert(t("fullnamePlaceholder"));
            return;
        }

        if (!isVerified || !auth.currentUser ||
            mobile !== verifiedMobile ||
            auth.currentUser.phoneNumber !== "+91" + verifiedMobile) {

            alert(t("verifyFirst"));
            return;
        }

        if (aadhaar && !/^\d{12}$/.test(aadhaar)) {
            alert(t("invalidAadhaar"));
            return;
        }

        if (password.length < 8) {
            alert(t("invalidPassword"));
            return;
        }

        if (password !== confirmPassword) {
            alert(t("passwordMismatch"));
            return;
        }

        const registerButton =
            document.getElementById("registerBtn");

        registerButton.disabled = true;

        try {

            const credential = EmailAuthProvider.credential(
                email,
                password
            );

            await linkWithCredential(auth.currentUser, credential);

            await updateProfile(auth.currentUser, {
                displayName: fullname
            });

            alert(t("success"));

            window.location.href = "login.html";

        } catch (error) {

            console.error(error);

            alert(t("registrationFailed") + error.message);

        } finally {

            registerButton.disabled = false;
        }
    }
);
