import React, { useEffect, useState } from "react";
import newsService from "../services/newsService";
import NewsCard from "../components/NewsCard";

const categories = ["ALL", "ANNOUNCEMENT", "ARTICLE", "PRESS"];

export default function News() {
  const [items, setItems] = useState([]);
  const [category, setCategory] = useState("ALL");
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const call = category === "ALL" ? newsService.getAll() : newsService.getAll(category);
    call.then(setItems).finally(() => setLoading(false));
  }, [category]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!keyword.trim()) {
      setLoading(true);
      const call = category === "ALL" ? newsService.getAll() : newsService.getAll(category);
      call.then(setItems).finally(() => setLoading(false));
      return;
    }
    setLoading(true);
    newsService.search(keyword).then(setItems).finally(() => setLoading(false));
  };

  return (
    <div className="container-px py-16">
      <h1 className="section-title">Actualites & Annonces</h1>
      <p className="section-subtitle">Toute l&apos;actualite de l&apos;AEMISS et du departement MISS.</p>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-full text-sm font-semibold ${category === c ? "bg-primary text-white" : "bg-gray-100 text-gray-600"}`}
          >
            {c}
          </button>
        ))}
        <form onSubmit={handleSearch} className="ml-auto flex gap-2">
          <input className="input-field !py-2" placeholder="Rechercher..." value={keyword} onChange={(e) => setKeyword(e.target.value)} />
          <button className="btn-primary !py-2" type="submit">Rechercher</button>
        </form>
      </div>

      {loading ? (
        <p className="text-gray-400">Chargement...</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((n) => <NewsCard key={n.id} item={n} />)}
          {items.length === 0 && <p className="text-gray-400 col-span-full">Aucune actualite.</p>}
        </div>
      )}
    </div>
  );
}
