
const { detectDisease } = require("../service/disease.service");
const Disease = require("../model/Disease.model");

// JWT payload se logged-in user ki ID nikalna
const getLoggedInUserId = (req) => {
    return (
        req.user?._id ||
        req.user?.id ||
        req.user?.userId ||
        req.user?.sub
    );
};

// Detect disease and save result in MongoDB
const detectDiseaseController = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload an image"
            });
        }

        const userId = getLoggedInUserId(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "User ID not found in authentication token"
            });
        }

        // Gemini AI detection
        const result = await detectDisease(req.file);

        // Save result with logged-in user ID
        const diseaseResult = await Disease.create({
            user: userId,
            crop: result.crop,
            imgUrl: "",
            disease: result.disease,
            confidence: result.confidence,
            symptoms: result.symptoms,
            treatment: result.treatment,
            prevention: result.prevention
        });

        return res.status(200).json({
            success: true,
            data: diseaseResult
        });

    } catch (error) {
        console.log("Disease detection error:", error);

        return res.status(500).json({
            success: false,
            message: "Disease detection failed",
            error: error.message
        });
    }
};

// Get history of logged-in user
const getDiseaseHistory = async (req, res) => {
    try {
        const userId = getLoggedInUserId(req);

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "User ID not found in authentication token"
            });
        }

        const history = await Disease.find({
            user: userId
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            data: history
        });

    } catch (error) {
        console.log("Disease history error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch disease history",
            error: error.message
        });
    }
};

module.exports = {
    detectDiseaseController,
    getDiseaseHistory
};
