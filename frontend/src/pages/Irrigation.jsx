
import { useState } from "react";
import api from "../services/Api";

function Irrigation() {
  const [form, setForm] = useState({
    crop: "",
    soilType: "",
    landArea: "",
    landUnit: "Acre",
    irrigationMethod: "",
    growthStage: "",
    city: "",
  });

  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setRecommendation(null);

    if (Number(form.landArea) <= 0) {
      setError("Please enter a valid positive land area.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        "/irrigation/recommend",
        {
          ...form,
          landArea: Number(form.landArea),
        }
      );

      if (response.data.success) {
        setRecommendation(response.data.data);
      } else {
        setError(
          response.data.message || "Failed to generate recommendation."
        );
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to generate irrigation recommendation. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>💧 Irrigation Recommendation</h1>

      <p style={styles.subtitle}>
        Get AI-powered irrigation guidance for your farm.
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Crop</label>
        <input
          style={styles.input}
          type="text"
          name="crop"
          placeholder="Example: Wheat"
          value={form.crop}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Soil Type</label>
        <select
          style={styles.input}
          name="soilType"
          value={form.soilType}
          onChange={handleChange}
          required
        >
          <option value="">Select Soil Type</option>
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
          style={styles.input}
          type="number"
          name="landArea"
          placeholder="Enter land area"
          min="0.01"
          step="any"
          value={form.landArea}
          onChange={handleChange}
          required
        />

        <label style={styles.label}>Land Unit</label>
        <select
          style={styles.input}
          name="landUnit"
          value={form.landUnit}
          onChange={handleChange}
          required
        >
          <option value="Acre">Acre</option>
          <option value="Hectare">Hectare</option>
          <option value="Bigha">Bigha</option>
          <option value="Square Meter">Square Meter</option>
        </select>

        <label style={styles.label}>Irrigation Method</label>
        <select
          style={styles.input}
          name="irrigationMethod"
          value={form.irrigationMethod}
          onChange={handleChange}
          required
        >
          <option value="">Select Irrigation Method</option>
          <option value="Drip Irrigation">Drip Irrigation</option>
          <option value="Sprinkler Irrigation">Sprinkler Irrigation</option>
          <option value="Flood Irrigation">Flood Irrigation</option>
          <option value="Furrow Irrigation">Furrow Irrigation</option>
          <option value="Surface Irrigation">Surface Irrigation</option>
        </select>

        <label style={styles.label}>Growth Stage</label>
        <select
          style={styles.input}
          name="growthStage"
          value={form.growthStage}
          onChange={handleChange}
        >
          <option value="">Select Growth Stage</option>
          <option value="Germination">Germination</option>
          <option value="Seedling Stage">Seedling Stage</option>
          <option value="Vegetative Stage">Vegetative Stage</option>
          <option value="Flowering Stage">Flowering Stage</option>
          <option value="Fruiting Stage">Fruiting Stage</option>
          <option value="Maturity Stage">Maturity Stage</option>
        </select>

        <label style={styles.label}>City (Optional)</label>
        <input
          style={styles.input}
          type="text"
          name="city"
          placeholder="Enter your city"
          value={form.city}
          onChange={handleChange}
        />

        {error && <p style={styles.error}>{error}</p>}

        <button
          type="submit"
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Generating Recommendation..." : "Get Irrigation Recommendation"}
        </button>
      </form>

      {recommendation && (
        <div style={styles.result}>
          <h2 style={styles.resultHeading}>
            💧 Irrigation Recommendation
          </h2>

          <div style={styles.card}>
            <h3>🌱 Farm Details</h3>
            <p><strong>Crop:</strong> {recommendation.crop}</p>
            <p>
              <strong>Irrigation Method:</strong>{" "}
              {recommendation.irrigationMethod}
            </p>
          </div>

          <div style={styles.card}>
            <h3>💦 Watering Guidance</h3>
            <p>{recommendation.wateringGuidance}</p>
          </div>

          <div style={styles.card}>
            <h3>📅 Irrigation Frequency</h3>
            <p>{recommendation.frequency}</p>
          </div>

          <div style={styles.card}>
            <h3>⏰ Best Time</h3>
            <p>{recommendation.bestTime}</p>
          </div>

          <div style={styles.card}>
            <h3>🌿 Water Saving Tips</h3>
            <ul>
              {recommendation.waterSavingTips?.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>

          <div style={styles.card}>
            <h3>⚠️ Precautions</h3>
            <ul>
              {recommendation.precautions?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={styles.note}>
            <strong>Note:</strong> {recommendation.note}
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "850px",
    margin: "30px auto",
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
    backgroundColor: "#f5f9f5",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  },
  label: {
    display: "block",
    marginTop: "15px",
    marginBottom: "7px",
    fontWeight: "bold",
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "15px",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    marginTop: "25px",
    padding: "13px",
    backgroundColor: "#237a3b",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  error: {
    color: "red",
    marginTop: "15px",
  },
  result: {
    marginTop: "30px",
  },
  resultHeading: {
    textAlign: "center",
    color: "#237a3b",
    marginBottom: "20px",
  },
  card: {
    backgroundColor: "#f5f9f5",
    padding: "18px",
    marginBottom: "15px",
    borderRadius: "9px",
    borderLeft: "5px solid #237a3b",
    lineHeight: "1.6",
  },
  note: {
    backgroundColor: "#fff8e6",
    padding: "18px",
    borderRadius: "8px",
    lineHeight: "1.6",
  },
};

export default Irrigation;
