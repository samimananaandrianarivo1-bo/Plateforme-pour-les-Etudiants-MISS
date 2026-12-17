import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white mt-20">
      <div className="h-1 w-full bg-gradient-to-r from-primary via-white to-secondary" aria-hidden="true" />
      <div className="container-px py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img
              src={logo}
              alt="Logo AEMISS"
              className="w-11 h-11 rounded-full object-cover ring-2 ring-white/70 bg-white"
            />
            <span className="font-bold text-lg tracking-wide">AEMISS</span>
          </div>
          <p className="text-sm text-gray-300">
            Association des Etudiants MISS - Mathematiques, Informatique, Statistiques et Systemes.
            Ensemble, batissons l&apos;excellence academique et humaine.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Liens rapides</h4>
          <ul className="space-y-2 text-sm text-gray-200">
            <li><Link to="/about" className="hover:text-white underline-offset-4 hover:underline">A propos</Link></li>
            <li><Link to="/events" className="hover:text-white underline-offset-4 hover:underline">Evenements</Link></li>
            <li><Link to="/news" className="hover:text-white underline-offset-4 hover:underline">Actualites</Link></li>
            <li><Link to="/documents" className="hover:text-white underline-offset-4 hover:underline">Documents</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>Email: contact@aemiss.mg</li>
            <li>Departement MISS</li>
            <li>Universite d&apos;Antananarivo</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Suivez-nous</h4>
          <div className="flex gap-3">
            {["Facebook", "Instagram", "LinkedIn", "X"].map((s) => (
              <span
                key={s}
                aria-label={s}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold"
              >
                {s[0]}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} AEMISS - Association des Etudiants MISS. Tous droits reserves.
      </div>
    </footer>
  );
}
