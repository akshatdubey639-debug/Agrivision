
import { useEffect, useState } from "react";
import api from "../services/Api";

function DiseaseHistory() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                setLoading(true);
                setError("");

                // JWT token Api.js se request mein jayega
                const response = await api.get("/disease/history");

                const records = response.data.data;

                setHistory(Array.isArray(records) ? records : []);
            } catch (err) {
                console.error("Disease history error:", err);

                setError(
                    err.response?.data?.message ||
                    "Failed to load disease history"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    if (loading) {
        return (
            <div style={{ padding: "30px", textAlign: "center" }}>
                <h2>Loading Disease History...</h2>
                </div>
        );
    }

    if (error) {
        return (
            <div style={{ padding: "30px", textAlign: "center" }}>
                <h2>Disease History</h2>
                <p style={{ color: "red" }}>{error}</p>
                </div>
        );
    }

    return (
        <div style={{
            maxWidth: "1100px",
            margin: "30px auto",
            padding: "20px"
        }}>
            <h1 style={{ textAlign: "center" }}>
                Disease Detection History
            </h1>

            {history.length === 0 ? (
                <p style={{
                    textAlign: "center",
                    marginTop: "30px"
                }}>
                    No Disease History Found
                </p>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "20px",
                    marginTop: "30px"
                }}>
                    {history.map((item) => (
                        <div
                            key={item._id}
                            style={{
                                border: "1px solid #ddd",
                                borderRadius: "12px",
                                padding: "20px",
                                boxShadow:
                                    "0 2px 8px rgba(0,0,0,0.08)",
                                background: "#fff"
                            }}
                        >
                            <h2>{item.crop}</h2>

                            <p>
                                <strong>Disease:</strong>{" "}
                                {item.disease}
                            </p>

                            <p>
                                <strong>Confidence:</strong>{" "}
                                {item.confidence}%
                            </p>

                            <p>
                                <strong>Symptoms:</strong>
                            </p>

                            {Array.isArray(item.symptoms) &&
                            item.symptoms.length > 0 ? (
                                <ul>
                                    {item.symptoms.map(
                                        (symptom, index) => (
                                            <li key={index}>
                                                {symptom}
                                            </li>
                                        )
                                    )}
                                </ul>
                            ) : (
                                <p>No symptoms reported</p>
                            )}

                            <p>
                                <strong>Treatment:</strong>{" "}
                                {item.treatment || "N/A"}
                            </p>

                            <p>
                                <strong>Prevention:</strong>{" "}
                                {item.prevention || "N/A"}
                            </p>

                            <p style={{
                                fontSize: "13px",
                                color: "#666",
                                marginTop: "15px"
                            }}>
                                <strong>Date:</strong>{" "}
                                {item.createdAt
                                    ? new Date(
                                        item.createdAt
                                    ).toLocaleString()
                                    : "Date unavailable"}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default DiseaseHistory;

