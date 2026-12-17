import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import adminService from "../services/adminService";
import eventService from "../services/eventService";
import newsService from "../services/newsService";
import documentService from "../services/documentService";
import StatCard from "../components/StatCard";

const menu = [
  { to: "", label: "Vue d'ensemble", icon: "📊" },
  { to: "users", label: "Utilisateurs", icon: "👤", adminOnly: true },
  { to: "events", label: "Evenements", icon: "🎉" },
  { to: "news", label: "Actualites", icon: "📰" },
  { to: "documents", label: "Documents", icon: "📄" },
  { to: "messages", label: "Messages", icon: "✉️", adminOnly: true },
];

function DashboardOverview() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    adminService.getDashboardStats()
      .then(setStats)
      .catch(() => setError("Impossible de charger les statistiques (acces admin requis)."));
  }, []);
  if (error) return <p className="text-red-500">{error}</p>;
  if (!stats) return <p className="text-gray-400">Chargement des statistiques...</p>;
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard icon="👥" label="Utilisateurs" value={stats.totalUsers} />
      <StatCard icon="🎓" label="Membres" value={stats.totalMembers} />
      <StatCard icon="✅" label="Membres actifs" value={stats.activeMembers} />
      <StatCard icon="🎉" label="Evenements" value={stats.totalEvents} />
      <StatCard icon="📅" label="A venir" value={stats.upcomingEvents} />
      <StatCard icon="📰" label="Actualites" value={stats.totalNews} />
      <StatCard icon="📄" label="Documents" value={stats.totalDocuments} />
      <StatCard icon="✉️" label="Messages non lus" value={stats.unreadMessages} />
    </div>
  );
}

function UsersPanel() {
  const [users, setUsers] = useState([]);
  const load = () => adminService.getUsers().then(setUsers).catch(() => {});
  useEffect(load, []);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-gray-500 text-left">
          <tr><th className="p-3">Nom</th><th className="p-3">Email</th><th className="p-3">Role</th><th className="p-3">Statut</th><th className="p-3">Actions</th></tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {users.map((u) => (
            <tr key={u.id}>
              <td className="p-3 font-medium text-primary">{u.firstName} {u.lastName}</td>
              <td className="p-3">{u.email}</td>
              <td className="p-3">
                <select
                  defaultValue={u.role}
                  onChange={(e) => adminService.updateUserRole(u.id, e.target.value).then(load)}
                  className="border rounded px-2 py-1"
                >
                  {["ADMIN", "BUREAU_MEMBER", "STUDENT_MEMBER", "VISITOR"].map((r) => <option key={r}>{r}</option>)}
                </select>
              </td>
              <td className="p-3">{u.enabled ? "Actif" : "Desactive"}</td>
              <td className="p-3 space-x-2">
                <button onClick={() => adminService.toggleUser(u.id).then(load)} className="text-primary hover:underline">
                  {u.enabled ? "Desactiver" : "Activer"}
                </button>
                <button onClick={() => adminService.deleteUser(u.id).then(load)} className="text-red-600 hover:underline">
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EventsPanel() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", location: "", eventDate: "", capacity: "" });
  const load = () => eventService.getAll().then(setEvents).catch(() => {});
  useEffect(load, []);

  const submit = async (e) => {
    e.preventDefault();
    await eventService.create({ ...form, capacity: form.capacity ? Number(form.capacity) : null });
    setForm({ title: "", description: "", location: "", eventDate: "", capacity: "" });
    load();
  };

  return (
    <div className="space-y-8">
      <form onSubmit={submit} className="card p-6 grid sm:grid-cols-2 gap-4">
        <h3 className="font-bold text-primary sm:col-span-2">Creer un evenement</h3>
        <input required placeholder="Titre" className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input required type="datetime-local" className="input-field" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} />
        <input placeholder="Lieu" className="input-field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
        <input placeholder="Capacite" type="number" className="input-field" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
        <textarea placeholder="Description" className="input-field sm:col-span-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button className="btn-primary sm:col-span-2" type="submit">Publier</button>
      </form>

      <div className="bg-white rounded-xl shadow-md divide-y divide-gray-100">
        {events.map((ev) => (
          <div key={ev.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-semibold text-primary">{ev.title}</p>
              <p className="text-xs text-gray-400">{new Date(ev.eventDate).toLocaleString("fr-FR")} — {ev.location}</p>
            </div>
            <button onClick={() => eventService.remove(ev.id).then(load)} className="text-red-600 text-sm hover:underline">Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function NewsPanel() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", category: "ANNOUNCEMENT" });
  const load = () => newsService.getAll().then(setItems).catch(() => {});
  useEffect(load, []);

  const submit = async (e) => {
    e.preventDefault();
    await newsService.create(form);
    setForm({ title: "", content: "", category: "ANNOUNCEMENT" });
    load();
  };

  return (
    <div className="space-y-8">
      <form onSubmit={submit} className="card p-6 grid gap-4">
        <h3 className="font-bold text-primary">Publier une actualite</h3>
        <input required placeholder="Titre" className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option value="ANNOUNCEMENT">Annonce</option>
          <option value="ARTICLE">Article</option>
          <option value="PRESS">Presse</option>
        </select>
        <textarea required rows={4} placeholder="Contenu" className="input-field" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
        <button className="btn-primary" type="submit">Publier</button>
      </form>

      <div className="bg-white rounded-xl shadow-md divide-y divide-gray-100">
        {items.map((n) => (
          <div key={n.id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-semibold text-primary">{n.title}</p>
              <p className="text-xs text-gray-400">{n.category}</p>
            </div>
            <button onClick={() => newsService.remove(n.id).then(load)} className="text-red-600 text-sm hover:underline">Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function DocumentsPanel() {
  const [docs, setDocs] = useState([]);
  const [form, setForm] = useState({ title: "", fileUrl: "", category: "COURSE" });
  const load = () => documentService.getAll().then(setDocs).catch(() => {});
  useEffect(load, []);

  const submit = async (e) => {
    e.preventDefault();
    await documentService.create(form);
    setForm({ title: "", fileUrl: "", category: "COURSE" });
    load();
  };

  return (
    <div className="space-y-8">
      <form onSubmit={submit} className="card p-6 grid sm:grid-cols-2 gap-4">
        <h3 className="font-bold text-primary sm:col-span-2">Ajouter un document</h3>
        <input required placeholder="Titre" className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option value="COURSE">Cours</option>
          <option value="ADMIN">Administratif</option>
          <option value="EVENT">Evenement</option>
          <option value="OTHER">Autre</option>
        </select>
        <input required placeholder="URL du fichier (/uploads/...)" className="input-field sm:col-span-2" value={form.fileUrl} onChange={(e) => setForm({ ...form, fileUrl: e.target.value })} />
        <p className="text-xs text-gray-400 sm:col-span-2">Astuce : uploadez d'abord le fichier via l'endpoint /api/upload pour obtenir cette URL.</p>
        <button className="btn-primary sm:col-span-2" type="submit">Ajouter</button>
      </form>

      <div className="bg-white rounded-xl shadow-md divide-y divide-gray-100">
        {docs.map((d) => (
          <div key={d.id} className="flex items-center justify-between p-4">
            <p className="font-semibold text-primary">{d.title}</p>
            <button onClick={() => documentService.remove(d.id).then(load)} className="text-red-600 text-sm hover:underline">Supprimer</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function MessagesPanel() {
  const [messages, setMessages] = useState([]);
  const load = () => adminService.getMessages().then(setMessages).catch(() => {});
  useEffect(load, []);

  return (
    <div className="bg-white rounded-xl shadow-md divide-y divide-gray-100">
      {messages.map((m) => (
        <div key={m.id} className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold text-primary">{m.name} — <span className="text-gray-400 font-normal">{m.email}</span></p>
              <p className="text-sm font-medium mt-1">{m.subject}</p>
              <p className="text-sm text-gray-500 mt-1">{m.message}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => adminService.markMessageRead(m.id).then(load)} className="text-primary text-xs hover:underline">Marquer lu</button>
              <button onClick={() => adminService.deleteMessage(m.id).then(load)} className="text-red-600 text-xs hover:underline">Supprimer</button>
            </div>
          </div>
        </div>
      ))}
      {messages.length === 0 && <p className="p-6 text-gray-400">Aucun message.</p>}
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const location = useLocation();
  const base = "/dashboard";

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-slate-800 text-white hidden md:flex flex-col">
        <div className="h-1 w-full bg-gradient-to-r from-primary via-white to-secondary" aria-hidden="true" />
        <div className="p-6 font-bold text-xl border-b border-white/10">AEMISS Admin</div>
        <nav className="flex-1 p-4 space-y-1">
          {menu.filter((m) => !m.adminOnly || user.role === "ADMIN").map((m) => {
            const path = `${base}${m.to ? "/" + m.to : ""}`;
            const active = location.pathname === path || (m.to === "" && location.pathname === base);
            return (
              <Link
                key={m.to}
                to={path}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium ${active ? "bg-white text-primary shadow-sm" : "text-gray-200 hover:bg-white/10"}`}
              >
                <span>{m.icon}</span>{m.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-white/10 text-xs text-gray-300">
          Connecte en tant que <br /><span className="font-semibold text-white">{user.firstName} {user.lastName}</span>
        </div>
      </aside>

      <div className="flex-1">
        <header className="bg-white shadow-sm p-4 flex items-center justify-between md:justify-end">
          <Link to="/" className="text-primary text-sm font-semibold md:hidden">← Site public</Link>
          <Link to="/" className="text-primary text-sm font-semibold hidden md:block">← Retour au site public</Link>
        </header>
        <main className="p-6">
          <Routes>
            <Route index element={<DashboardOverview />} />
            <Route path="users" element={<UsersPanel />} />
            <Route path="events" element={<EventsPanel />} />
            <Route path="news" element={<NewsPanel />} />
            <Route path="documents" element={<DocumentsPanel />} />
            <Route path="messages" element={<MessagesPanel />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
