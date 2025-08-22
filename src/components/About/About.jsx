import "./About.css";

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Banner Image */}
        <div className="about-banner">
          <img 
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80" 
            alt="Team collaboration" 
          />
        </div>

        <h2 className="about-title">About Us</h2>
        <p className="about-text">
          JobPortal is a modern platform built to help job seekers connect with
          companies easily. Our mission is to make job searching faster, smarter,
          and more transparent. Whether you’re a fresh graduate or an experienced
          professional, we provide the tools you need to land your dream job.
        </p>
      </div>
    </section>
  );
}
