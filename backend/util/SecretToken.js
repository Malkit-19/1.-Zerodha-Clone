
const jwt = require("jsonwebtoken");

const createSecretToken = (id) => {
    return jwt.sign(
        { id },
        process.env.TOKEN_KEY,
        {
            expiresIn: "3d"
        }
    );
};

module.exports = { createSecretToken };

// jwt.sign() generates a JWT.
// id represents the MongoDB user ID.
// TOKEN_KEY is the secret key used to sign the token.
// expiresIn: "3d" means the token expires after three days.