
// import { initializeApp } from
// "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

// import {
//     getAuth,
//     RecaptchaVerifier,
//     signInWithPhoneNumber
// } from
// "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";


// // 1. Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyA1jODR6zoRy2U63szdSJgUkxMkaikOzaY",
//   authDomain: "anapurnamess-ae018.firebaseapp.com",
//   projectId: "anapurnamess-ae018",
//   storageBucket: "anapurnamess-ae018.firebasestorage.app",
//   messagingSenderId: "377827005708",
//   appId: "1:377827005708:web:3fc26dccd61f6617c7e529",
//   measurementId: "G-VLZYVHJLEQ"
// };

// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);

// let confirmationResult = null;
// let isVerified = false;

// // 2. Language translations
// const translations = {
//     en: {
//         title: "Create Account",
//         subtitle: "Register to get started",
//         fullname: "Full Name",
//         mobile: "Mobile Number",
//         sendotp: "Send OTP",
//         otp: "Enter OTP",
//         verify: "Verify OTP",
//         aadhaar: "Aadhaar Card Number (Optional)",
//         email: "Email Address",
//         password: "Password",
//         confirm: "Confirm Password",
//         register: "Register",
//         already: "Already have an account?",
//         login: "Login"
//     },

//     mr: {
//         title: "नवीन खाते तयार करा",
//         subtitle: "नोंदणी करण्यासाठी माहिती भरा",
//         fullname: "पूर्ण नाव",
//         mobile: "मोबाईल नंबर",
//         sendotp: "OTP पाठवा",
//         otp: "OTP टाका",
//         verify: "OTP तपासा",
//         aadhaar: "आधार कार्ड क्रमांक (ऐच्छिक)",
//         email: "ईमेल पत्ता",
//         password: "पासवर्ड",
//         confirm: "पासवर्ड पुन्हा टाका",
//         register: "नोंदणी करा",
//         already: "आधीच खाते आहे?",
//         login: "लॉगिन"
//     },

//     hi: {
//         title: "नया खाता बनाएं",
//         subtitle: "शुरू करने के लिए रजिस्टर करें",
//         fullname: "पूरा नाम",
//         mobile: "मोबाइल नंबर",
//         sendotp: "OTP भेजें",
//         otp: "OTP दर्ज करें",
//         verify: "OTP सत्यापित करें",
//         aadhaar: "आधार कार्ड नंबर (वैकल्पिक)",
//         email: "ईमेल पता",
//         password: "पासवर्ड",
//         confirm: "पासवर्ड फिर से दर्ज करें",
//         register: "रजिस्टर करें",
//         already: "पहले से खाता है?",
//         login: "लॉगिन"
//     }
// };

// // 3. Change language
// document.getElementById("language").addEventListener(
//     "change", function () {

//         const lang = this.value;

//         document.querySelectorAll("[data-i18n]").forEach(element => {
//             const key = element.dataset.i18n;
//             element.textContent = translations[lang][key];
//         });

//         document.getElementById("fullname").placeholder =
//             lang === "mr" ? "तुमचे पूर्ण नाव टाका" :
//             lang === "hi" ? "अपना पूरा नाम दर्ज करें" :
//             "Enter your full name";

//         document.getElementById("mobile").placeholder =
//             lang === "mr" ? "१० अंकी मोबाईल नंबर" :
//             lang === "hi" ? "10 अंकों का मोबाइल नंबर" :
//             "10 digit mobile number";

//         document.getElementById("otp").placeholder =
//             lang === "mr" ? "६ अंकी OTP टाका" :
//             lang === "hi" ? "6 अंकों का OTP दर्ज करें" :
//             "Enter 6 digit OTP";
//     }
// );

// // 4. Send OTP
// document.getElementById("sendOtp").addEventListener(
//     "click", async () => {

//         const mobile = document.getElementById("mobile").value.trim();
//         const status = document.getElementById("otpStatus");

//         if (!/^[6-9]\d{9}$/.test(mobile)) {
//             alert("Enter a valid 10 digit Indian mobile number.");
//             return;
//         }

//         try {
//             if (!window.recaptchaVerifier) {
//                 window.recaptchaVerifier = new RecaptchaVerifier(
//                     auth,
//                     "recaptcha-container",
//                     { size: "normal" }
//                 );
//             }

//             confirmationResult = await signInWithPhoneNumber(
//                 auth,
//                 "+91" + mobile,
//                 window.recaptchaVerifier
//             );

//             verifiedMobile = mobile;

//             status.textContent = "OTP sent successfully!";
//             status.style.color = "green";

//         } catch (error) {
//             console.error(error);
//             status.textContent = error.message;
//             status.style.color = "red";

//             if (window.recaptchaVerifier) {
//                 window.recaptchaVerifier.clear();
//                 window.recaptchaVerifier = null;
//             }
//         }
//     }
// );

// // 5. Verify OTP
// document.getElementById("verifyOtp").addEventListener(
//     "click", async () => {

//         const otp = document.getElementById("otp").value.trim();

//         if (!confirmationResult) {
//             alert("Please send OTP first.");
//             return;
//         }

//         if (!/^\d{6}$/.test(otp)) {
//             alert("Enter valid 6 digit OTP.");
//             return;
//         }

//         try {
//             await confirmationResult.confirm(otp);

//             isVerified = true;

//             document.getElementById("otpStatus").textContent =
//                 "Mobile number verified successfully!";

//             document.getElementById("otpStatus").style.color = "green";

//             document.getElementById("mobile").readOnly = true;
//             document.getElementById("sendOtp").disabled = true;
//             document.getElementById("verifyOtp").disabled = true;

//         } catch (error) {
//             alert("Invalid OTP. Please try again.");
//             console.error(error);
//         }
//     }
// );

// REGISTER USER

document.getElementById("registerForm").addEventListener(
    "submit", async function (e) {

        e.preventDefault();

        // Get values from HTML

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


        // Validation

        if (!fullname) {
            alert("Please enter your full name.");
            return;
        }

        // if (!isVerified || !auth.currentUser ||
        //     mobile !== verifiedMobile ||
        //     auth.currentUser.phoneNumber !== "+91" + verifiedMobile) {

        //     alert(t("verifyFirst"));
        //     return;
        // }

        if (password.length < 8) {
            alert("invalidPassword");
            return;
        }

        if (password !== confirmPassword) {
            alert("passwordMismatch");
            return;
        }


        const registerButton =
            document.getElementById("registerBtn");

        registerButton.disabled = true;


        try {

            // STEP 1: Get Firebase ID Token

            // const idToken = await auth.currentUser.getIdToken();


            // STEP 2: Prepare user data

            const userData = {

                fullname: fullname,

                mobile: mobile,

                email: email,

                password: password,

                confirmPassword: confirmPassword

                // idToken: idToken

            };


            // STEP 3: Send data to Node.js backend

            const response = await fetch(
                "http://localhost:3000/api/auth/register",
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(userData)

                }
            );


            // STEP 4: Get backend response

            const data = await response.json();


            // STEP 5: Check response

            if (response.ok) {

                alert(data.message);

                // Reset form

                document.getElementById("registerForm").reset();

                // Redirect to login

                window.location.href = "login.html";

            } else {

                alert(data.message);

            }


        } catch (error) {

            console.error("Registration Error:", error);

            alert("Unable to connect to server. Please try again.");

        } finally {

            registerButton.disabled = false;

        }
    }
);


