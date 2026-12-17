import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import newsService from "../services/newsService";

export default function NewsDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    newsService.getById(id).then(setItem).catch(() => {});
  }, [id]);

  if (!item) return <div className="container-px py-24 text-center text-gray-400">Chargement...</div>;

  return (
    <div className="container-px py-16 max-w-3xl mx-auto">
      <img
        src={item.image ? `${process.env.REACT_APP_API_URL?.replace("/api", "")}${item.image}` : "https://via.placeholder.com/800x350/003366/FFD700?text=AEMISS"}
        alt={item.title}
        className="w-full h-72 object-cover rounded-xl mb-8"
      />
      {item.category && <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded mb-3">{item.category}</span>}
      <h1 className="text-3xl font-bold text-primary mb-2">{item.title}</h1>
      <p className="text-gray-400 text-sm mb-6">
        Par {item.authorName} · {new Date(item.createdAt).toLocaleDateString("fr-FR", { dateStyle: "long" })}
      </p>
      <p className="text-gray-700 leading-relaxed whitespace-pre-line">{item.content}</p>
    </div>
  );
}
