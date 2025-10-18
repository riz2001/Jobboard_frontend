import React, { useState } from "react";

function PostJob() {
  const [form, setForm] = useState({
    title: "",
    company: "",
    category: "",
    location: "",
    description: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      alert("Job posted successfully!");
      setForm({ title: "", company: "", category: "", location: "", description: "" });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Post a New Job</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="title"
            placeholder="Job Title"
            value={form.title}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            name="company"
            placeholder="Company Name"
            value={form.company}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select Category</option>
            <option value="Development">Development</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
          </select>
          <input
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <textarea
            name="description"
            placeholder="Job Description"
            value={form.description}
            onChange={handleChange}
            style={{ ...styles.input, height: "100px", resize: "none" }}
            required
          />
          <button type="submit" style={styles.button}>Submit Job</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "50px 20px",
    background: "#f1f5f9",
    minHeight: "calc(100vh - 80px)" // subtract header/footer height
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "500px"
  },
  heading: {
    marginBottom: "20px",
    textAlign: "center",
    color: "#1e293b"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "16px",
    outline: "none",
    transition: "border-color 0.3s"
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#3b82f6",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background-color 0.3s"
  }
};

// Add hover effect with inline style using onMouseEnter/onMouseLeave (optional)
export default PostJob;
