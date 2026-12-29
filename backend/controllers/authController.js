const db = require("../config/db");
const bcrypt = require("bcrypt");
// const admin = require("../config/firebase");

exports.register = async (req, res) => {

    try {

        // Get data from frontend

        const {
            fullname,
            mobile,
            email,
            password,
            confirmPassword,
            // idToken
        } = req.body;


        // Check empty fields

        if (
            !fullname ||
            !mobile ||
            !email ||
            !password ||
            !confirmPassword 
            // !idToken
        ) {
            return res.status(400).json({
                message: "All required fields must be filled"
            });
        }


        // Validate mobile number

        if (!/^[0-9]{10}$/.test(mobile)) {
            return res.status(400).json({
                message: "Enter valid mobile number"
            });
        }


        // Validate email

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Enter valid email address"
            });
        }


        // Check password length

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }


        // Confirm password

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Passwords do not match"
            });
        }


        // // Verify Firebase ID token
        // const decodedToken = await admin.auth().verifyIdToken(idToken);

        // // Verify mobile number matches Firebase account
        // const verifiedMobile = decodedToken.phone_number;
        // if (verifiedMobile !== `+91${mobile}`) {
        //     return res.status(401).json({
        //         message: "Mobile number verification failed"
        //     });

        // }


        // Check existing user

        const [existingUser] = await db.execute(
            `SELECT id FROM users
             WHERE mobile = ? OR email = ?`,
            [mobile, email]
        );


        if (existingUser.length > 0) {
            return res.status(409).json({
                message: "Mobile number or email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Insert user into MySQL

        const [result] = await db.execute(
            `INSERT INTO users
            (fullname, mobile, email, password)
            VALUES (?, ?, ?, ?)`,
            [fullname, mobile, email, hashedPassword]
        );


        // Send response
        res.status(201).json({
            success: true,
            message: "Registration successful",
            userId: result.insertId
        });


    } catch (error) {
        console.error("Registration Error:", error);
        if (
            error.code === "auth/id-token-expired" ||
            error.code === "auth/argument-error" ||
            error.code === "auth/invalid-id-token"
        ) {

            return res.status(401).json({
                message: "OTP verification expired. Please verify again."
            });
        }

        res.status(500).json({
            message: "Something went wrong"
        });
    }
};

// LOGIN USER
exports.login = async (req, res) => {
    try {
        const { mobile, password } = req.body;
        console.log(mobile ,  password)
        // Find user in database
        const [users] = await db.execute(
            "SELECT * FROM users WHERE mobile = ?",
            [mobile]
        );

        // Check user exists
        if (users.length === 0) {
            return res.status(401).json({
                message: "Invalid mobile number or password"
            });
        }

        const user = users[0];
        // Compare entered password with stored hash
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

    if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid mobile number or password"
            });

        }

        // Create login session
        req.session.userId = user.id;
        res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user.id,
                mobile: user.mobile
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
};