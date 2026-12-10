import { useState } from "react";
import { ArrowLeft, Gift, CalendarDays, Sparkles } from "lucide-react";
import "../App.css";

function CreateEvent({ onBack }) {
  const [form, setForm] = useState({
    eventName: "Office Secret Santa 2026",
    organizer: "",
    eventDate: "",
    deadline: "",
    budget: "500",
    description: "Let's celebrate Christmas together!",
  });

  const [eventLink, setEventLink] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const eventId = crypto.randomUUID().slice(0, 8);

    const link = `${window.location.origin}/join/${eventId}`;

    setEventLink(link);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(eventLink);
      alert("Event link copied!");
    } catch {
      alert("Please copy the event link manually.");
    }
  };

  return (
    <div className="create-page">
      <nav className="create-navbar">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={18} /> Back to Home
        </button>

        <div className="logo">
          🎅 Secret<span>Santa</span>
        </div>
      </nav>

      <div className="create-container">
        <div className="create-heading">
          <div className="create-icon">
            <Gift size={35} />
          </div>

          <span className="create-tag">ORGANIZER DASHBOARD</span>

          <h1>Create Your Secret Santa Event</h1>

          <p>
            Set up your event and invite your colleagues to join the Christmas
            celebration.
          </p>
        </div>

        <form className="event-form" onSubmit={handleSubmit}>
          <h2>
            <Sparkles size={20} />
            Event Details
          </h2>

          <div className="form-group">
            <label>Event Name</label>
            <input
              type="text"
              name="eventName"
              value={form.eventName}
              onChange={handleChange}
              placeholder="Enter event name"
              required
            />
          </div>

          <div className="form-group">
            <label>Organizer Name</label>
            <input
              type="text"
              name="organizer"
              value={form.organizer}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>
                <CalendarDays size={15} />
                Event Date
              </label>
              <input
                type="date"
                name="eventDate"
                value={form.eventDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>
                <CalendarDays size={15} />
                Registration Deadline
              </label>
              <input
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Gift Budget (₹)</label>
            <input
              type="number"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label>Event Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows="4"
              placeholder="Write something about your event..."
            />
          </div>

          <button type="submit" className="create-submit">
            Create Event 🎄
          </button>
        </form>

        {eventLink && (
          <div className="event-success">
            <h2>🎉 Event Created!</h2>

            <p>Your temporary event link:</p>

            <div className="link-box">
              <input value={eventLink} readOnly />
              <button onClick={copyLink}>Copy Link</button>
            </div>

            <p className="link-note">
              This is a frontend demonstration. Your event is not yet saved to a
              database.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CreateEvent;
