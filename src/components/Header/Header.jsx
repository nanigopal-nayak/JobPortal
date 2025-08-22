import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="brand">JobPortal</div>
      <nav className="nav">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/jobs" className="nav-link">Jobs</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/login" className="nav-link">Login</Link> 
      </nav>
    </header>
  );
}
