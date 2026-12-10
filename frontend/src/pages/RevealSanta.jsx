import { useState } from "react";
import { Gift, ArrowLeft, Sparkles } from "lucide-react";
import "../App.css";

function RevealSanta({ onBack }) {
  const [email, setEmail] = useState("");
  const [assignment, setAssignment] = useState(null);
  const [error, setError] = useState("");

  const handleReveal = (e) => {
    e.preventDefault();

    const assignments = JSON.parse(
      localStorage.getItem("secretSantaAssignments") || "[]",
    );

    const result = assignments.find(
      (person) => person.santaEmail === email.trim().toLowerCase(),
    );

    if (!result) {
      setError("No assignment found for this email address.");
      setAssignment(null);
      return;
    }

    setError("");
    setAssignment(result);
  };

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

          <span className="create-tag">THE SECRET REVEAL</span>

          <h1>Discover Your Santa Gift! 🎁</h1>

          <p>
            Enter your registered email address to discover whom you need to
            surprise.
          </p>
        </div>

        <form className="event-form" onSubmit={handleReveal}>
          <div className="form-group">
            <label>Your Registered Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your registered email"
              required
            />
          </div>

          <button className="create-submit" type="submit">
            Reveal My Person 🎄
          </button>
        </form>

        {error && (
          <div className="event-success">
            <p>{error}</p>
          </div>
        )}

        {assignment && (
          <div className="event-success reveal-result">
            <Sparkles size={35} />

            <h2>Congratulations, {assignment.santaName}!</h2>

            <p>Your Secret Santa recipient is:</p>

            <h1>🎁 {assignment.recipientName}</h1>

            <p>Time to make their Christmas special!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default RevealSanta;
