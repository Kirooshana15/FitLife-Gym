import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Logo from "../atoms/Logo";
import NavLink from "../atoms/NavLink";
import ThemeToggle from "../atoms/ThemeToggle";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Service", href: "/#services" },
  { label: "Contact", href: "/#contact" },
];

const Navbar: React.FC = () => {
  const { pathname, hash } = useLocation();
  const currentPath = pathname + hash;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Logo on the left, menu on the right to preserve original look */}
      <Logo />

      <div className={`navbar__right ${isMenuOpen ? "navbar__right--open" : ""}`}>
        <ul className="navbar__links">
          {navItems.map((item) => (
            <li key={item.label}>
              <NavLink
                label={item.label}
                href={item.href}
                active={
                  currentPath === item.href ||
                  (item.href === "/#home" && currentPath === "/")
                }
                onClick={() => setIsMenuOpen(false)}
              />
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </div>

      {/* Hamburger on the right for mobile */}
      <button
        className={`navbar__hamburger ${
          isMenuOpen ? "navbar__hamburger--open" : ""
        }`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
};

export default Navbar;
