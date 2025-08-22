import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import JobList from "./components/JobList/JobList";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Jobs from "./components/Jobs/Jobs"; 
import Login from "./components/Auth/Login";   

export default function App() {
  const allJobs = [
    { id: 1, title: "Frontend Developer", company: "PixelWorks", location: "Bhubaneswar", type: "Full-time", salary: "₹5–8 LPA" },
    { id: 2, title: "Java Backend Engineer", company: "CodeForge", location: "Bengaluru", type: "Full-time", salary: "₹7–12 LPA" },
    { id: 3, title: ".NET Full-Stack Developer", company: "4SL Background Check Pvt. Ltd.", location: "Bhubaneswar", type: "Contract", salary: "₹4–7 LPA" },
    { id: 4, title: "Junior QA Tester", company: "QualityHub", location: "Remote", type: "Internship", salary: "₹15k–20k / mo" },
  ];

  const [jobs, setJobs] = useState(allJobs);

  const handleSearch = (keyword, place) => {
    const k = keyword.toLowerCase();
    const p = place.toLowerCase();
    const filtered = allJobs.filter(
      (job) =>
        (!k || job.title.toLowerCase().includes(k) || job.company.toLowerCase().includes(k)) &&
        (!p || job.location.toLowerCase().includes(p))
    );
    setJobs(filtered);
  };

  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero onSearch={handleSearch} />
                <JobList jobs={jobs} />
              </>
            }
          />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />     
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
