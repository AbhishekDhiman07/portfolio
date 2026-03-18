import { useEffect, useState } from "react";
import { roles } from "../data/portfolioData";
import profileImg from "../data/profile.jpeg";

export default function About() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setRoleIndex((i) => (i + 1) % roles.length);
        setVisible(true);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page hero-page">
      <div className="hero">
        <div className="profile-frame">
          <img src={profileImg} alt="Abhishek Dhiman" className="profile-img" />
        </div>
        <h1>Abhishek Dhiman</h1>
        <p className="role-text" style={{ opacity: visible ? 1 : 0 }}>
          {roles[roleIndex]}
        </p>
        <div className="hero-details">
          <p>📞 +91 9805814892 &nbsp;|&nbsp; 📧 abhishekdhmn001@gmail.com</p>
          <p>📍 Kangra, Himachal Pradesh &nbsp;|&nbsp; 🎓 B.Tech CSE (LPU)</p>
        </div>
        <div className="socials">
          <a href="https://in.linkedin.com/in/abhishek-dhiman007" target="_blank" rel="noreferrer" className="social-btn">
            LinkedIn
          </a>
          <a href="https://github.com/AbhishekDhiman07" target="_blank" rel="noreferrer" className="social-btn">
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}