import { useState, useEffect } from "react";
import {
  Users,
  Search,
  Trash2,
  ArrowLeft,
  Gift,
  Mail,
  Building2,
  Shuffle,
} from "lucide-react";
import "../App.css";

function AdminDashboard({ onBack, onDraw }) {
  const [participants, setParticipants] = useState([]);
  const [search, setSearch] = useState("");

  // Load registered participants
  useEffect(() => {
    const savedParticipants = JSON.parse(
      localStorage.getItem("secretSantaParticipants") || "[]",
    );

    setParticipants(savedParticipants);
  }, []);

  // Remove participant
  const removeParticipant = (id) => {
    const updated = participants.filter((person) => person.id !== id);

    setParticipants(updated);

    localStorage.setItem("secretSantaParticipants", JSON.stringify(updated));
  };

  // Search participants
  const filteredParticipants = participants.filter((person) =>
    `${person.name} ${person.email} ${person.department || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div className="dashboard-page">
      {/* Navbar */}
      <nav className="create-navbar">
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={18} />
          Home
        </button>

        <div className="logo">
          🎅 Secret<span>Santa</span>
        </div>
      </nav>

      <div className="dashboard-container">
        {/* Heading */}
        <div className="dashboard-heading">
          <span className="create-tag">ORGANIZER PANEL</span>
          <h1>Admin Dashboard 🎄</h1>
          <p>Manage your Secret Santa participants.</p>
        </div>

        {/* Statistics */}
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">
              <Users size={25} />
            </div>

            <div>
              <h3>{participants.length}</h3>
              <p>Total Participants</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Gift size={25} />
            </div>

            <div>
              <h3>{participants.length}</h3>
              <p>Registered Members</p>
            </div>
          </div>
        </div>

        {/* Participants */}
        <div className="participants-section">
          <div className="participants-header">
            <div>
              <h2>Participants</h2>
              <p>People who joined your Secret Santa event.</p>
            </div>

            <div className="search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search participants..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filteredParticipants.length > 0 ? (
            <div className="participants-table-wrapper">
              <table className="participants-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Department</th>
                    <th>Gift Preferences</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredParticipants.map((person) => (
                    <tr key={person.id}>
                      <td>
                        <strong>{person.name}</strong>
                      </td>

                      <td>{person.email}</td>

                      <td>{person.department || "Not specified"}</td>

                      <td>{person.preferences || "Not specified"}</td>

                      <td>
                        <button
                          className="delete-button"
                          onClick={() => removeParticipant(person.id)}
                          title="Remove participant"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-participants">
              <Users size={45} />

              <h3>No Participants Found</h3>

              <p>Share your event link to invite employees.</p>
            </div>
          )}

          {/* Draw Button */}
          <div className="draw-section">
            <div>
              <h3>Ready for the big surprise?</h3>
              <p>Once registration is complete, assign Secret Santas.</p>
            </div>

            <button
              className="draw-button"
              onClick={onDraw}
              disabled={participants.length < 2}
            >
              <Shuffle size={18} />
              Start Secret Santa Draw
            </button>
          </div>

          {participants.length < 2 && (
            <p className="draw-note">At least 2 participants are required.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
