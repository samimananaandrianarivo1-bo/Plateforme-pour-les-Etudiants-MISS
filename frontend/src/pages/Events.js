import React, { useEffect, useState } from "react";
import eventService from "../services/eventService";
import EventCard from "../components/EventCard";

export default function Events() {
  const [tab, setTab] = useState("upcoming");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const call = tab === "upcoming" ? eventService.getUpcoming() : eventService.getPast();
    call.then(setEvents).finally(() => setLoading(false));
  }, [tab]);

  return (
    <div className="container-px py-16">
      <h1 className="section-title">Evenements</h1>
      <p className="section-subtitle">Decouvrez les activites organisees par l'AEMISS.</p>

      <div className="flex gap-3 mb-8">
        <button
          onClick={() => setTab("upcoming")}
          className={`px-5 py-2 rounded-full font-semibold text-sm ${tab === "upcoming" ? "bg-primary text-white" : "bg-gray-100 text-gray-600"}`}
        >
          A venir
        </button>
        <button
          onClick={() => setTab("past")}
          className={`px-5 py-2 rounded-full font-semibold text-sm ${tab === "past" ? "bg-primary text-white" : "bg-gray-100 text-gray-600"}`}
        >
          Passes
        </button>
      </div>

      {loading ? (
        <p className="text-gray-400">Chargement...</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((e) => <EventCard key={e.id} event={e} />)}
          {events.length === 0 && <p className="text-gray-400 col-span-full">Aucun evenement.</p>}
        </div>
      )}
    </div>
  );
}
