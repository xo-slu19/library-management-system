
import React, { useState } from "react";

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: "",
    date: "",
    startTime: "",
    endTime: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.endTime <= formData.startTime) {
      setMessage("End time must be after start time.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/space-bookings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Booking failed"
        );
      }

      setMessage("Space booked successfully!");

      setFormData({
        space: "",
        date: "",
        startTime: "",
        endTime: ""
      });

    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-container">
      <h2>Book a Library Space</h2>

      <p>Select your preferred library space and booking time.</p>

      {message && <p>{message}</p>}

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
            <option value="Study Room">Study Room</option>
            <option value="Discussion Room">Discussion Room</option>
            <option value="Computer Lab">Computer Lab</option>
            <option value="Reading Area">Reading Area</option>
          </select>
        </div>

        <div>
          <label>Booking Date</label>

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
    </div>
  );
}

export default SpaceBookingPage;
