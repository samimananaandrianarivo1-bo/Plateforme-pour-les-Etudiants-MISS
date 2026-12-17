import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import eventService from "../services/eventService";
import { useAuth } from "../context/AuthContext";

export default function EventDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    eventService.getById(id).then(setEvent).catch(() => {});
  }, [id]);

  const handleRegister = async () => {
    try {
      await eventService.registerToEvent(id);
      setMsg("Inscription reussie ! A bientot lors de l'evenement.");
    } catch (err) {
      setMsg(err.response?.data?.message || "Erreur lors de l'inscription.");
    }
  };

  if (!event) return <div className="container-px py-24 text-center text-gray-400">Chargement...</div>;

  const date = new Date(event.eventDate);

  return (
    <div className="container-px py-16 max-w-3xl mx-auto">
      <img
        src={event.image ? `${process.env.REACT_APP_API_URL?.replace("/api", "")}${event.image}` : "https://via.placeholder.com/800x350/003366/FFD700?text=AEMISS"}
        alt={event.title}
        className="w-full h-72 object-cover rounded-xl mb-8"
      />
      <h1 className="text-3xl font-bold text-primary mb-2">{event.title}</h1>
      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
        <span>📅 {date.toLocaleDateString("fr-FR", { dateStyle: "full" })}</span>
        <span>📍 {event.location}</span>
        {event.capacity && <span>👥 {event.registeredCount}/{event.capacity} inscrits</span>}
      </div>
      <p className="text-gray-700 leading-relaxed whitespace-pre-line mb-8">{event.description}</p>

      {user ? (
        <button onClick={handleRegister} className="btn-primary">S'inscrire a cet evenement</button>
      ) : (
        <p className="text-gray-500">Connectez-vous pour vous inscrire a cet evenement.</p>
      )}
      {msg && <p className="mt-4 text-primary font-medium">{msg}</p>}
    </div>
  );
}
