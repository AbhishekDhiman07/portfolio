import { NavLink } from "react-router-dom";
import { navItems } from "../data/portfolioData";

export default function Navbar() {
  return (
    <nav>
      <NavLink to="/" className="logo">
        Abhishek <span>Dhiman</span>
      </NavLink>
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
    </nav>
  );
}
