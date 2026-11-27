function Mandi() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-green-700 mb-6">
        🌾 Mandi Prices
      </h1>

      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Wheat
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between bg-green-50 p-4 rounded-lg">
            <span>🏪 Market</span>
            <span className="font-bold">Fatehpur</span>
          </div>

          <div className="flex justify-between bg-blue-50 p-4 rounded-lg">
            <span>Minimum Price</span>
            <span className="font-bold">₹2200</span>
          </div>

          <div className="flex justify-between bg-yellow-50 p-4 rounded-lg">
            <span>Maximum Price</span>
            <span className="font-bold">₹2500</span>
          </div>

          <div className="flex justify-between bg-purple-50 p-4 rounded-lg">
            <span>Modal Price</span>
            <span className="font-bold">₹2350</span>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Mandi;