const express = require("express");

const {
    registeruser,
    loginuser,
    forgotPassword,
    resetPassword
} = require("../controller/auth.controller");

const router = express.Router();

// Check that all imported controllers are functions
const handlers = {
    registeruser,
    loginuser,
    forgotPassword,
    resetPassword
};

for (const [name, handler] of Object.entries(handlers)) {
    if (typeof handler !== "function") {
        throw new Error(
            `Auth route error: "${name}" is not a function. Check auth.controller.js exports.`
        );
    }
}

// Register
router.post("/register", registeruser);

// Login
router.post("/login", loginuser);

// Forgot password
router.post("/forgot-password", forgotPassword);

// Reset password
router.post("/reset-password", resetPassword);

module.exports = router;
