import React from "react";
import { Link } from "react-router-dom";
import "./CategorySelection.css";

const CategorySelection = () => {
  const categories = [
    {
      id: "criminal",
      name: "Criminal Law",
      icon: "fas fa-handcuffs",
      description:
        "Defense against criminal charges, bail applications, and criminal proceedings",
      lawyerCount: 45,
      avgPrice: "₹2,500",
    },
    {
      id: "civil",
      name: "Civil Law",
      icon: "fas fa-balance-scale",
      description: "Property disputes, contract matters, and civil litigation",
      lawyerCount: 38,
      avgPrice: "₹3,000",
    },
    {
      id: "corporate",
      name: "Corporate Law",
      icon: "fas fa-building",
      description:
        "Business formation, mergers, acquisitions, and corporate compliance",
      lawyerCount: 52,
      avgPrice: "₹5,000",
    },
    {
      id: "family",
      name: "Family Law",
      icon: "fas fa-heart",
      description: "Divorce, custody, adoption, and family dispute resolution",
      lawyerCount: 41,
      avgPrice: "₹2,800",
    },
    {
      id: "property",
      name: "Property Law",
      icon: "fas fa-home",
      description:
        "Real estate transactions, property disputes, and land matters",
      lawyerCount: 35,
      avgPrice: "₹3,200",
    },
    {
      id: "tax",
      name: "Tax Law",
      icon: "fas fa-calculator",
      description: "Tax planning, compliance, and dispute resolution",
      lawyerCount: 28,
      avgPrice: "₹4,000",
    },
    {
      id: "immigration",
      name: "Immigration Law",
      icon: "fas fa-passport",
      description: "Visa applications, citizenship, and immigration matters",
      lawyerCount: 22,
      avgPrice: "₹3,500",
    },
    {
      id: "employment",
      name: "Employment Law",
      icon: "fas fa-briefcase",
      description: "Labor disputes, workplace issues, and employment contracts",
      lawyerCount: 31,
      avgPrice: "₹2,200",
    },
    {
      id: "intellectual",
      name: "Intellectual Property",
      icon: "fas fa-lightbulb",
      description: "Patents, trademarks, copyrights, and IP protection",
      lawyerCount: 19,
      avgPrice: "₹4,500",
    },
  ];

  return (
    <div className="category-selection">
      <div className="container">
        <div className="page-header">
          <h1>Choose Your Legal Category</h1>
          <p>Select the area of law that best matches your legal needs</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/lawyers/${category.id}`}
              className="category-card"
            >
              <div className="category-icon">
                <i className={category.icon}></i>
              </div>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <div className="category-stats">
                <div className="stat">
                  <span className="stat-number">{category.lawyerCount}</span>
                  <span className="stat-label">Lawyers</span>
                </div>
                <div className="stat">
                  <span className="stat-number">{category.avgPrice}</span>
                  <span className="stat-label">Avg. Price</span>
                </div>
              </div>
              <div className="category-action">
                <span>Find Lawyers</span>
                <i className="fas fa-arrow-right"></i>
              </div>
            </Link>
          ))}
        </div>

        <div className="help-section">
          <div className="help-card">
            <div className="help-icon">
              <i className="fas fa-question-circle"></i>
            </div>
            <div className="help-content">
              <h3>Not Sure Which Category?</h3>
              <p>
                Our legal experts can help you identify the right category for
                your specific situation.
              </p>
              <button className="btn btn-secondary">
                <i className="fas fa-phone"></i>
                Get Help
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategorySelection;
