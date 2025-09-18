import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import UserDashboard from "./pages/UserDashboard";
import LawyerDashboard from "./pages/LawyerDashboard";
import CategorySelection from "./pages/CategorySelection";
import LawyerListing from "./pages/LawyerListing";
import LawyerProfile from "./pages/LawyerProfile";
import ConsultationBooking from "./pages/ConsultationBooking";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'user' or 'lawyer'

  const handleLogin = (userData, type) => {
    setUser(userData);
    setUserType(type);
  };

  const handleLogout = () => {
    setUser(null);
    setUserType(null);
  };

  return (
    <Router>
      <div className="App">
        <Header user={user} userType={userType} onLogout={handleLogout} />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
            <Route
              path="/user-dashboard"
              element={<UserDashboard user={user} />}
            />
            <Route
              path="/lawyer-dashboard"
              element={<LawyerDashboard user={user} />}
            />
            <Route path="/categories" element={<CategorySelection />} />
            <Route path="/lawyers/:category" element={<LawyerListing />} />
            <Route path="/lawyer/:id" element={<LawyerProfile />} />
            <Route
              path="/book-consultation/:lawyerId"
              element={<ConsultationBooking />}
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
