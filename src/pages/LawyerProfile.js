import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./LawyerProfile.css";

const LawyerProfile = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("overview");

  // Mock lawyer data - in real app, this would come from API
  const lawyer = {
    id: parseInt(id),
    name: "Dr. Sarah Johnson",
    specialization: "Criminal Law",
    experience: "8 years",
    rating: 4.9,
    reviews: 127,
    location: "Mumbai, Maharashtra",
    consultationFee: 2500,
    instantFee: 3500,
    availability: "Available",
    languages: ["English", "Hindi", "Marathi"],
    education: "LLM, Harvard Law School",
    barNumber: "MH/1234/2015",
    description:
      "Dr. Sarah Johnson is a highly experienced criminal defense attorney with over 8 years of practice. She has successfully handled numerous high-profile cases and is known for her meticulous approach to legal research and courtroom advocacy.",
    image: null,
    achievements: [
      "Best Criminal Lawyer Award 2023",
      "Top 10 Lawyers in Mumbai - Legal Times",
      "100+ Successful Cases",
    ],
    areasOfPractice: [
      "Criminal Defense",
      "Bail Applications",
      "Criminal Appeals",
      "White Collar Crimes",
      "Drug Offenses",
      "Domestic Violence",
    ],
    clientReviews: [
      {
        id: 1,
        clientName: "Rajesh Kumar",
        rating: 5,
        comment:
          "Excellent lawyer! She helped me get bail in a very difficult case. Highly recommended.",
        date: "2024-01-10",
      },
      {
        id: 2,
        clientName: "Priya Sharma",
        rating: 5,
        comment:
          "Dr. Johnson is very professional and knowledgeable. She explained everything clearly and got me the best possible outcome.",
        date: "2024-01-05",
      },
      {
        id: 3,
        clientName: "Amit Patel",
        rating: 4,
        comment:
          "Good experience overall. She was responsive and handled my case efficiently.",
        date: "2023-12-28",
      },
    ],
    availability: {
      monday: "9:00 AM - 6:00 PM",
      tuesday: "9:00 AM - 6:00 PM",
      wednesday: "9:00 AM - 6:00 PM",
      thursday: "9:00 AM - 6:00 PM",
      friday: "9:00 AM - 6:00 PM",
      saturday: "10:00 AM - 4:00 PM",
      sunday: "Closed",
    },
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < Math.floor(rating) ? "filled" : ""}`}
      ></i>
    ));
  };

  return (
    <div className="lawyer-profile">
      <div className="container">
        <div className="profile-header">
          <div className="lawyer-info">
            <div className="lawyer-avatar">
              {lawyer.image ? (
                <img src={lawyer.image} alt={lawyer.name} />
              ) : (
                <span>
                  {lawyer.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              )}
            </div>
            <div className="lawyer-details">
              <h1>{lawyer.name}</h1>
              <p className="specialization">{lawyer.specialization}</p>
              <div className="rating-section">
                <div className="rating">
                  {renderStars(lawyer.rating)}
                  <span className="rating-number">{lawyer.rating}</span>
                </div>
                <span className="reviews-count">
                  ({lawyer.reviews} reviews)
                </span>
              </div>
              <div className="location">
                <i className="fas fa-map-marker-alt"></i>
                {lawyer.location}
              </div>
              <div className="experience">
                <i className="fas fa-briefcase"></i>
                {lawyer.experience} experience
              </div>
              <div className="languages">
                <i className="fas fa-language"></i>
                {lawyer.languages.join(", ")}
              </div>
            </div>
          </div>
          <div className="booking-section">
            <div className="pricing-card">
              <h3>Consultation Fees</h3>
              <div className="pricing-option">
                <div className="pricing-info">
                  <h4>Regular Consultation</h4>
                  <p>Standard appointment</p>
                </div>
                <div className="price">₹{lawyer.consultationFee}</div>
              </div>
              {lawyer.instantFee && (
                <div className="pricing-option instant">
                  <div className="pricing-info">
                    <h4>Instant Consultation</h4>
                    <p>Immediate video call</p>
                  </div>
                  <div className="price">₹{lawyer.instantFee}</div>
                </div>
              )}
              <div className="availability-status">
                <span className={`status ${lawyer.availability.toLowerCase()}`}>
                  <i className="fas fa-circle"></i>
                  {lawyer.availability}
                </span>
              </div>
              <Link
                to={`/book-consultation/${lawyer.id}`}
                className="btn btn-primary booking-btn"
              >
                <i className="fas fa-calendar-plus"></i>
                Book Consultation
              </Link>
            </div>
          </div>
        </div>

        <div className="profile-tabs">
          <button
            className={`tab ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <i className="fas fa-info-circle"></i>
            Overview
          </button>
          <button
            className={`tab ${activeTab === "reviews" ? "active" : ""}`}
            onClick={() => setActiveTab("reviews")}
          >
            <i className="fas fa-star"></i>
            Reviews ({lawyer.reviews})
          </button>
          <button
            className={`tab ${activeTab === "availability" ? "active" : ""}`}
            onClick={() => setActiveTab("availability")}
          >
            <i className="fas fa-clock"></i>
            Availability
          </button>
        </div>

        <div className="profile-content">
          {activeTab === "overview" && (
            <div className="overview-tab">
              <div className="content-section">
                <h3>About</h3>
                <p>{lawyer.description}</p>
              </div>

              <div className="content-section">
                <h3>Education & Credentials</h3>
                <div className="education-item">
                  <i className="fas fa-graduation-cap"></i>
                  <div>
                    <h4>{lawyer.education}</h4>
                    <p>Bar Number: {lawyer.barNumber}</p>
                  </div>
                </div>
              </div>

              <div className="content-section">
                <h3>Achievements</h3>
                <ul className="achievements-list">
                  {lawyer.achievements.map((achievement, index) => (
                    <li key={index}>
                      <i className="fas fa-trophy"></i>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="content-section">
                <h3>Areas of Practice</h3>
                <div className="practice-areas">
                  {lawyer.areasOfPractice.map((area, index) => (
                    <span key={index} className="practice-tag">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="reviews-tab">
              <div className="reviews-summary">
                <div className="rating-breakdown">
                  <h3>Rating Breakdown</h3>
                  <div className="rating-stats">
                    <div className="rating-stat">
                      <span>5 stars</span>
                      <div className="progress-bar">
                        <div
                          className="progress"
                          style={{ width: "85%" }}
                        ></div>
                      </div>
                      <span>85%</span>
                    </div>
                    <div className="rating-stat">
                      <span>4 stars</span>
                      <div className="progress-bar">
                        <div
                          className="progress"
                          style={{ width: "12%" }}
                        ></div>
                      </div>
                      <span>12%</span>
                    </div>
                    <div className="rating-stat">
                      <span>3 stars</span>
                      <div className="progress-bar">
                        <div className="progress" style={{ width: "2%" }}></div>
                      </div>
                      <span>2%</span>
                    </div>
                    <div className="rating-stat">
                      <span>2 stars</span>
                      <div className="progress-bar">
                        <div className="progress" style={{ width: "1%" }}></div>
                      </div>
                      <span>1%</span>
                    </div>
                    <div className="rating-stat">
                      <span>1 star</span>
                      <div className="progress-bar">
                        <div className="progress" style={{ width: "0%" }}></div>
                      </div>
                      <span>0%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="reviews-list">
                <h3>Client Reviews</h3>
                {lawyer.clientReviews.map((review) => (
                  <div key={review.id} className="review-card">
                    <div className="review-header">
                      <div className="client-info">
                        <div className="client-avatar">
                          {review.clientName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <h4>{review.clientName}</h4>
                          <div className="review-rating">
                            {renderStars(review.rating)}
                          </div>
                        </div>
                      </div>
                      <span className="review-date">{review.date}</span>
                    </div>
                    <p className="review-comment">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "availability" && (
            <div className="availability-tab">
              <h3>Weekly Schedule</h3>
              <div className="schedule-grid">
                {Object.entries(lawyer.availability).map(([day, time]) => (
                  <div key={day} className="schedule-item">
                    <div className="day">
                      {day.charAt(0).toUpperCase() + day.slice(1)}
                    </div>
                    <div className="time">{time}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LawyerProfile;
