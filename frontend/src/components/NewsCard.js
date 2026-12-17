import React from "react";
import { Link } from "react-router-dom";

export default function NewsCard({ item }) {
  return (
    <div className="card">
      <div className="h-40 bg-gray-200 overflow-hidden">
        <img
          src={item.image ? `${process.env.REACT_APP_API_URL?.replace("/api", "")}${item.image}` : "https://via.placeholder.com/400x200/003366/FFD700?text=AEMISS"}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-5">
        {item.category && (
          <span className="inline-block bg-primary/10 text-primary text-xs font-semibold px-2 py-1 rounded mb-2">
            {item.category}
          </span>
        )}
        <h3 className="font-bold text-primary mb-1 line-clamp-2">{item.title}</h3>
        <p className="text-gray-500 text-sm mb-3 line-clamp-3">{item.content}</p>
        <Link to={`/news/${item.id}`} className="text-primary font-semibold text-sm hover:underline">
          Lire la suite →
        </Link>
      </div>
    </div>
  );
}
