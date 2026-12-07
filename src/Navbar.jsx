import { useState } from "react";
import "./Navbar.css";

function Navbar({ cartCount = 0 }) {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="nav">
      <a href="#home" className="nav-logo" onClick={closeMenu}>MyStore</a>

      <button
        type="button"
        className={`nav-toggle ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav className={`nav-links ${open ? "show" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#products" onClick={closeMenu}>Products</a>
        <a href="#cart" onClick={closeMenu}>Cart ({cartCount})</a>
        <a href="#signup" onClick={closeMenu}>Sign Up</a>
      </nav>
    </header>
  );
}

export default Navbar;