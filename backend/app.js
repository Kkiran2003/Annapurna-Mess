const express = require("express");
const cors = require("cors");
const session = require("express-session");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: ["http://127.0.0.1:5501", "http://localhost:5501"],
    credentials: true
}));


app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: "lax"
    }
}));



// API Routes
app.use("/api/auth", authRoutes);

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});