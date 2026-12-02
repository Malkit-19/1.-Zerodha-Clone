
const jwt = require("jsonwebtoken");
const { UserModels } = require("../models/UserModels");

// Verify user authentication
const userVerification = async (req, res) => {
    try {
        // 1. Get token from cookie
        const token = req.cookies.token;

        // 2. Check whether token exists
        if (!token) {
            return res.status(401).json({
                status: false,
                message: "No authentication token found"
            });
        }

        // 3. Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.TOKEN_KEY
        );

        // 4. Find user using ID stored in JWT
        const user = await UserModels.findById(decoded.id)
            .select("-password");

        // 5. Check whether user exists
        if (!user) {
            return res.status(401).json({
                status: false,
                message: "User not found"
            });
        }

        // 6. Send authenticated user details
        return res.status(200).json({
            status: true,
            user: user
        });

    } catch (error) {
        return res.status(401).json({
            status: false,
            message: "Invalid or expired token"
        });
    }
};

module.exports = { userVerification };
