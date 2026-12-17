import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.png";

const navLinks = [
  { to: "/", label: "Accueil" },
  { to: "/about", label: "A propos" },
  { to: "/members", label: "Membres" },
  { to: "/events", label: "Evenements" },
  { to: "/news", label: "Actualites" },
  { to: "/gallery", label: "Galerie" },
  { to: "/documents", label: "Documents" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-white/95 backdrop-blur shadow-md sticky top-0 z-50 border-b border-gray-100">
      <div className="h-1 w-full bg-gradient-to-r from-primary via-white to-secondary" aria-hidden="true" />
      <nav className="container-px flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Logo AEMISS"
            className="w-11 h-11 rounded-full object-cover ring-2 ring-primary/20 shadow-sm bg-white transition-transform duration-200 group-hover:scale-105"
          />
          <div className="leading-tight">
            <p className="text-primary font-extrabold text-lg tracking-wide">AEMISS</p>
            <p className="text-secondary text-[10px] tracking-wide hidden sm:block font-medium">
              Ensemble, batissons l'excellence
            </p>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors ${
                  isActive ? "text-primary" : "text-gray-700 hover:text-secondary"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              {(user.role === "ADMIN" || user.role === "BUREAU_MEMBER") && (
                <Link to="/dashboard" className="btn-secondary !py-2 !px-4 text-sm">
                  Dashboard
                </Link>
              )}
              <button onClick={handleLogout} className="btn-outline !py-2 !px-4 text-sm">
                Deconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 text-sm font-semibold hover:text-primary">
                Connexion
              </Link>
              <Link to="/register" className="btn-primary !py-2 !px-4 text-sm">
                Devenir membre
              </Link>
            </>
          )}
        </div>

        <button className="lg:hidden text-primary" onClick={() => setOpen(!open)} aria-label="Menu">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white px-4 pb-4 space-y-2 border-t border-gray-100 shadow-inner">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="block py-2 text-gray-700 hover:text-primary text-sm font-semibold border-b border-gray-100"
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            {user ? (
              <>
                {(user.role === "ADMIN" || user.role === "BUREAU_MEMBER") && (
                  <Link to="/dashboard" className="btn-secondary text-center text-sm">Dashboard</Link>
                )}
                <button onClick={handleLogout} className="btn-outline text-sm">Deconnexion</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-center text-sm">Connexion</Link>
                <Link to="/register" className="btn-primary text-center text-sm">Devenir membre</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
