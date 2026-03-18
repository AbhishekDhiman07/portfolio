import { useState } from "react";
import { NavLink } from "react-router-dom";
import { navItems } from "../data/portfolioData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav>
      {/* Logo */}
      <NavLink to="/" className="logo" onClick={closeMenu}>
        Abhishek <span>Dhiman</span>
      </NavLink>

      {/* Desktop Links */}
      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Hamburger Button */}
      <button
        className="hamburger"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        <span
          className="bar"
          style={{
            transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
          }}
        />
        <span
          className="bar"
          style={{ opacity: menuOpen ? 0 : 1 }}
        />
        <span
          className="bar"
          style={{
            transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
          }}
        />
      </button>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <ul className="mobile-menu">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) => (isActive ? "active" : "")}
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}