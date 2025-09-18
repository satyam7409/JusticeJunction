import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./LawyerListing.css";

const LawyerListing = () => {
  const { category } = useParams();
  const [sortBy, setSortBy] = useState("rating");
  const [filterBy, setFilterBy] = useState("all");

  const categoryInfo = {
    criminal: { name: "Criminal Law", icon: "fas fa-handcuffs" },
    civil: { name: "Civil Law", icon: "fas fa-balance-scale" },
    corporate: { name: "Corporate Law", icon: "fas fa-building" },
    family: { name: "Family Law", icon: "fas fa-heart" },
    property: { name: "Property Law", icon: "fas fa-home" },
    tax: { name: "Tax Law", icon: "fas fa-calculator" },
    immigration: { name: "Immigration Law", icon: "fas fa-passport" },
    employment: { name: "Employment Law", icon: "fas fa-briefcase" },
    intellectual: { name: "Intellectual Property", icon: "fas fa-lightbulb" },
  };

  const lawyers = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialization: "Criminal Law",
      experience: "8 years",
      rating: 4.9,
      reviews: 127,
      location: "Mumbai",
      consultationFee: 2500,
      instantFee: 3500,
      availability: "Available",
      languages: ["English", "Hindi"],
      education: "LLM, Harvard Law School",
      description:
        "Expert in criminal defense with 8+ years of experience in high-profile cases.",
      image: null,
    },
    {
      id: 2,
      name: "Adv. Michael Chen",
      specialization: "Corporate Law",
      experience: "12 years",
      rating: 4.8,
      reviews: 89,
      location: "Delhi",
      consultationFee: 5000,
      instantFee: 7000,
      availability: "Available",
      languages: ["English", "Mandarin"],
      education: "JD, Stanford Law School",
      description:
        "Corporate law specialist with extensive experience in M&A and compliance.",
      image: null,
    },
    {
      id: 3,
      name: "Adv. Priya Sharma",
      specialization: "Family Law",
      experience: "6 years",
      rating: 4.7,
      reviews: 156,
      location: "Bangalore",
      consultationFee: 2800,
      instantFee: 4000,
      availability: "Available",
      languages: ["English", "Hindi", "Kannada"],
      education: "LLB, NLSIU Bangalore",
      description:
        "Compassionate family law attorney specializing in divorce and custody cases.",
      image: null,
    },
    {
      id: 4,
      name: "Dr. Rajesh Kumar",
      specialization: "Property Law",
      experience: "15 years",
      rating: 4.9,
      reviews: 203,
      location: "Chennai",
      consultationFee: 3200,
      instantFee: 4500,
      availability: "Available",
      languages: ["English", "Tamil", "Hindi"],
      education: "LLM, University of Madras",
      description:
        "Property law expert with deep knowledge of real estate transactions and disputes.",
      image: null,
    },
    {
      id: 5,
      name: "Adv. Lisa Wang",
      specialization: "Tax Law",
      experience: "10 years",
      rating: 4.6,
      reviews: 78,
      location: "Pune",
      consultationFee: 4000,
      instantFee: 5500,
      availability: "Available",
      languages: ["English", "Mandarin"],
      education: "CPA, LLB",
      description:
        "Tax law specialist helping individuals and businesses with compliance and planning.",
      image: null,
    },
    {
      id: 6,
      name: "Dr. Ahmed Hassan",
      specialization: "Immigration Law",
      experience: "7 years",
      rating: 4.8,
      reviews: 92,
      location: "Hyderabad",
      consultationFee: 3500,
      instantFee: 5000,
      availability: "Available",
      languages: ["English", "Arabic", "Urdu"],
      education: "LLM, Osmania University",
      description:
        "Immigration law expert helping with visas, citizenship, and immigration matters.",
      image: null,
    },
  ];

  const filteredLawyers = lawyers.filter((lawyer) => {
    if (filterBy === "available") return lawyer.availability === "Available";
    if (filterBy === "instant") return lawyer.instantFee;
    return true;
  });

  const sortedLawyers = [...filteredLawyers].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "experience":
        return parseInt(b.experience) - parseInt(a.experience);
      case "price-low":
        return a.consultationFee - b.consultationFee;
      case "price-high":
        return b.consultationFee - a.consultationFee;
      default:
        return 0;
    }
  });

  return (
    <div className="lawyer-listing">
      <div className="container">
        <div className="page-header">
          <div className="category-info">
            <div className="category-icon">
              <i className={categoryInfo[category]?.icon || "fas fa-gavel"}></i>
            </div>
            <div>
              <h1>{categoryInfo[category]?.name || "Legal Services"}</h1>
              <p>{sortedLawyers.length} verified lawyers available</p>
            </div>
          </div>
        </div>

        <div className="filters-section">
          <div className="filters">
            <div className="filter-group">
              <label>Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="rating">Rating</option>
                <option value="experience">Experience</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Filter by:</label>
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
              >
                <option value="all">All Lawyers</option>
                <option value="available">Available Now</option>
                <option value="instant">Instant Consultation</option>
              </select>
            </div>
          </div>
        </div>

        <div className="lawyers-grid">
          {sortedLawyers.map((lawyer) => (
            <div key={lawyer.id} className="lawyer-card">
              <div className="lawyer-header">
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
                <div className="lawyer-info">
                  <h3>{lawyer.name}</h3>
                  <p className="specialization">{lawyer.specialization}</p>
                  <p className="location">
                    <i className="fas fa-map-marker-alt"></i>
                    {lawyer.location}
                  </p>
                </div>
                <div className="availability">
                  <span
                    className={`status ${lawyer.availability.toLowerCase()}`}
                  >
                    {lawyer.availability}
                  </span>
                </div>
              </div>

              <div className="lawyer-stats">
                <div className="stat">
                  <h4>{lawyer.rating}</h4>
                  <p>
                    <i className="fas fa-star rating"></i>
                    {lawyer.reviews} reviews
                  </p>
                </div>
                <div className="stat">
                  <h4>{lawyer.experience}</h4>
                  <p>Experience</p>
                </div>
                <div className="stat">
                  <h4>{lawyer.languages.length}</h4>
                  <p>Languages</p>
                </div>
              </div>

              <div className="lawyer-description">
                <p>{lawyer.description}</p>
                <div className="education">
                  <i className="fas fa-graduation-cap"></i>
                  {lawyer.education}
                </div>
                <div className="languages">
                  <i className="fas fa-language"></i>
                  {lawyer.languages.join(", ")}
                </div>
              </div>

              <div className="lawyer-pricing">
                <div className="pricing-info">
                  <h4>Regular Consultation</h4>
                  <p>Standard appointment</p>
                </div>
                <div className="price">₹{lawyer.consultationFee}</div>
              </div>

              {lawyer.instantFee && (
                <div className="lawyer-pricing instant">
                  <div className="pricing-info">
                    <h4>Instant Consultation</h4>
                    <p>Immediate video call</p>
                  </div>
                  <div className="price">₹{lawyer.instantFee}</div>
                </div>
              )}

              <div className="lawyer-actions">
                <Link to={`/lawyer/${lawyer.id}`} className="btn btn-secondary">
                  <i className="fas fa-eye"></i>
                  View Profile
                </Link>
                <Link
                  to={`/book-consultation/${lawyer.id}`}
                  className="btn btn-primary"
                >
                  <i className="fas fa-calendar-plus"></i>
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        {sortedLawyers.length === 0 && (
          <div className="no-lawyers">
            <i className="fas fa-search"></i>
            <h3>No lawyers found</h3>
            <p>
              Try adjusting your filters or check back later for new lawyers.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LawyerListing;
