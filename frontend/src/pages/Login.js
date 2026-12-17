import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Identifiants incorrects.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-px py-20 max-w-md mx-auto">
      <div className="card p-8">
        <h1 className="text-2xl font-bold text-primary mb-1 text-center">Connexion</h1>
        <p className="text-gray-500 text-sm text-center mb-8">Accedez a votre espace AEMISS</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Email</label>
            <input required type="email" className="input-field mt-1" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Mot de passe</label>
            <input required type="password" className="input-field mt-1" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button disabled={loading} className="btn-primary w-full" type="submit">
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        <div className="flex justify-between text-sm mt-4">
          <Link to="/forgot-password" className="text-primary hover:underline">Mot de passe oublie ?</Link>
          <Link to="/register" className="text-primary hover:underline">Creer un compte</Link>
        </div>
      </div>
    </div>
  );
}
