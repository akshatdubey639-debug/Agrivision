
import { useEffect, useState, useContext } from "react";
import api from "../services/Api";
import AuthContext from "../context/AuthContext";

function FarmHealth() {
  const { token } = useContext(AuthContext);

  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFarmHealth = async () => {
      if (!token) {
        setError("Please login to view Farm Health.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await api.get("/farm-health/", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.data?.success && response.data?.data) {
          setHealth(response.data.data);
        } else {
          setError(
            response.data?.message || "Farm Health data not available."
          );
        }
      } catch (err) {
        console.error("Farm Health API Error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load Farm Health. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFarmHealth();
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold text-green-700">
          Loading Farm Health...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold text-red-600">
            Farm Health Error
          </h2>
          <p className="mt-3 text-gray-700">{error}</p>
        </div>
      </div>
    );
  }

  if (!health) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <p className="text-center text-gray-600">
          No Farm Health data available.
        </p>
      </div>
    );
  }

  const factors = [
    { name: "Weather", value: health.factors?.weather },
    { name: "Soil", value: health.factors?.soil },
    { name: "Irrigation", value: health.factors?.irrigation },
    { name: "Disease Risk", value: health.factors?.diseaseRisk },
  ];

  const statusColor =
    health.status === "Good"
      ? "text-green-700 bg-green-100"
      : health.status === "Moderate"
      ? "text-yellow-700 bg-yellow-100"
      : "text-red-700 bg-red-100";

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold text-green-700">
          🌱 Farm Health Dashboard
        </h1>

        <div className="rounded-xl bg-white p-6 shadow-lg">
          <h2 className="text-xl font-bold text-gray-800">
            Overall Farm Health
          </h2>

          <p className="mt-4 text-5xl font-bold text-green-700">
            {health.healthScore}/100
          </p>

          <div className="mt-4 h-4 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-green-500"
              style={{
                width: `${Math.min(
                  100,
                  Math.max(0, Number(health.healthScore) || 0)
                )}%`,
              }}
            />
          </div>

          <p
            className={`mt-4 inline-block rounded-lg px-4 py-2 font-bold ${statusColor}`}
          >
            Status: {health.status || "Unknown"}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {factors.map((factor) => (
            <div
              key={factor.name}
              className="rounded-xl bg-white p-6 shadow-md"
            >
              <h3 className="text-lg font-bold text-gray-800">
                {factor.name}
              </h3>

              <p className="mt-3 text-xl font-semibold text-green-700">
                {factor.value || "Unknown"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FarmHealth;
