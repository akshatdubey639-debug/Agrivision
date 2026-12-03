
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const wait = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};

const isTemporaryError = (error) => {
    const details = [
        error?.status,
        error?.code,
        error?.message,
        JSON.stringify(error)
    ].join(" ").toUpperCase();

    return /503|UNAVAILABLE|429|RESOURCE_EXHAUSTED|500|502|504/.test(details);
};

const getFertilizerRecommendation = async ({
    crop,
    soilType,
    landArea,
    landUnit
}) => {

    if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is missing in .env");
    }

    const prompt = `
You are an agricultural recommendation assistant.

Provide general fertilizer guidance using these farm details:

Crop: ${crop}
Soil Type: ${soilType}
Land Area: ${landArea} ${landUnit}

Return ONLY valid JSON in this format:

{
    "crop": "crop name",
    "soilType": "soil type",
    "fertilizers": [
        {
            "name": "fertilizer name",
            "quantity": "estimated quantity with unit",
            "purpose": "why it is used"
        }
    ],
    "applicationMethod": "how to apply",
    "timing": "when to apply",
    "precautions": [
        "precaution 1",
        "precaution 2"
    ],
    "note": "Mention that soil testing and local agricultural advice are recommended."
}

Use cautious, crop-specific guidance.
Do not invent soil test results.
If information is insufficient for a safe recommendation,
explain this in the note.
`;

    const maxAttempts = 3;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            console.log(
                `Fertilizer Gemini attempt ${attempt}/${maxAttempts}`
            );

            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash-lite",
                contents: prompt,
                config: {
                    responseMimeType: "application/json"
                }
            });

            if (!response.text) {
                throw new Error("Gemini returned an empty response");
            }

            const recommendation = JSON.parse(response.text);

            console.log(
                "Fertilizer recommendation generated successfully"
            );

            return recommendation;

        } catch (error) {
            console.error(
                `Fertilizer Gemini attempt ${attempt} failed:`,
                error.message
            );

            if (!isTemporaryError(error)) {
                throw error;
            }

            if (attempt === maxAttempts) {
                throw new Error(
                    "Gemini AI is temporarily unavailable after 3 attempts. Please try again later."
                );
            }

            const delay = 2000 * attempt;

            console.log(
                `Retrying in ${delay / 1000} seconds...`
            );

            await wait(delay);
        }
    }
};

module.exports = {
    getFertilizerRecommendation
};
