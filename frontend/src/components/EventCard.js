import React from "react";
import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  const date = new Date(event.eventDate);
  return (
    <div className="card">
      <div className="h-44 bg-gray-200 overflow-hidden">
        <img
          src={event.image ? `${process.env.REACT_APP_API_URL?.replace("/api", "")}${event.image}` : "https://via.placeholder.com/400x220/2B6CB0/FFFFFF?text=AEMISS"}
          alt={event.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 text-secondary-dark font-semibold text-xs mb-2">
          <span className="bg-secondary/10 text-secondary px-2 py-1 rounded border border-secondary/15">
            {date.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" })}
          </span>
        </div>
        <h3 className="font-bold text-lg text-primary mb-1 line-clamp-2">{event.title}</h3>
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{event.description}</p>
        <p className="text-xs text-gray-400 mb-3">📍 {event.location}</p>
        <Link to={`/events/${event.id}`} className="text-primary font-semibold text-sm hover:underline">
          Voir les details →
        </Link>
      </div>
    </div>
  );
}
