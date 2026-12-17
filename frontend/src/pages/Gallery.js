import React, { useEffect, useState } from "react";
import eventService from "../services/eventService";

/**
 * Gallery page: shows photos/videos grouped by event album.
 * Uses event images as a lightweight album cover; a dedicated
 * /api/gallery endpoint can be added to serve individual media items.
 */
export default function Gallery() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    eventService.getAll().then(setEvents).catch(() => {});
  }, []);

  return (
    <div className="container-px py-16">
      <h1 className="section-title">Galerie</h1>
      <p className="section-subtitle">Photos et videos de nos evenements passes.</p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {events.filter((e) => e.image).map((e) => (
          <div key={e.id} className="card group relative">
            <img
              src={`${process.env.REACT_APP_API_URL?.replace("/api", "")}${e.image}`}
              alt={e.title}
              className="w-full h-56 object-cover"
            />
            <div className="absolute inset-0 bg-primary/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <p className="text-white font-semibold text-center px-4">{e.title}</p>
            </div>
          </div>
        ))}
        {events.filter((e) => e.image).length === 0 && (
          <p className="text-gray-400 col-span-full">Aucune photo disponible pour le moment.</p>
        )}
      </div>
    </div>
  );
}
