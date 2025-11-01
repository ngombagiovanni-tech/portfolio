// src/App.js
import React, { useState, useEffect } from "react";
import "./App.css";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function App() {
  const [hackerMode, setHackerMode] = useState(false);

  // === Loader ===
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // === Scrollspy ===
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "skills", "projects", "contact"];
      const scrollY = window.scrollY + 120;

      for (let id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(id);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // === Affichage ===
  if (loading) {
    return (
      <div className="loader">
        <span className="pulse"></span>
      </div>
    );
  }

  return (
    <div className="app">
      {/* NAVBAR */}

      <nav className="navbar">
        <h2 className="logo">Portfolio</h2>
        <ul className="nav-links">
          <li><a href="#hero" className={activeSection === "hero" ? "active" : ""}>Accueil</a></li>
          <li><a href="#skills" className={activeSection === "skills" ? "active" : ""}>Compétences</a></li>
          <li><a href="#projects" className={activeSection === "projects" ? "active" : ""}>Projets</a></li>
          <li><a href="#contact" className={activeSection === "contact" ? "active" : ""}>Contact</a></li>
        </ul> 
         {/* 🔘 Bouton mode hacker */}
  <button className="toggle-hacker" onClick={() => setHackerMode(!hackerMode)}>
    {hackerMode ? "💻 Mode normal" : "🧪 Mode hacker"}
  </button>
      </nav>
      
      {/* HERO SECTION */}
      <header className="hero" id="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="scan-text">NGOMBA Giovanni</h1>
            <p className="hero-subtitle">
  Ingénieur en cybersécurité passionné par l’art de protéger, détecter et neutraliser les menaces numériques. Bienvenue dans mon univers technique et stratégique.
</p>

            <p>Étudiant en Réseaux & Cybersécurité</p>
            <a href="#contact" className="btn">Me Contacter</a>
          </div>
          <div className="profile-img">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
              <path 
                fill="#00ff88" 
                d="M256 32C132.3 32 32 132.3 32 256s100.3 224 224 224 
                224-100.3 224-224S379.7 32 256 32zm0 48c97.2 0 176 
                78.8 176 176 0 97.2-78.8 176-176 176-97.2 0-176-78.8-176-176 
                0-97.2 78.8-176 176-176zm-80 96c-17.7 0-32 21.5-32 48s14.3 
                48 32 48 32-21.5 32-48-14.3-48-32-48zm160 0c-17.7 0-32 
                21.5-32 48s14.3 48 32 48 32-21.5 32-48-14.3-48-32-48zm-160.5 
                154.9c0 37.2 49.9 67.1 111.5 67.1s111.5-29.9 
                111.5-67.1H175.5z"
              />
            </svg>
          </div>
        </div>
      </header>

      {/* SKILLS SECTION */}
     
      <section className="terminal" id="terminal">
  <div className="terminal-window">
    <p className="terminal-line">> Initialisation du système...</p>
    <p className="terminal-line">> Chargement des compétences [OK]</p>
    <p className="terminal-line">> Sécurité réseau activée</p>
    <p className="terminal-line">> Pentesting prêt</p>
  </div>
</section>

      <section className="skills" id="skills">
        <h2>Compétences</h2>
        <div className="cards">
          <div className="card">Administration Linux</div>
          <div className="card">Cisco Networking</div>
          <div className="card">Sécurité Réseau</div>
          <div className="card">Pentesting (Kali, Metasploit)</div>
          <div className="card">Programmation Python</div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects" id="projects">
        <h2>Projets</h2>
        <div className="cards">
          <div className="card">
            <h3>📡 Projet 1 : Simulation Réseau</h3>
            <p>Configuration d’un réseau local avec Cisco Packet Tracer (VLAN, Routage, DHCP).</p>
            <a href="https://github.com/" target="_blank" rel="noreferrer">Voir sur GitHub</a>
          </div>
          <div className="card">
            <h3>🔐 Projet 2 : Audit Sécurité</h3>
            <p>Analyse de vulnérabilités et test d’intrusion sur une machine virtuelle avec Kali Linux.</p>
            <a href="https://github.com/" target="_blank" rel="noreferrer">Voir sur GitHub</a>
          </div>
          <div className="signature">
  <span>G</span>
</div>
 
    </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact" id="contact">
        <h2>Contact</h2>
        <form className="contact-form">
          <input type="text" placeholder="Nom" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Message" rows="5" required></textarea>
          <button type="submit">Envoyer</button>
        </form>
        <div className="socials">
          <a href="https://github.com/ton-github" target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href="https://linkedin.com/in/ton-linkedin" target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href="mailto:ngombagiovanni@gmail.com"><FaEnvelope /></a>
        </div>
      </section>
      <button className="toggle-hacker" onClick={() => setHackerMode(!hackerMode)}>
  {hackerMode ? "💻 Mode normal" : "🧪 Mode hacker"}
</button>


      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 Giovanni NGOMBA - Tous droits réservés.</p>
      </footer>
    </div>
  );
}
