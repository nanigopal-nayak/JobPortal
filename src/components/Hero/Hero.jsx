import { useState } from "react";
import "./Hero.css";

export default function Hero({ onSearch }) {
  const [keyword, setKeyword] = useState("");
  const [place, setPlace] = useState("");

  const handleSearch = () => {
    onSearch(keyword, place);
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div>
          <h1 className="hero-title">
            Find your <span className="accent">dream job</span>
          </h1>
          <p className="hero-lead">
            Search by title, skill, or company — and pick a location.
          </p>
          <div className="search-bar">
            <input
              className="search-input flex-2"
              placeholder="Job title or keyword"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <input
              className="search-input flex-1"
              placeholder="Location"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
            />
            <button className="primary-btn" onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
