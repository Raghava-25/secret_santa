import { useState } from "react";

import CreateEvent from "./pages/CreateEvent";
import JoinEvent from "./pages/JoinEvent";
import AdminDashboard from "./pages/AdminDashboard";
import RevealSanta from "./pages/RevealSanta";

import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  // STEP 5: Secret Santa Random Draw
  const handleDraw = () => {
    const participants = JSON.parse(
      localStorage.getItem("secretSantaParticipants") || "[]",
    );

    if (participants.length < 2) {
      alert("At least 2 participants are required!");
      return;
    }

    // Shuffle participants
    const shuffled = [...participants];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    // Assign Secret Santa recipients
    const newAssignments = shuffled.map((person, index) => {
      const recipient = shuffled[(index + 1) % shuffled.length];

      return {
        santaId: person.id,
        santaName: person.name,
        santaEmail: person.email,

        recipientId: recipient.id,
        recipientName: recipient.name,
        recipientEmail: recipient.email,
      };
    });

    // Save assignments
    localStorage.setItem(
      "secretSantaAssignments",
      JSON.stringify(newAssignments),
    );

    alert("🎉 Secret Santa Draw Completed!");

    setPage("reveal");
  };

  // JOIN EVENT PAGE
  if (page === "join") {
    return <JoinEvent onBack={() => setPage("home")} />;
  }

  // CREATE EVENT PAGE
  if (page === "create") {
    return <CreateEvent onBack={() => setPage("home")} />;
  }

  // ADMIN DASHBOARD
  if (page === "admin") {
    return (
      <AdminDashboard onBack={() => setPage("home")} onDraw={handleDraw} />
    );
  }

  // REVEAL SANTA PAGE
  if (page === "reveal") {
    return <RevealSanta onBack={() => setPage("home")} />;
  }

  // LANDING PAGE
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">
          🎅 Secret<span>Santa</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#features">Features</a>
        </div>

        <div className="hero-buttons">
          <button className="nav-button" onClick={() => setPage("join")}>
            Join Event
          </button>

          <button className="nav-button" onClick={() => setPage("admin")}>
            Admin Dashboard
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="tag">✨ Make this Christmas special</div>

          <h1>
            Share the joy.
            <br />
            <span>Keep it secret!</span>
          </h1>

          <p>
            Bring your team together with a little mystery, thoughtful gifts,
            and lots of Christmas fun. Your Secret Santa adventure starts here!
          </p>

          <div className="hero-buttons">
            <button
              className="primary-button"
              onClick={() => setPage("create")}
            >
              Create an Event 🎁
            </button>

            <button
              className="secondary-button"
              onClick={() => setPage("join")}
            >
              Join an Event →
            </button>
          </div>

          <div className="hero-note">🎄 Simple • Fun • Completely Secret</div>
        </div>

        {/* GIFT CARD */}
        <div className="hero-image">
          <div className="gift-card">
            <div className="gift-emoji">🎁</div>

            <h3>A little surprise</h3>

            <p>Someone special is waiting for your gift!</p>

            <div className="gift-decoration">❄️ ✨ 🎄</div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span>THE MAGIC BEGINS</span>

          <h2>How does it work?</h2>

          <p>Four simple steps to make someone's Christmas special.</p>
        </div>

        <div className="steps">
          <div className="step-card">
            <div className="step-icon">📅</div>
            <h3>Create an Event</h3>
            <p>Create your office Secret Santa event and share its link.</p>
            <span>01</span>
          </div>

          <div className="step-card">
            <div className="step-icon">👥</div>
            <h3>Invite Friends</h3>
            <p>Let everyone register with their name and email.</p>
            <span>02</span>
          </div>

          <div className="step-card">
            <div className="step-icon">🎲</div>
            <h3>Random Draw</h3>
            <p>Everyone gets a randomly assigned person to surprise.</p>
            <span>03</span>
          </div>

          <div className="step-card">
            <div className="step-icon">🎁</div>
            <h3>Exchange Gifts</h3>
            <p>Bring your gifts and reveal the Christmas surprises!</p>
            <span>04</span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <span>WHY SECRET SANTA?</span>
          <h2>Everything in one place</h2>
        </div>

        <div className="features">
          <div className="feature">
            <h3>🎯 Easy Registration</h3>
            <p>Join using a simple event link. No account required.</p>
          </div>

          <div className="feature">
            <h3>🔒 Private Assignments</h3>
            <p>Keep everyone's Secret Santa assignment confidential.</p>
          </div>

          <div className="feature">
            <h3>🎄 Easy Event Management</h3>
            <p>Manage participants and control your event from one place.</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h2>🎅 Secret Santa</h2>

        <p>Made with ❤️ for the Christmas season.</p>

        <small>© 2026 Secret Santa. Spread happiness!</small>
      </footer>
    </div>
  );
}

export default App;
