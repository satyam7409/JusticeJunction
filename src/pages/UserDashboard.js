import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./UserDashboard.css";

const UserDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const recentConsultations = [
    {
      id: 1,
      lawyerName: "Dr. Sarah Johnson",
      category: "Criminal Law",
      date: "2024-01-15",
      status: "completed",
      amount: "₹2,500",
    },
    {
      id: 2,
      lawyerName: "Adv. Michael Chen",
      category: "Corporate Law",
      date: "2024-01-10",
      status: "scheduled",
      amount: "₹5,000",
    },
  ];

  const quickActions = [
    {
      title: "Find a Lawyer",
      description: "Browse lawyers by category",
      icon: "fas fa-search",
      link: "/categories",
      color: "#667eea",
    },
    {
      title: "Book Consultation",
      description: "Schedule a legal consultation",
      icon: "fas fa-calendar-plus",
      link: "/categories",
      color: "#22c55e",
    },
    {
      title: "My Consultations",
      description: "View your consultation history",
      icon: "fas fa-history",
      link: "#",
      color: "#f59e0b",
    },
    {
      title: "Legal Documents",
      description: "Access your legal documents",
      icon: "fas fa-file-contract",
      link: "#",
      color: "#ef4444",
    },
  ];

  const categories = [
    { name: "Criminal Law", count: 45, link: "/lawyers/criminal" },
    { name: "Civil Law", count: 38, link: "/lawyers/civil" },
    { name: "Corporate Law", count: 52, link: "/lawyers/corporate" },
    { name: "Family Law", count: 41, link: "/lawyers/family" },
  ];

  return (
    <div className="user-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1>Welcome back, {user?.name || "User"}!</h1>
            <p>How can we help you with your legal needs today?</p>
          </div>
          <div className="user-avatar">
            <i className="fas fa-user"></i>
          </div>
        </div>

        <div className="dashboard-tabs">
          <button
            className={`tab ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <i className="fas fa-chart-pie"></i>
            Overview
          </button>
          <button
            className={`tab ${activeTab === "consultations" ? "active" : ""}`}
            onClick={() => setActiveTab("consultations")}
          >
            <i className="fas fa-calendar"></i>
            Consultations
          </button>
          <button
            className={`tab ${activeTab === "documents" ? "active" : ""}`}
            onClick={() => setActiveTab("documents")}
          >
            <i className="fas fa-file-alt"></i>
            Documents
          </button>
        </div>

        {activeTab === "overview" && (
          <div className="dashboard-content">
            <div className="quick-actions">
              <h2>Quick Actions</h2>
              <div className="actions-grid">
                {quickActions.map((action, index) => (
                  <Link key={index} to={action.link} className="action-card">
                    <div
                      className="action-icon"
                      style={{ backgroundColor: action.color }}
                    >
                      <i className={action.icon}></i>
                    </div>
                    <h3>{action.title}</h3>
                    <p>{action.description}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="dashboard-stats">
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-calendar-check"></i>
                </div>
                <div className="stat-content">
                  <h3>2</h3>
                  <p>Total Consultations</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-rupee-sign"></i>
                </div>
                <div className="stat-content">
                  <h3>₹7,500</h3>
                  <p>Total Spent</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">
                  <i className="fas fa-star"></i>
                </div>
                <div className="stat-content">
                  <h3>4.8</h3>
                  <p>Avg. Rating</p>
                </div>
              </div>
            </div>

            <div className="popular-categories">
              <h2>Popular Legal Categories</h2>
              <div className="categories-list">
                {categories.map((category, index) => (
                  <Link
                    key={index}
                    to={category.link}
                    className="category-item"
                  >
                    <div className="category-info">
                      <h4>{category.name}</h4>
                      <p>{category.count} lawyers available</p>
                    </div>
                    <i className="fas fa-arrow-right"></i>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "consultations" && (
          <div className="dashboard-content">
            <div className="consultations-section">
              <h2>Your Consultations</h2>
              <div className="consultations-list">
                {recentConsultations.map((consultation) => (
                  <div key={consultation.id} className="consultation-card">
                    <div className="consultation-info">
                      <h3>{consultation.lawyerName}</h3>
                      <p className="category">{consultation.category}</p>
                      <p className="date">Date: {consultation.date}</p>
                    </div>
                    <div className="consultation-details">
                      <div className={`status ${consultation.status}`}>
                        {consultation.status}
                      </div>
                      <div className="amount">{consultation.amount}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "documents" && (
          <div className="dashboard-content">
            <div className="documents-section">
              <h2>Your Legal Documents</h2>
              <div className="documents-placeholder">
                <i className="fas fa-file-alt"></i>
                <h3>No documents yet</h3>
                <p>Your legal documents will appear here after consultations</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
