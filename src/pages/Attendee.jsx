import React from "react";
import { FaUserFriends, FaEnvelope, FaBuilding } from "react-icons/fa";

const Attendee = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #001a1a 0%, #1a0b00 100%)",
        color: "#f5f5f5",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "3rem 2rem",
      }}
    >
      {/* Header */}
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: "900",
          background: "linear-gradient(90deg, #00ffcc, orange)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textTransform: "uppercase",
          letterSpacing: "2px",
          marginBottom: "1rem",
        }}
      >
        Attendee Management
      </h1>

      <p
        style={{
          maxWidth: "800px",
          fontSize: "1.2rem",
          lineHeight: "1.8",
          color: "#d1d1d1",
          marginBottom: "3rem",
        }}
      >
        Keep track of all registered attendees for your conferences. View their details, manage their profiles, and ensure smooth registration and communication.
      </p>

      {/* Feature Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem",
          width: "100%",
          maxWidth: "1000px",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(145deg, rgba(0,255,255,0.2), rgba(255,165,0,0.1))",
            borderRadius: "15px",
            padding: "2rem",
            boxShadow: "0 0 15px rgba(0,0,0,0.5)",
          }}
        >
          <FaUserFriends size={50} color="orange" />
          <h3 style={{ marginTop: "1rem", color: "#fff" }}>Attendee Profiles</h3>
          <p style={{ color: "#ccc" }}>
            View and manage attendee information including name, email, and organization.
          </p>
        </div>

        <div
          style={{
            background:
              "linear-gradient(145deg, rgba(0,255,255,0.2), rgba(255,165,0,0.1))",
            borderRadius: "15px",
            padding: "2rem",
            boxShadow: "0 0 15px rgba(0,0,0,0.5)",
          }}
        >
          <FaEnvelope size={50} color="orange" />
          <h3 style={{ marginTop: "1rem", color: "#fff" }}>Email Communication</h3>
          <p style={{ color: "#ccc" }}>
            Send updates and confirmations to attendees directly from the system.
          </p>
        </div>

        <div
          style={{
            background:
              "linear-gradient(145deg, rgba(0,255,255,0.2), rgba(255,165,0,0.1))",
            borderRadius: "15px",
            padding: "2rem",
            boxShadow: "0 0 15px rgba(0,0,0,0.5)",
          }}
        >
          <FaBuilding size={50} color="orange" />
          <h3 style={{ marginTop: "1rem", color: "#fff" }}>Organization Insights</h3>
          <p style={{ color: "#ccc" }}>
            Analyze attendee affiliations to understand your audience and tailor future events.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          marginTop: "4rem",
          fontSize: "0.9rem",
          color: "#999",
          borderTop: "1px solid rgba(255,255,255,0.2)",
          paddingTop: "1rem",
        }}
      >
        © {new Date().getFullYear()} ConferenceHub. All Rights Reserved.
      </footer>
    </div>
  );
};

export default Attendee;
