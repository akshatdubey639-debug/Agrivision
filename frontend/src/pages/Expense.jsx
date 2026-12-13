import { useCallback, useEffect, useState } from "react";
import api from "../services/Api";

const categories = [
  "Seeds",
  "Fertilizer",
  "Pesticides",
  "Labour",
  "Irrigation",
  "Machinery",
  "Transport",
  "Other"
];

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Expense() {
  const [formData, setFormData] = useState({
    category: "Seeds",
    amount: "",
    description: "",
    date: getTodayDate()
  });

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchExpenses = useCallback(async () => {
    try {
      setError("");
      const response = await api.get("/expenses");

      if (response.data.success) {
        setExpenses(
          Array.isArray(response.data.data) ? response.data.data : []
        );
      } else {
        setError(response.data.message || "Unable to fetch expenses.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load expenses. Please login again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

 useEffect(() => {
  // Initial API data fetch is intentional.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  fetchExpenses();
}, [fetchExpenses]);
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.amount || Number(formData.amount) <= 0) {
      setError("Please enter a valid amount greater than zero.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await api.post("/expenses", {
        category: formData.category,
        amount: Number(formData.amount),
        description: formData.description,
        date: formData.date
      });

      if (response.data.success) {
        setSuccess("Expense added successfully!");

        setFormData({
          category: "Seeds",
          amount: "",
          description: "",
          date: getTodayDate()
        });

        await fetchExpenses();
      } else {
        setError(response.data.message || "Failed to add expense.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save expense. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  );

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-green-700 mb-2">
          Farm Expenses
        </h1>

        <p className="text-gray-600 mb-6">
          Add and track your farming expenses.
        </p>

        {/* Total Expenses */}
        <div className="bg-green-700 text-white rounded-xl p-6 mb-8 shadow">
          <p className="text-lg">Total Expenses</p>
          <h2 className="text-3xl font-bold mt-2">
            ₹{totalExpenses.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}
          </h2>
          <p className="text-sm mt-2">
            {expenses.length} expense record(s)
          </p>
        </div>

        {/* Expense Form */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-5">
            Add New Expense
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="block font-medium mb-2">
                Expense Category
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-medium mb-2">
                Amount (₹)
              </label>

              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                min="0.01"
                step="0.01"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter expense details"
                rows="3"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block font-medium mb-2">
                Expense Date
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg disabled:opacity-60"
            >
              {submitting ? "Saving..." : "Add Expense"}
            </button>
          </form>

          {success && (
            <p className="mt-4 text-green-700 font-medium">
              {success}
            </p>
          )}

          {error && (
            <p className="mt-4 text-red-600 font-medium">
              {error}
            </p>
          )}
        </div>

        {/* Saved Expenses */}
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-gray-800">
              Saved Expenses
            </h2>

            <button
              onClick={fetchExpenses}
              className="text-green-700 font-medium hover:underline"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="text-gray-600">Loading expenses...</p>
          ) : expenses.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No expenses found. Add your first expense!
            </p>
          ) : (
            <div className="space-y-4">
              {expenses.map((expense) => (
                <div
                  key={expense._id}
                  className="border rounded-lg p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3"
                >
                  <div>
                    <h3 className="font-bold text-gray-800">
                      {expense.category}
                    </h3>

                    <p className="text-gray-600 text-sm mt-1">
                      {expense.description || "No description"}
                    </p>

                    <p className="text-gray-500 text-sm mt-1">
                      Date: {formatDate(expense.date)}
                    </p>
                  </div>

                  <p className="text-green-700 font-bold text-lg">
                    ₹{Number(expense.amount).toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Expense;
