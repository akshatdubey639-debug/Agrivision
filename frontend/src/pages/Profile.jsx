
import { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import api from "../services/Api";

function Profile() {
  const { token } = useContext(AuthContext);

  const [profile, setProfile] = useState(null);
  const [farm, setFarm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/auth/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProfile(response.data.user || response.data.profile);
      } catch (err) {
        console.error("Profile Error:", err);
        setError(
          err.response?.data?.message || "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    const fetchFarm = async () => {
      try {
        const response = await api.get("/farm/getfarm", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setFarm(response.data.farm);
      } catch (err) {
        console.error("Farm Error:", err);
      }
    };

    if (token) {
      fetchProfile();
      fetchFarm();
    } else {
      setLoading(false);
      setError("Please login to view your profile.");
    }
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-green-700 font-semibold">
          Loading Profile...
        </p>
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <p className="text-red-600 text-center">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold text-green-700 mb-6">
          My Profile
        </h1>

        {/* Personal Information */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-3xl">
              👨‍🌾
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {profile?.name || "User"}
              </h2>
              <p className="text-gray-500">AgriVision Member</p>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-green-700 mb-4">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <p className="text-sm text-gray-500">Full Name</p>
              <p className="font-semibold text-gray-800">
                {profile?.name || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email Address</p>
              <p className="font-semibold text-gray-800">
                {profile?.email || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="font-semibold text-gray-800">
                {profile?.phone || "Not available"}
              </p>
            </div>
          </div>
        </div>

        {/* Farm Information */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-green-700 mb-5">
            🌱 Farm Information
          </h3>

          {farm ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <p className="text-sm text-gray-500">District</p>
                <p className="font-semibold text-gray-800">
                  {farm.district || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Land Area</p>
                <p className="font-semibold text-gray-800">
                  {farm.landArea ?? farm.area ?? "Not available"}
                  {farm.landArea || farm.area ? " Acres" : ""}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Soil Type</p>
                <p className="font-semibold text-gray-800">
                  {farm.soilType || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Irrigation Type</p>
                <p className="font-semibold text-gray-800">
                  {farm.irrigationType || "Not available"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Crop</p>
                <p className="font-semibold text-gray-800">
                  {farm.crop || "Not available"}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">
              Farm information not available.
            </p>
          )}
        </div>

      </div>
    </div>
  );
}

export default Profile;
