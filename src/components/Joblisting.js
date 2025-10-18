import React, { useState, useEffect } from "react";
import JobCard from "./Jobcard";

function JobList({ searchQuery }) {
  const [jobs, setJobs] = useState([]);
  const [category, setCategory] = useState("");

  const fetchJobs = async () => {
    try {
      let url = "http://localhost:5000/jobs";
      const params = [];
      if (category) params.push(`category=${category}`);
      if (searchQuery) params.push(`q=${searchQuery}`);
      if (params.length) url += "?" + params.join("&");

      const response = await fetch(url);
      const data = await response.json();
      setJobs(data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [category, searchQuery]);

  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>Job Listings</h2>
      
      <div style={styles.filterContainer}>
        <label style={styles.label}>Filter by Category: </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.select}
        >
          <option value="">All</option>
          <option value="Design">Design</option>
          <option value="Development">Development</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>

      <div style={styles.grid}>
        {jobs.length ? (
          jobs.map((job, i) => <JobCard key={i} job={job} />)
        ) : (
          <p style={styles.noJobs}>No jobs found.</p>
        )}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "40px 20px",
    backgroundColor: "#f1f5f9",
  },
  heading: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#1e293b",
    textAlign: "center",
    marginBottom: "30px",
  },
  filterContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "30px",
    gap: "10px",
  },
  label: {
    fontWeight: "500",
    color: "#1e293b",
  },
  select: {
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    outline: "none",
    cursor: "pointer",
    fontSize: "14px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  noJobs: {
    textAlign: "center",
    fontSize: "16px",
    color: "#64748b",
  },
};

export default JobList;
