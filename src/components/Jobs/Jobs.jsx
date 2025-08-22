import "./Jobs.css";

export default function Jobs() {
  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Solutions",
      location: "Bangalore, India",
      type: "Full-time",
      salary: "₹6-10 LPA",
    },
    {
      id: 2,
      title: "Backend Developer",
      company: "CodeWorks",
      location: "Hyderabad, India",
      type: "Full-time",
      salary: "₹7-12 LPA",
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "DesignHub",
      location: "Remote",
      type: "Contract",
      salary: "₹4-6 LPA",
    },
  ];

  return (
    <section className="jobs-section">
      <h2 className="jobs-title">Available Jobs</h2>
      <div className="jobs-list">
        {jobs.map((job) => (
          <div className="job-card" key={job.id}>
            <h3 className="job-title">{job.title}</h3>
            <p className="job-company">{job.company}</p>
            <p className="job-location">📍 {job.location}</p>
            <p className="job-type">💼 {job.type}</p>
            <p className="job-salary">💰 {job.salary}</p>
            <button className="apply-btn">Apply Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}
