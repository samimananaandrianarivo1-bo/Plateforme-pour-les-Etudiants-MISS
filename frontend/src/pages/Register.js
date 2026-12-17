import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../services/authService";

export default function Register() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", password: "",
    studentNumber: "", level: "", specialization: "", phone: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    setLoading(true);
    try {
      await authService.register(form);
      setSuccess("Inscription reussie ! Vous pouvez maintenant vous connecter.");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-px py-16 max-w-2xl mx-auto">
      <div className="card p-8">
        <h1 className="text-2xl font-bold text-primary mb-1 text-center">Devenir membre AEMISS</h1>
        <p className="text-gray-500 text-sm text-center mb-8">Rejoignez notre communaute etudiante</p>

        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-600">Prenom</label>
            <input required name="firstName" value={form.firstName} onChange={handleChange} className="input-field mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Nom</label>
            <input required name="lastName" value={form.lastName} onChange={handleChange} className="input-field mt-1" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-gray-600">Email</label>
            <input required type="email" name="email" value={form.email} onChange={handleChange} className="input-field mt-1" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-gray-600">Mot de passe</label>
            <input required type="password" minLength={6} name="password" value={form.password} onChange={handleChange} className="input-field mt-1" />
          </div>

          <div className="sm:col-span-2 border-t pt-4 mt-2">
            <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Informations etudiant (optionnel)</p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-600">Numero etudiant</label>
            <input name="studentNumber" value={form.studentNumber} onChange={handleChange} className="input-field mt-1" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Niveau</label>
            <select name="level" value={form.level} onChange={handleChange} className="input-field mt-1">
              <option value="">Selectionner</option>
              <option>L1</option><option>L2</option><option>L3</option><option>M1</option><option>M2</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Specialisation</label>
            <select name="specialization" value={form.specialization} onChange={handleChange} className="input-field mt-1">
              <option value="">Selectionner</option>
              <option>Mathematiques</option><option>Informatique</option><option>Statistiques</option><option>Systemes</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-600">Telephone</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="input-field mt-1" />
          </div>

          {error && <p className="text-red-600 text-sm sm:col-span-2">{error}</p>}
          {success && <p className="text-green-600 text-sm sm:col-span-2">{success}</p>}

          <button disabled={loading} className="btn-primary w-full sm:col-span-2" type="submit">
            {loading ? "Inscription..." : "S'inscrire"}
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Deja membre ? <Link to="/login" className="text-primary hover:underline">Se connecter</Link>
        </p>
      </div>
    </div>
  );
}
