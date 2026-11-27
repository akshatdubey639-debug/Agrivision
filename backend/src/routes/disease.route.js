
const express = require("express");
const router = express.Router();

const {
    detectDiseaseController,
    getDiseaseHistory
} = require("../controller/disease.controller");

const authMiddleware = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");

// Disease detection
router.post(
    "/detect",
    authMiddleware,
    upload.single("image"),
    detectDiseaseController
);

// Logged-in user's disease history
router.get(
    "/history",
    authMiddleware,
    getDiseaseHistory
);

module.exports = router;
