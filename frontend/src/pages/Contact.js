import React, { useState } from "react";
import contactService from "../services/contactService";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await contactService.submit(form);
      setStatus({ type: "success", text: "Votre message a bien ete envoye. Merci de nous avoir contacte !" });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({ type: "error", text: "Une erreur est survenue. Veuillez reessayer." });
    }
  };

  return (
    <div className="container-px py-16 grid md:grid-cols-2 gap-12">
      <div>
        <h1 className="section-title">Contactez-nous</h1>
        <p className="section-subtitle">Une question, une suggestion ? Ecrivez-nous.</p>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📧</span>
            <p className="text-gray-600">contact@aemiss.mg</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">📍</span>
            <p className="text-gray-600">Departement MISS, Universite d'Antananarivo</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🌐</span>
            <p className="text-gray-600">Facebook / Instagram / LinkedIn : @AEMISS</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card p-8 space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-600">Nom complet</label>
          <input required name="name" value={form.name} onChange={handleChange} className="input-field mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600">Email</label>
          <input required type="email" name="email" value={form.email} onChange={handleChange} className="input-field mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600">Sujet</label>
          <input name="subject" value={form.subject} onChange={handleChange} className="input-field mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-600">Message</label>
          <textarea required name="message" value={form.message} onChange={handleChange} rows={5} className="input-field mt-1" />
        </div>
        <button type="submit" className="btn-primary w-full">Envoyer le message</button>
        {status && (
          <p className={`text-sm font-medium ${status.type === "success" ? "text-green-600" : "text-red-600"}`}>
            {status.text}
          </p>
        )}
      </form>
    </div>
  );
}
