import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container-px py-32 text-center">
      <p className="text-6xl font-extrabold text-primary mb-4">404</p>
      <p className="text-gray-500 mb-8">Page introuvable.</p>
      <Link to="/" className="btn-primary">Retour a l'accueil</Link>
    </div>
  );
}
