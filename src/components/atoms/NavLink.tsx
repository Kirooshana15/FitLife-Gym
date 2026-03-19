import React from "react";
import { Link } from "react-router-dom";

interface NavLinkProps {
  label: string;
  href: string;
  active?: boolean;
  onClick?: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ label, href, active = false, onClick }) => (
  <Link
    to={href}
    className={`nav-link ${active ? "nav-link--active" : ""}`}
    onClick={onClick}
  >
    {label}
  </Link>
);

export default NavLink;
