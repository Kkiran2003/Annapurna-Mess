// // Developed by Pandurang
// document.getElementById("loginForm").addEventListener("submit", function(event) {

//     event.preventDefault();

//     let mobile = document.getElementById("mobile").value.trim();
//     let password = document.getElementById("password").value;
//     let message = document.getElementById("message");

//     // Mobile number validation
//     let mobilePattern = /^[6-9]\d{9}$/;

//     if (!mobilePattern.test(mobile)) {
//         message.style.color = "red";
//         message.innerText = "Please enter a valid 10-digit mobile number.";
//         return;
//     }

//     if (password.length < 6) {
//         message.style.color = "red";
//         message.innerText = "Password must be at least 6 characters.";
//         return;
//     }

//     message.style.color = "green";
//     message.innerText = "Login successful!";

// });

// --------------------------------------kiran
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");


loginForm.addEventListener("submit", async function (event) {
    // Stop page refresh
    event.preventDefault();

    // Get input values
    const mobile = document.getElementById("mobile").value;
    const password = document.getElementById("password").value;

    try {
        // Send request to backend
        const response = await fetch(
            "http://localhost:3000/api/auth/login",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    mobile: mobile,
                    password: password

                })

            }
        );


        // Get backend response
        const data = await response.json();

        if (response.ok) {
            message.style.color = "green";
            message.innerText = data.message;
            console.log(data.user);

             window.location.href = "dashboard.html";

        } else {
            message.style.color = "red";
            message.innerText = data.message;
        }

    } catch (error) {
        console.error(error);
        message.innerText = "Unable to connect to server";
    }

});
