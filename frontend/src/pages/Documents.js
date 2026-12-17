import React, { useEffect, useState } from "react";
import documentService from "../services/documentService";

const categories = ["ALL", "COURSE", "ADMIN", "EVENT", "OTHER"];

export default function Documents() {
  const [docs, setDocs] = useState([]);
  const [category, setCategory] = useState("ALL");

  useEffect(() => {
    const call = category === "ALL" ? documentService.getAll() : documentService.getAll(category);
    call.then(setDocs).catch(() => {});
  }, [category]);

  return (
    <div className="container-px py-16">
      <h1 className="section-title">Centre de documents</h1>
      <p className="section-subtitle">Cours, supports administratifs et documents utiles.</p>

      <div className="flex flex-wrap gap-3 mb-8">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-2 rounded-full text-sm font-semibold ${category === c ? "bg-primary text-white" : "bg-gray-100 text-gray-600"}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md divide-y divide-gray-100">
        {docs.map((d) => (
          <div key={d.id} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📄</span>
              <div>
                <p className="font-semibold text-primary">{d.title}</p>
                <p className="text-xs text-gray-400">{d.category} — {new Date(d.uploadDate).toLocaleDateString("fr-FR")}</p>
              </div>
            </div>
            <a
              href={`${process.env.REACT_APP_API_URL?.replace("/api", "")}${d.fileUrl}`}
              target="_blank" rel="noreferrer"
              className="btn-outline !py-2 !px-4 text-sm"
            >
              Telecharger
            </a>
          </div>
        ))}
        {docs.length === 0 && <p className="text-gray-400 p-6">Aucun document disponible.</p>}
      </div>
    </div>
  );
}
