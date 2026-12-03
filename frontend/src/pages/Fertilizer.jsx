
import { useState } from "react";
import api from "../services/Api";

function Fertilizer() {
  const [formData, setFormData] = useState({
    crop: "",
    soilType: "",
    landArea: "",
    landUnit: "Acre",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recommendation, setRecommendation] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setRecommendation(null);

    if (
      !formData.crop.trim() ||
      !formData.soilType ||
      !formData.landArea ||
      Number(formData.landArea) <= 0 ||
      !Number.isFinite(Number(formData.landArea))
    ) {
      setError("Please fill all fields with valid information.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/fertilizer/recommend", {
        crop: formData.crop.trim(),
        soilType: formData.soilType,
        landArea: Number(formData.landArea),
        landUnit: formData.landUnit,
      });

      if (!response.data.success) {
        throw new Error(
          response.data.message || "Recommendation failed"
        );
      }

      setRecommendation(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to generate recommendation. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>
        🌱 Fertilizer Recommendation
      </h1>

      <p style={styles.subtitle}>
        Get AI-based fertilizer guidance for your crop and land.
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Crop Name</label>

        <input
          type="text"
          name="crop"
          placeholder="Enter crop name (e.g. Wheat)"
          value={formData.crop}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <label style={styles.label}>Soil Type</label>

        <select
          name="soilType"
          value={formData.soilType}
          onChange={handleChange}
          style={styles.input}
          required
        >
          <option value="">Select soil type</option>
          <option value="Sandy">Sandy</option>
          <option value="Clay">Clay</option>
          <option value="Loamy">Loamy</option>
          <option value="Silty">Silty</option>
          <option value="Black">Black</option>
          <option value="Red">Red</option>
          <option value="Alluvial">Alluvial</option>
        </select>

        <label style={styles.label}>Land Area</label>

        <input
          type="number"
          name="landArea"
          placeholder="Enter land area"
          min="0.01"
          step="any"
          value={formData.landArea}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <label style={styles.label}>Land Unit</label>

        <select
          name="landUnit"
          value={formData.landUnit}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="Acre">Acre</option>
          <option value="Hectare">Hectare</option>
          <option value="Bigha">Bigha</option>
          <option value="Square Meter">Square Meter</option>
        </select>

        {error && (
          <p style={styles.error}>{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            ...styles.button,
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading
            ? "Generating Recommendation..."
            : "Get Recommendation"}
        </button>
      </form>

      {loading && (
        <p style={styles.loading}>
          🌱 AI is analyzing your crop and soil. Please wait...
        </p>
      )}

      {recommendation && (
        <div style={styles.resultContainer}>
          <h2 style={styles.resultHeading}>
            🌿 AI Fertilizer Recommendation
          </h2>

          <div style={styles.card}>
            <h3>Farm Details</h3>
            <p><strong>Crop:</strong> {recommendation.crop}</p>
            <p><strong>Soil Type:</strong> {recommendation.soilType}</p>
            <p>
              <strong>Land Area:</strong>{" "}
              {formData.landArea} {formData.landUnit}
            </p>
          </div>

          <h3 style={styles.sectionHeading}>
            Recommended Fertilizers
          </h3>

          {Array.isArray(recommendation.fertilizers) &&
            recommendation.fertilizers.map((fertilizer, index) => (
              <div style={styles.card} key={index}>
                <h3 style={styles.cardHeading}>
                  {index + 1}. {fertilizer.name}
                </h3>

                <p>
                  <strong>Quantity:</strong>{" "}
                  {fertilizer.quantity}
                </p>

                <p>
                  <strong>Purpose:</strong>{" "}
                  {fertilizer.purpose}
                </p>
              </div>
            ))}

          <div style={styles.card}>
            <h3 style={styles.cardHeading}>
              Application Method
            </h3>
            <p>{recommendation.applicationMethod}</p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardHeading}>Timing</h3>
            <p>{recommendation.timing}</p>
          </div>

          <div style={styles.card}>
            <h3 style={styles.cardHeading}>Precautions</h3>

            {Array.isArray(recommendation.precautions) ? (
              <ul>
                {recommendation.precautions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            ) : (
              <p>{recommendation.precautions}</p>
            )}
          </div>

          <div style={styles.note}>
            <strong>Important Note:</strong>
            <p>{recommendation.note}</p>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "750px",
    margin: "35px auto",
    padding: "25px",
    fontFamily: "Arial, sans-serif",
  },

  heading: {
    textAlign: "center",
    color: "#237a3b",
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: "25px",
  },

  form: {
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.10)",
  },

  label: {
    display: "block",
    marginBottom: "8px",
    fontWeight: "bold",
    color: "#333",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "18px",
    border: "1px solid #ccc",
    borderRadius: "7px",
    boxSizing: "border-box",
    fontSize: "15px",
  },

  button: {
    width: "100%",
    padding: "14px",
    background: "#27833f",
    color: "white",
    border: "none",
    borderRadius: "7px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  error: {
    color: "red",
    background: "#ffeaea",
    padding: "10px",
    borderRadius: "6px",
  },

  loading: {
    textAlign: "center",
    color: "#237a3b",
    marginTop: "20px",
  },

  resultContainer: {
    marginTop: "30px",
  },

  resultHeading: {
    color: "#237a3b",
    textAlign: "center",
  },

  sectionHeading: {
    color: "#237a3b",
    marginTop: "25px",
  },

  card: {
    background: "#f5fff6",
    border: "1px solid #c8e6ce",
    borderRadius: "10px",
    padding: "20px",
    marginTop: "18px",
    overflowWrap: "anywhere",
  },

  cardHeading: {
    color: "#237a3b",
    marginTop: 0,
  },

  note: {
    background: "#fff8e6",
    border: "1px solid #f0d58a",
    borderRadius: "10px",
    padding: "18px",
    marginTop: "20px",
  },
};

export default Fertilizer;
