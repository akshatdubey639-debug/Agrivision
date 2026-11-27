const { GoogleGenAI } = require("@google/genai");

// Check whether Gemini API key is loaded
console.log(
    "Gemini API key loaded:",
    Boolean(process.env.GEMINI_API_KEY)
);

// Initialize Gemini
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const wait = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};

const detectDisease = async (image) => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error(
            "GEMINI_API_KEY is missing. Check backend/.env"
        );
    }

    if (!image || !image.buffer) {
        throw new Error("No valid image received");
    }

    console.log("Image received:", image.originalname);
    console.log("Image MIME type:", image.mimetype);

    const imageBase64 = image.buffer.toString("base64");

    const prompt = `
You are an agricultural plant disease detection assistant.
Analyze the uploaded plant image carefully.

Return ONLY valid JSON in this exact format:
{
  "crop": "crop name",
  "disease": "disease name",
  "confidence": 0,
  "symptoms": ["symptom 1", "symptom 2"],
  "treatment": "recommended treatment",
  "prevention": "prevention advice"
}

Rules:
- Identify the crop and possible disease from the image.
- Confidence must be a number between 0 and 100.
- If you cannot identify the crop or disease reliably, use "Unknown".
- Do not invent certainty when the image is unclear.
- Do not include Markdown or extra text outside the JSON.
`;

    let response;

    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            console.log(`Gemini attempt ${attempt}`);

            response = await ai.models.generateContent({
                model: "gemini-2.5-flash",
                contents: [
                    {
                        inlineData: {
                            mimeType: image.mimetype,
                            data: imageBase64
                        }
                    },
                    {
                        text: prompt
                    }
                ],
                config: {
                    responseMimeType: "application/json"
                }
            });

            break;
        } catch (error) {
            console.error(
                `Gemini attempt ${attempt} failed:`,
                error.message
            );

            if (attempt === 3) {
                throw error;
            }

            const delay = 2000 * Math.pow(2, attempt - 1);
            console.log(`Retrying after ${delay}ms...`);
            await wait(delay);
        }
    }

    const responseText =
        typeof response.text === "function"
            ? response.text()
            : response.text;

    if (!responseText) {
        throw new Error("Gemini returned an empty response");
    }

    console.log("Gemini response received successfully");

    let result;

    try {
        result = JSON.parse(responseText);
    } catch (error) {
        console.error("Gemini returned invalid JSON:", error.message);
        throw new Error("Gemini returned an invalid response format");
    }

    if (
        !result.crop ||
        !result.disease ||
        typeof result.confidence !== "number"
    ) {
        throw new Error("Gemini response is missing required fields");
    }

    return {
        crop: result.crop,
        disease: result.disease,
        confidence: Math.max(0, Math.min(100, result.confidence)),
        symptoms: Array.isArray(result.symptoms)
            ? result.symptoms
            : [],
        treatment: result.treatment || "No treatment information available",
        prevention: result.prevention || "Follow recommended crop care practices"
    };
};

module.exports = { detectDisease };
