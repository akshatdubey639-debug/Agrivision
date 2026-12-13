import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Disease from "./pages/Disease";
import DiseaseHistory from "./pages/DiseaseHistory";
import Weather from "./pages/Weather";
import Mandi from "./pages/Mandi";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/register";
import Fertilizer from "./pages/Fertilizer";
import Irrigation from "./pages/Irrigation";
import FarmHealth from "./pages/FarmHealth";
import Expense from "./pages/Expense";

import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/disease" element={<Disease />} />
          <Route path="/disease-history" element={<DiseaseHistory />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/mandi" element={<Mandi />} />
          <Route path="/fertilizer" element={<Fertilizer />} />
          <Route path="/irrigation" element={<Irrigation />} />
          <Route path="/farm-health" element={<FarmHealth />} />
          <Route path="/expenses" element={<Expense />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
