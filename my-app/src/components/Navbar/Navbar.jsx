import React, { useState } from "react"; // Importerer React og useState-hook
import { Link } from "react-router-dom"; // Importerer Link for navigasjon mellom sider
import Logo from "../../assets/Logo.png"; // Importerer logo-bilde
import Button from "../Button"; // Importerer Button-komponenten
import NavLinks from "./NavLinks"; // Importerer undermeny-linkene
import "./Navbar.css"; // Importerer CSS for navbar

const Navbar = () => {
  // State for å håndtere mobilmeny (åpen/lukket)
  const [open, setOpen] = useState(false);

  return (
    // Hovednavigasjons-element
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo og menyicon */}
        <div className="logo-container">
          <img src={Logo} alt="logo" className="logo" /> {/* Logo */}
          <div className="menu-icon" onClick={() => setOpen(!open)}>
            {/* Bytt ikon avhengig av om menyen er åpen eller lukket */}
            <ion-icon name={open ? "close" : "menu"}></ion-icon>
          </div>
        </div>

        {/* Hovednavigasjonslinker (desktop) */}
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-link">Home</Link> {/* Hjem-link */}
          </li>
          <NavLinks /> {/* Render undermenyene fra NavLinks */}
        </ul>

        {/* Knappe-komponenten (desktop) */}
        <div className="nav-button">
          <Button />
        </div>





        {/* Mobilnavigasjon */}
        <ul className={`mobile-nav ${open ? "open" : ""}`}>
          <li>
            <Link to="/" className="nav-link">Home</Link> {/* Hjem-link for mobil */}
          </li>
          <NavLinks /> {/* Render undermenyene for mobil */}
          <div className="mobile-button">
            <Button /> {/* Knappe-komponenten for mobil */}
          </div>
        </ul>
        
      </div>
    </nav>
  );
};

export default Navbar; // Eksporterer Navbar-komponenten
