const {
    userVerification
} = require("../middleware/authMiddleware");

const express = require("express");
const bcrypt = require("bcryptjs");

const { UserModels } = require("../models/UserModels");
const { createSecretToken } = require("../util/SecretToken");

const router = express.Router();

// SIGNUP API
router.post("/signup", async (req, res) => {
    try {
        // 1. Get user details from frontend
        const { name, email, password } = req.body;

        // 2. Validate input fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 3. Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email"
            });
        }

        // 4. Validate password length
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long"
            });
        }

        // 5. Check whether email already exists
        const existingUser = await UserModels.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        // 6. Hash the password
        const hashedPassword = await bcrypt.hash(password, 12);

        // 7. Create new user
        const newUser = new UserModels({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword
        });

        // 8. Save user in MongoDB
        await newUser.save();

        // 9. Send success response
        return res.status(201).json({
            success: true,
            message: "Registration successful",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        // Handle duplicate email index errors
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        console.error("Signup Error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});


// LOGIN API
router.post("/login", async (req, res) => {
    try {
        // 1. Get email and password
        const { email, password } = req.body;

        // 2. Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 3. Find user in MongoDB
        const user = await UserModels.findOne({
            email: email.trim().toLowerCase()
        });

        // 4. Check whether user exists
        if (!user) {
            return res.status(401).json({
                message: "Incorrect email or password"
            });
        }

        // 5. Compare entered password with hashed password
        const auth = await bcrypt.compare(
            password,
            user.password
        );

        console.log("Entered email:", email);
        console.log("User found:", !!user);
        console.log("Stored password exists:", !!user.password);
        console.log("Password matched:", auth);

        // 6. Check password
        if (!auth) {
            return res.status(401).json({
                message: "Incorrect email or password"
            });
        }

        // 7. Generate JWT token
        const token = createSecretToken(user._id);

        // 8. Send JWT through HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 3 * 24 * 60 * 60 * 1000
        });

        // 9. Send success response
        return res.status(200).json({
            message: "User logged in successfully",
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
});

// HOME / USER VERIFICATION ROUTE
router.get("/verify", userVerification);


module.exports = router;
