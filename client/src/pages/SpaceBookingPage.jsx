
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SpaceBookingPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    space: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (formData.endTime <= formData.startTime) {
      setError("End time must be later than start time.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/bookings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking failed");
      }

      setMessage("Space booked successfully!");

      setFormData({
        space: "",
        date: "",
        startTime: "",
        endTime: "",
      });
    } catch (err) {
      setError(err.message || "Unable to complete booking.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-container">
      <h2>Book a Study Space</h2>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Select Space</label>

          <select
            name="space"
            value={formData.space}
            onChange={handleChange}
            required
          >
            <option value="">Choose a space</option>
            <option value="Study Room 1">Study Room 1</option>
            <option value="Study Room 2">Study Room 2</option>
            <option value="Computer Lab">Computer Lab</option>
            <option value="Meeting Room">Meeting Room</option>
          </select>
        </div>

        <div>
          <label>Date</label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            required
          />
        </div>

        <div>
          <label>Start Time</label>

          <input
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>End Time</label>

          <input
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Booking..." : "Book Space"}
        </button>
      </form>

      <button onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
};

export default SpaceBookingPage;
