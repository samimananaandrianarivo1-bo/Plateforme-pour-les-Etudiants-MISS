import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import eventService from "../services/eventService";
import newsService from "../services/newsService";
import EventCard from "../components/EventCard";
import NewsCard from "../components/NewsCard";
import StatCard from "../components/StatCard";
import logo from "../assets/logo.png";
import heroBg from "../assets/background.png";

export default function Home() {
  const [events, setEvents] = useState([]);
  const [news, setNews] = useState([]);

  useEffect(() => {
    eventService.getUpcoming().then((data) => setEvents(data.slice(0, 3))).catch(() => {});
    newsService.getAll().then((data) => setNews(data.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative bg-slate-900 overflow-hidden min-h-[560px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/75 via-primary-dark/45 to-secondary-dark/35" aria-hidden="true" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_15%_25%,#2B6CB0,transparent_35%),radial-gradient(circle_at_85%_75%,#2F855A,transparent_35%)]" aria-hidden="true" />
        <div className="container-px relative py-24 md:py-32 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/95 text-primary text-xs font-bold px-4 py-1.5 rounded-full mb-5 shadow">
              <span className="w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
              Departement MISS
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
              Bienvenue a l'<span className="text-white underline decoration-secondary decoration-4 underline-offset-4">AEMISS</span>
            </h1>
            <p className="text-gray-100 text-lg mb-8 max-w-xl leading-relaxed">
              Ensemble, batissons l'excellence academique et humaine du departement
              Mathematiques, Informatique, Statistiques et Systemes.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary !px-7">Rejoindre l'association</Link>
              <Link to="/about" className="btn-outline !text-white !border-white hover:!bg-white hover:!text-primary">En savoir plus</Link>
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-primary/40 to-secondary/40 blur-lg" aria-hidden="true" />
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary via-white to-secondary" aria-hidden="true" />
              <img
                src={logo}
                alt="Logo AEMISS"
                className="relative w-72 h-72 rounded-full object-cover border-4 border-white shadow-2xl bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="container-px -mt-10 relative z-10 grid grid-cols-2 md:grid-cols-3 gap-6">
        <StatCard icon="👥" label="Membres actifs" value="250+" />
        <StatCard icon="🎉" label="Evenements organises" value="40+" />
        <StatCard icon="🤝" label="Partenariats" value="12" />
      </section>

      {/* UPCOMING EVENTS */}
      <section className="container-px py-20">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="section-title">Evenements a venir</h2>
            <p className="section-subtitle">Ne manquez aucune activite de l'association.</p>
          </div>
          <Link to="/events" className="text-primary font-semibold hover:underline hidden sm:block">
            Voir tout →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.length > 0 ? (
            events.map((e) => <EventCard key={e.id} event={e} />)
          ) : (
            <p className="text-gray-400 col-span-full">Aucun evenement a venir pour le moment.</p>
          )}
        </div>
      </section>

      {/* LATEST NEWS */}
      <section className="bg-gray-50 py-20">
        <div className="container-px">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="section-title">Dernieres actualites</h2>
              <p className="section-subtitle">Restez informe de la vie de l'association.</p>
            </div>
            <Link to="/news" className="text-primary font-semibold hover:underline hidden sm:block">
              Voir tout →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.length > 0 ? (
              news.map((n) => <NewsCard key={n.id} item={n} />)
            ) : (
              <p className="text-gray-400 col-span-full">Aucune actualite publiee pour le moment.</p>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-px py-20 text-center">
        <h2 className="text-3xl font-bold text-primary mb-4">Envie de nous rejoindre ?</h2>
        <p className="text-gray-500 max-w-xl mx-auto mb-8">
          Deviens membre de l'AEMISS et participe activement a la vie de notre departement.
        </p>
        <Link to="/register" className="btn-primary">Devenir membre</Link>
      </section>
    </div>
  );
}
