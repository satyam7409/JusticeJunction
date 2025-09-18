import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./LawyerDashboard.css";

const LawyerDashboard = ({ user }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const upcomingConsultations = [
    {
      id: 1,
      clientName: "Rajesh Kumar",
      category: "Criminal Law",
      date: "2024-01-20",
      time: "10:00 AM",
      type: "regular",
      amount: "₹2,500",
      status: "confirmed",
    },
    {
      id: 2,
      clientName: "Priya Sharma",
      category: "Family Law",
      date: "2024-01-22",
      time: "2:00 PM",
      type: "instant",
      amount: "₹3,500",
      status: "pending",
    },
  ];

  const completedConsultations = [
    {
      id: 3,
      clientName: "Amit Patel",
      category: "Corporate Law",
      date: "2024-01-15",
      amount: "₹5,000",
      rating: 5,
      review: "Excellent consultation, very helpful!",
    },
    {
      id: 4,
      clientName: "Sneha Gupta",
      category: "Property Law",
      date: "2024-01-12",
      amount: "₹3,200",
      rating: 4,
      review: "Good advice, professional service.",
    },
  ];

  const quickStats = [
    {
      label: "Total Consultations",
      value: "24",
      icon: "fas fa-calendar-check",
      color: "#667eea",
    },
    {
      label: "This Month",
      value: "8",
      icon: "fas fa-chart-line",
      color: "#22c55e",
    },
    {
      label: "Average Rating",
      value: "4.8",
      icon: "fas fa-star",
      color: "#f59e0b",
    },
    {
      label: "Total Earnings",
      value: "₹1,25,000",
      icon: "fas fa-rupee-sign",
      color: "#10b981",
    },
  ];

  const recentMessages = [
    {
      id: 1,
      clientName: "Rajesh Kumar",
      message:
        "Thank you for the consultation yesterday. I have a follow-up question...",
      time: "2 hours ago",
      unread: true,
    },
    {
      id: 2,
      clientName: "Priya Sharma",
      message: "Can we reschedule our appointment to tomorrow?",
      time: "4 hours ago",
      unread: false,
    },
  ];

  return (
    <div className="lawyer-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1>Welcome back, {user?.name || "Dr. Sarah Johnson"}!</h1>
            <p>Manage your consultations and grow your practice</p>
          </div>
          <div className="lawyer-avatar">
            <i className="fas fa-gavel"></i>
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
            className={`tab ${activeTab === "messages" ? "active" : ""}`}
            onClick={() => setActiveTab("messages")}
          >
            <i className="fas fa-comments"></i>
            Messages
          </button>
          <button
            className={`tab ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <i className="fas fa-user-edit"></i>
            Profile
          </button>
        </div>

        {activeTab === "overview" && (
          <div className="dashboard-content">
            <div className="stats-grid">
              {quickStats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div
                    className="stat-icon"
                    style={{ backgroundColor: stat.color }}
                  >
                    <i className={stat.icon}></i>
                  </div>
                  <div className="stat-content">
                    <h3>{stat.value}</h3>
                    <p>{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="dashboard-grid">
              <div className="upcoming-consultations">
                <h2>Upcoming Consultations</h2>
                <div className="consultations-list">
                  {upcomingConsultations.map((consultation) => (
                    <div key={consultation.id} className="consultation-item">
                      <div className="consultation-info">
                        <h4>{consultation.clientName}</h4>
                        <p className="category">{consultation.category}</p>
                        <p className="datetime">
                          <i className="fas fa-calendar"></i>
                          {consultation.date} at {consultation.time}
                        </p>
                      </div>
                      <div className="consultation-details">
                        <div className={`status ${consultation.status}`}>
                          {consultation.status}
                        </div>
                        <div className="amount">{consultation.amount}</div>
                        <div className="type-badge">{consultation.type}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="#" className="view-all-link">
                  View All Consultations
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>

              <div className="recent-messages">
                <h2>Recent Messages</h2>
                <div className="messages-list">
                  {recentMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`message-item ${
                        message.unread ? "unread" : ""
                      }`}
                    >
                      <div className="message-avatar">
                        {message.clientName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div className="message-content">
                        <div className="message-header">
                          <h4>{message.clientName}</h4>
                          <span className="time">{message.time}</span>
                        </div>
                        <p className="message-text">{message.message}</p>
                      </div>
                      {message.unread && (
                        <div className="unread-indicator"></div>
                      )}
                    </div>
                  ))}
                </div>
                <Link to="#" className="view-all-link">
                  View All Messages
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === "consultations" && (
          <div className="dashboard-content">
            <div className="consultations-section">
              <div className="section-header">
                <h2>All Consultations</h2>
                <div className="consultation-filters">
                  <button className="filter-btn active">All</button>
                  <button className="filter-btn">Upcoming</button>
                  <button className="filter-btn">Completed</button>
                  <button className="filter-btn">Cancelled</button>
                </div>
              </div>

              <div className="consultations-table">
                <div className="table-header">
                  <div>Client</div>
                  <div>Category</div>
                  <div>Date & Time</div>
                  <div>Type</div>
                  <div>Amount</div>
                  <div>Status</div>
                  <div>Actions</div>
                </div>
                {[...upcomingConsultations, ...completedConsultations].map(
                  (consultation) => (
                    <div key={consultation.id} className="table-row">
                      <div className="client-info">
                        <div className="client-avatar">
                          {consultation.clientName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <span>{consultation.clientName}</span>
                      </div>
                      <div>{consultation.category}</div>
                      <div>
                        {consultation.date} at {consultation.time || "N/A"}
                      </div>
                      <div>
                        <span className={`type-badge ${consultation.type}`}>
                          {consultation.type}
                        </span>
                      </div>
                      <div className="amount">{consultation.amount}</div>
                      <div>
                        <span
                          className={`status ${
                            consultation.status || "completed"
                          }`}
                        >
                          {consultation.status || "completed"}
                        </span>
                      </div>
                      <div className="actions">
                        <button className="action-btn">
                          <i className="fas fa-eye"></i>
                        </button>
                        <button className="action-btn">
                          <i className="fas fa-comment"></i>
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "messages" && (
          <div className="dashboard-content">
            <div className="messages-section">
              <h2>Client Messages</h2>
              <div className="messages-container">
                {recentMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`message-card ${message.unread ? "unread" : ""}`}
                  >
                    <div className="message-avatar">
                      {message.clientName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="message-details">
                      <div className="message-header">
                        <h4>{message.clientName}</h4>
                        <span className="time">{message.time}</span>
                      </div>
                      <p className="message-text">{message.message}</p>
                      <div className="message-actions">
                        <button className="btn btn-primary">
                          <i className="fas fa-reply"></i>
                          Reply
                        </button>
                        <button className="btn btn-secondary">
                          <i className="fas fa-phone"></i>
                          Call
                        </button>
                      </div>
                    </div>
                    {message.unread && <div className="unread-indicator"></div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="dashboard-content">
            <div className="profile-section">
              <h2>Profile Settings</h2>
              <div className="profile-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-input"
                      defaultValue={user?.name || "Dr. Sarah Johnson"}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Specialization</label>
                    <select className="form-select">
                      <option>Criminal Law</option>
                      <option>Civil Law</option>
                      <option>Corporate Law</option>
                      <option>Family Law</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Consultation Fee</label>
                    <input
                      type="number"
                      className="form-input"
                      defaultValue="2500"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Instant Fee</label>
                    <input
                      type="number"
                      className="form-input"
                      defaultValue="3500"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Bio</label>
                  <textarea
                    className="form-textarea"
                    rows="4"
                    defaultValue="Dr. Sarah Johnson is a highly experienced criminal defense attorney with over 8 years of practice."
                  ></textarea>
                </div>
                <button className="btn btn-primary">
                  <i className="fas fa-save"></i>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LawyerDashboard;
