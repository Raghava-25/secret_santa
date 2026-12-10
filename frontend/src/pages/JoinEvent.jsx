import { useState } from "react";
import { Gift, ArrowLeft, User, Mail } from "lucide-react";
import "../App.css";

function JoinEvent({ onBack }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    preferences: "",
    dislikes: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle registration
  const handleSubmit = (e) => {
    e.preventDefault();

    const savedParticipants = JSON.parse(
      localStorage.getItem("secretSantaParticipants") || "[]",
    );

    // Check duplicate email
    const alreadyRegistered = savedParticipants.some(
      (person) =>
        person.email.toLowerCase() === form.email.trim().toLowerCase(),
    );

    if (alreadyRegistered) {
      alert("This email is already registered!");
      return;
    }

    // Create participant
    const newParticipant = {
      id: crypto.randomUUID(),
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      department: form.department.trim(),
      preferences: form.preferences.trim(),
      dislikes: form.dislikes.trim(),
    };

    // Save participant
    savedParticipants.push(newParticipant);

    localStorage.setItem(
      "secretSantaParticipants",
      JSON.stringify(savedParticipants),
    );

    setSubmitted(true);
  };

  // Registration success page
  if (submitted) {
    return (
      <div className="create-page">
        <div className="create-container">
          <div className="event-success">
            <h1>🎉 You're Registered!</h1>

            <p>Welcome to Secret Santa, {form.name}!</p>

            <p>Your registration has been submitted successfully.</p>

            <button className="create-submit" onClick={onBack}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Registration Form
  return (
    <div className="create-page">
      <nav className="create-navbar">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={18} />
          Back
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

          <span className="create-tag">YOU'RE INVITED!</span>

          <h1>Join Secret Santa 🎄</h1>

          <p>
            Enter your details and become part of our Christmas celebration.
          </p>
        </div>

        <form className="event-form" onSubmit={handleSubmit}>
          <h2>
            <User size={20} />
            Participant Details
          </h2>

          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label>
              <Mail size={15} />
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Department (Optional)</label>

            <input
              type="text"
              name="department"
              value={form.department}
              onChange={handleChange}
              placeholder="Enter your department"
            />
          </div>

          <div className="form-group">
            <label>What gifts do you like?</label>

            <textarea
              name="preferences"
              value={form.preferences}
              onChange={handleChange}
              rows="3"
              placeholder="Example: Books, chocolates, gadgets..."
            />
          </div>

          <div className="form-group">
            <label>Anything you don't like?</label>

            <textarea
              name="dislikes"
              value={form.dislikes}
              onChange={handleChange}
              rows="3"
              placeholder="Mention any gift preferences..."
            />
          </div>

          <button type="submit" className="create-submit">
            Join Secret Santa 🎁
          </button>
        </form>
      </div>
    </div>
  );
}

export default JoinEvent;
