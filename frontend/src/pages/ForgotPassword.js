import React, { useState } from "react";
import { Link } from "react-router-dom";
import authService from "../services/authService";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await authService.forgotPassword(email);
      setStatus({ type: "success", text: res.message });
    } catch (err) {
      setStatus({ type: "error", text: err.response?.data?.message || "Erreur." });
    }
  };

  return (
    <div className="container-px py-20 max-w-md mx-auto">
      <div className="card p-8">
        <h1 className="text-2xl font-bold text-primary mb-1 text-center">Mot de passe oublie</h1>
        <p className="text-gray-500 text-sm text-center mb-8">
          Entrez votre email pour recevoir les instructions de reinitialisation.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required type="email" className="input-field" placeholder="votre@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button className="btn-primary w-full" type="submit">Envoyer</button>
          {status && (
            <p className={`text-sm font-medium ${status.type === "success" ? "text-green-600" : "text-red-600"}`}>
              {status.text}
            </p>
          )}
        </form>
        <p className="text-sm text-center mt-4">
          <Link to="/login" className="text-primary hover:underline">Retour a la connexion</Link>
        </p>
      </div>
    </div>
  );
}
