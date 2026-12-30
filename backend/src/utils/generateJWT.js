const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPires_IN } = require("../config/env")

const generateJWT = (payload) => {
    return jwt.sign(payload, JWT_SECRET, {expiresIn: JWT_EXPires_IN});
};

module.exports = generateJWT;