import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ConsultationBooking.css";

const ConsultationBooking = () => {
  const { lawyerId } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    consultationType: "regular",
    date: "",
    time: "",
    duration: "30",
    problemDescription: "",
    urgency: "normal",
    preferredLanguage: "English",
    contactMethod: "video",
    additionalNotes: "",
  });

  // Mock lawyer data
  const lawyer = {
    id: parseInt(lawyerId),
    name: "Dr. Sarah Johnson",
    specialization: "Criminal Law",
    consultationFee: 2500,
    instantFee: 3500,
    availability: "Available",
  };

  const timeSlots = [
    "9:00 AM",
    "9:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "2:00 PM",
    "2:30 PM",
    "3:00 PM",
    "3:30 PM",
    "4:00 PM",
    "4:30 PM",
    "5:00 PM",
    "5:30 PM",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const calculateTotal = () => {
    let basePrice =
      formData.consultationType === "instant"
        ? lawyer.instantFee
        : lawyer.consultationFee;
    let total = basePrice;

    // Add urgency charges
    if (formData.urgency === "urgent") {
      total += 500;
    } else if (formData.urgency === "emergency") {
      total += 1000;
    }

    // Add duration charges
    if (formData.duration === "60") {
      total += 1000;
    } else if (formData.duration === "90") {
      total += 2000;
    }

    return total;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real app, this would submit to backend
    alert(
      "Consultation booked successfully! You will receive a confirmation email shortly."
    );
    navigate("/user-dashboard");
  };

  const renderStep1 = () => (
    <div className="booking-step">
      <h2>Select Consultation Type</h2>
      <div className="consultation-types">
        <label
          className={`consultation-type ${
            formData.consultationType === "regular" ? "selected" : ""
          }`}
        >
          <input
            type="radio"
            name="consultationType"
            value="regular"
            checked={formData.consultationType === "regular"}
            onChange={handleChange}
          />
          <div className="type-content">
            <div className="type-icon">
              <i className="fas fa-calendar-alt"></i>
            </div>
            <div className="type-info">
              <h3>Regular Consultation</h3>
              <p>Schedule an appointment for a specific date and time</p>
              <div className="type-price">₹{lawyer.consultationFee}</div>
            </div>
          </div>
        </label>

        <label
          className={`consultation-type ${
            formData.consultationType === "instant" ? "selected" : ""
          }`}
        >
          <input
            type="radio"
            name="consultationType"
            value="instant"
            checked={formData.consultationType === "instant"}
            onChange={handleChange}
          />
          <div className="type-content">
            <div className="type-icon instant">
              <i className="fas fa-video"></i>
            </div>
            <div className="type-info">
              <h3>Instant Consultation</h3>
              <p>Get immediate legal advice via video call</p>
              <div className="type-price">₹{lawyer.instantFee}</div>
            </div>
          </div>
        </label>
      </div>

      <div className="form-group">
        <label className="form-label">Consultation Duration</label>
        <select
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          className="form-select"
        >
          <option value="30">30 minutes</option>
          <option value="60">60 minutes (+₹1,000)</option>
          <option value="90">90 minutes (+₹2,000)</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Urgency Level</label>
        <select
          name="urgency"
          value={formData.urgency}
          onChange={handleChange}
          className="form-select"
        >
          <option value="normal">Normal (No extra charge)</option>
          <option value="urgent">Urgent (+₹500)</option>
          <option value="emergency">Emergency (+₹1,000)</option>
        </select>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="booking-step">
      <h2>Schedule Your Consultation</h2>

      {formData.consultationType === "regular" && (
        <>
          <div className="form-group">
            <label className="form-label">Select Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="form-input"
              min={new Date().toISOString().split("T")[0]}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Select Time</label>
            <div className="time-slots">
              {timeSlots.map((time) => (
                <label
                  key={time}
                  className={`time-slot ${
                    formData.time === time ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="time"
                    value={time}
                    checked={formData.time === time}
                    onChange={handleChange}
                  />
                  {time}
                </label>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="form-group">
        <label className="form-label">Contact Method</label>
        <div className="contact-methods">
          <label
            className={`contact-method ${
              formData.contactMethod === "video" ? "selected" : ""
            }`}
          >
            <input
              type="radio"
              name="contactMethod"
              value="video"
              checked={formData.contactMethod === "video"}
              onChange={handleChange}
            />
            <div className="method-content">
              <i className="fas fa-video"></i>
              <span>Video Call</span>
            </div>
          </label>
          <label
            className={`contact-method ${
              formData.contactMethod === "phone" ? "selected" : ""
            }`}
          >
            <input
              type="radio"
              name="contactMethod"
              value="phone"
              checked={formData.contactMethod === "phone"}
              onChange={handleChange}
            />
            <div className="method-content">
              <i className="fas fa-phone"></i>
              <span>Phone Call</span>
            </div>
          </label>
          <label
            className={`contact-method ${
              formData.contactMethod === "chat" ? "selected" : ""
            }`}
          >
            <input
              type="radio"
              name="contactMethod"
              value="chat"
              checked={formData.contactMethod === "chat"}
              onChange={handleChange}
            />
            <div className="method-content">
              <i className="fas fa-comments"></i>
              <span>Chat</span>
            </div>
          </label>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Preferred Language</label>
        <select
          name="preferredLanguage"
          value={formData.preferredLanguage}
          onChange={handleChange}
          className="form-select"
        >
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
          <option value="Marathi">Marathi</option>
          <option value="Other">Other</option>
        </select>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="booking-step">
      <h2>Describe Your Legal Issue</h2>

      <div className="form-group">
        <label className="form-label">Problem Description *</label>
        <textarea
          name="problemDescription"
          value={formData.problemDescription}
          onChange={handleChange}
          className="form-textarea"
          rows="6"
          placeholder="Please provide a detailed description of your legal issue..."
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label">Additional Notes</label>
        <textarea
          name="additionalNotes"
          value={formData.additionalNotes}
          onChange={handleChange}
          className="form-textarea"
          rows="4"
          placeholder="Any additional information you'd like to share..."
        />
      </div>

      <div className="booking-summary">
        <h3>Booking Summary</h3>
        <div className="summary-item">
          <span>Lawyer:</span>
          <span>
            {lawyer.name} - {lawyer.specialization}
          </span>
        </div>
        <div className="summary-item">
          <span>Consultation Type:</span>
          <span>
            {formData.consultationType === "instant" ? "Instant" : "Regular"}
          </span>
        </div>
        {formData.consultationType === "regular" && (
          <>
            <div className="summary-item">
              <span>Date:</span>
              <span>{formData.date}</span>
            </div>
            <div className="summary-item">
              <span>Time:</span>
              <span>{formData.time}</span>
            </div>
          </>
        )}
        <div className="summary-item">
          <span>Duration:</span>
          <span>{formData.duration} minutes</span>
        </div>
        <div className="summary-item">
          <span>Contact Method:</span>
          <span>{formData.contactMethod}</span>
        </div>
        <div className="summary-item total">
          <span>Total Amount:</span>
          <span>₹{calculateTotal()}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="consultation-booking">
      <div className="container">
        <div className="booking-header">
          <h1>Book Consultation</h1>
          <p>Schedule a consultation with {lawyer.name}</p>
        </div>

        <div className="booking-progress">
          <div className={`progress-step ${step >= 1 ? "active" : ""}`}>
            <div className="step-number">1</div>
            <span>Consultation Type</span>
          </div>
          <div className={`progress-step ${step >= 2 ? "active" : ""}`}>
            <div className="step-number">2</div>
            <span>Schedule</span>
          </div>
          <div className={`progress-step ${step >= 3 ? "active" : ""}`}>
            <div className="step-number">3</div>
            <span>Details</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="booking-content">
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
          </div>

          <div className="booking-actions">
            {step > 1 && (
              <button
                type="button"
                onClick={handlePrevious}
                className="btn btn-secondary"
              >
                <i className="fas fa-arrow-left"></i>
                Previous
              </button>
            )}
            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="btn btn-primary"
              >
                Next
                <i className="fas fa-arrow-right"></i>
              </button>
            ) : (
              <button type="submit" className="btn btn-success">
                <i className="fas fa-check"></i>
                Confirm Booking
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ConsultationBooking;
