import "./JobList.css";

export default function JobList({ jobs }) {
  return (
    <section id="jobs" className="job-section">
      <div className="job-container">
        <h2 className="job-heading">Featured Jobs</h2>
        <div className="job-cards">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <article key={job.id} className="job-card">
                <h3 className="job-title">{job.title}</h3>
                <div className="job-company">
                  {job.company} • {job.location}
                </div>
                <div className="job-meta">
                  {job.type} | {job.salary}
                </div>
              </article>
            ))
          ) : (
            <div className="job-empty">No jobs found.</div>
          )}
        </div>
      </div>
    </section>
  );
}
