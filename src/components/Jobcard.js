import React, { useState } from "react";

function JobCard({ job }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      style={{
        ...styles.card,
        transform: hover ? "scale(1.03)" : "scale(1)",
        boxShadow: hover
          ? "0 8px 25px rgba(0,0,0,0.2)"
          : "0 4px 15px rgba(0,0,0,0.1)",
        borderColor: hover ? "#0284c7" : "#ddd",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <h3 style={styles.title}>{job.title}</h3>
      <p style={styles.company}><strong>Company:</strong> {job.company}</p>
      <span style={styles.category}>{job.category}</span>
      <p style={styles.location}><strong>Location:</strong> {job.location}</p>
      <p style={styles.description}>{job.description}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    width: "calc(33% - 20px)",
    boxSizing: "border-box",
    minWidth: "250px",
    flex: "1 1 300px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    cursor: "pointer",
  },
  title: {
    color: "#1e293b",
    fontSize: "20px",
    marginBottom: "5px",
  },
  company: {
    color: "#2563eb",
    fontWeight: "500",
  },
  category: {
    alignSelf: "flex-start",
    padding: "4px 10px",
    borderRadius: "12px",
    backgroundColor: "#e0f2fe",
    color: "#0284c7",
    fontSize: "12px",
    fontWeight: "600",
    marginBottom: "5px",
  },
  location: {
    color: "#4b5563",
    fontWeight: "500",
  },
  description: {
    color: "#374151",
    fontSize: "14px",
    lineHeight: "1.4",
  },
};

export default JobCard;
