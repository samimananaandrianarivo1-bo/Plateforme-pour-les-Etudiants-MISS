import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import memberService from "../services/memberService";

export default function Members() {
  const [members, setMembers] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    memberService.directory().then(setMembers).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!keyword.trim()) return load();
    try {
      const results = await memberService.search(keyword);
      setMembers(results);
    } catch {
      // search requires auth; fall back gracefully
    }
  };

  const statusColor = {
    ACTIVE: "bg-green-100 text-green-700",
    PENDING: "bg-red-50 text-primary border border-primary/10",
    EXPIRED: "bg-gray-100 text-gray-600",
    SUSPENDED: "bg-red-100 text-red-700",
  };

  return (
    <div className="container-px py-16">
      <h1 className="section-title">Annuaire des membres</h1>
      <p className="section-subtitle">Retrouvez tous les membres de l'AEMISS.</p>

      <form onSubmit={handleSearch} className="flex gap-3 mb-10 max-w-md">
        <input
          className="input-field"
          placeholder="Rechercher un membre..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button className="btn-primary whitespace-nowrap" type="submit">Rechercher</button>
      </form>

      {loading ? (
        <p className="text-gray-400">Chargement...</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {members.map((m) => (
            <Link to={`/members/${m.id}`} key={m.id} className="card p-5 text-center">
              <img
                src={m.photo ? `${process.env.REACT_APP_API_URL?.replace("/api", "")}${m.photo}` : `https://i.pravatar.cc/150?u=${m.email}`}
                alt={m.firstName}
                className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
              />
              <h3 className="font-bold text-primary">{m.firstName} {m.lastName}</h3>
              <p className="text-gray-500 text-xs mb-2">{m.specialization} - {m.level}</p>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColor[m.membershipStatus] || "bg-gray-100"}`}>
                {m.membershipStatus}
              </span>
            </Link>
          ))}
          {members.length === 0 && <p className="text-gray-400 col-span-full">Aucun membre trouve.</p>}
        </div>
      )}
    </div>
  );
}

