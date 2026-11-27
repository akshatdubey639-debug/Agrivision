import { useState } from "react";
import api from "../services/Api";

function Disease() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      setImage(null);
      setPreview("");
      setResult(null);
      return;
    }

    setError("");
    setResult(null);
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleDetect = async () => {
    if (!image) {
      setError("Please select an image first.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Login required. Please login again.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", image);

      const response = await api.post(
        "/disease/detect",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Disease detection response:", response.data);

      if (!response.data?.success || !response.data?.data) {
        setError(
          response.data?.message || "Detection result was not returned."
        );
        return;
      }

      setResult(response.data.data);
    } catch (err) {
      console.error(
        "Disease detection error:",
        err.response?.data || err.message
      );

      setError(
        err.response?.data?.message ||
          "Disease detection failed. Check the backend terminal."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="mb-6 text-3xl font-bold text-green-700">
        🌱 Disease Detection
      </h1>

      <div className="mx-auto max-w-md rounded-xl bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-bold text-gray-800">
          Upload Crop Image
        </h2>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageChange}
          className="w-full rounded-lg border border-gray-300 p-2"
        />

        {error && (
          <p className="mt-3 text-red-600">{error}</p>
        )}

        {preview && (
          <div className="mt-5">
            <p className="mb-2 font-semibold">Image Preview:</p>
            <img
              src={preview}
              alt="Selected crop"
              className="h-64 w-full rounded-lg object-cover"
            />
          </div>
        )}

        <button
          type="button"
          onClick={handleDetect}
          disabled={!image || loading}
          className="mt-5 w-full rounded-lg bg-green-600 py-3 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {loading ? "Detecting..." : "🔍 Detect Disease"}
        </button>
      </div>

      {result && (
        <div className="mx-auto mt-6 max-w-md rounded-xl bg-white p-6 shadow-lg">
          <h2 className="mb-5 text-2xl font-bold text-green-700">
            🩺 Detection Result
          </h2>

          <div className="space-y-4">
            <div className="rounded-lg bg-green-50 p-4">
              <p className="text-gray-600">🌱 Crop</p>
              <p className="text-xl font-bold">
                {result.crop || "Not available"}
              </p>
            </div>

            <div className="rounded-lg bg-red-50 p-4">
              <p className="text-gray-600">🦠 Disease</p>
              <p className="text-xl font-bold">
                {result.disease || "Not available"}
              </p>
            </div>

            <div className="rounded-lg bg-blue-50 p-4">
              <p className="text-gray-600">📊 Confidence</p>
              <p className="text-xl font-bold">
                {result.confidence ?? "Not available"}
                {result.confidence != null ? "%" : ""}
              </p>
            </div>

            <div className="rounded-lg bg-yellow-50 p-4">
              <p className="text-gray-600">📝 Symptoms</p>
              {Array.isArray(result.symptoms) &&
              result.symptoms.length > 0 ? (
                <ul className="ml-5 mt-2 list-disc">
                  {result.symptoms.map((symptom, index) => (
                    <li key={index}>{symptom}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2">No symptoms provided.</p>
              )}
            </div>

            <div className="rounded-lg bg-purple-50 p-4">
              <p className="text-gray-600">💊 Treatment</p>
              <p className="mt-2 font-semibold">
                {result.treatment || "Not available"}
              </p>
            </div>

            <div className="rounded-lg bg-orange-50 p-4">
              <p className="text-gray-600">🛡️ Prevention</p>
              <p className="mt-2 font-semibold">
                {result.prevention || "Not available"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Disease;
