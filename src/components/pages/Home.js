import React, { useState, useEffect } from "react";
import Hero from "../Hero";
import JobList from "../Joblisting";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchJobs = async (query = "") => {
    try {
      let url = "http://localhost:5000/jobs";
      if (query) url += `?q=${query}`;
      const res = await fetch(url);
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchJobs(searchQuery);
  }, [searchQuery]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <div>
      <Hero onSearch={handleSearch} />
      <JobList searchQuery={searchQuery} />
    </div>
  );
}

export default Home;
