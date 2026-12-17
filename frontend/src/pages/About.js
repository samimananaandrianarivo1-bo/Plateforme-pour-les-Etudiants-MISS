import React from "react";

const bureau = [
  { name: "Rakoto Andry", role: "President", photo: "https://i.pravatar.cc/200?img=12" },
  { name: "Rasoa Miora", role: "Vice-Presidente", photo: "https://i.pravatar.cc/200?img=32" },
  { name: "Rabe Toky", role: "Secretaire General", photo: "https://i.pravatar.cc/200?img=15" },
  { name: "Raza Nomena", role: "Tresoriere", photo: "https://i.pravatar.cc/200?img=45" },
  { name: "Randria Fy", role: "Charge des Evenements", photo: "https://i.pravatar.cc/200?img=22" },
  { name: "Ravo Lova", role: "Charge de Communication", photo: "https://i.pravatar.cc/200?img=27" },
];

export default function About() {
  return (
    <div>
      <section className="bg-slate-50 py-16 text-center border-b border-gray-100">
        <div className="container-px">
          <span className="inline-block text-secondary font-semibold text-sm tracking-wide uppercase mb-3">Association des Etudiants MISS</span>
          <h1 className="text-4xl font-extrabold text-primary">A propos de l'AEMISS</h1>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">Une communaute etudiante engagée pour l'excellence academique et humaine.</p>
        </div>
      </section>

      <section className="container-px py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="section-title">Notre histoire</h2>
          <p className="text-gray-600 leading-relaxed">
            Fondee par des etudiants passionnes du departement Mathematiques, Informatique,
            Statistiques et Systemes, l'AEMISS s'est donnee pour mission de federer la
            communaute etudiante autour de projets academiques, culturels et sociaux.
            Depuis sa creation, l'association n'a cesse de grandir, organisant conferences,
            hackathons, journees d'integration et actions solidaires au benefice de tous
            les etudiants du departement.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="card p-6">
            <h3 className="font-bold text-primary mb-2">🎯 Mission</h3>
            <p className="text-gray-500 text-sm">
              Promouvoir l'excellence academique, l'entraide et l'epanouissement des
              etudiants du departement MISS.
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-bold text-primary mb-2">🔭 Vision</h3>
            <p className="text-gray-500 text-sm">
              Devenir une reference en matiere de dynamisme associatif et
              d'innovation au sein de l'universite.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container-px">
          <h2 className="section-title text-center mx-auto">Organigramme</h2>
          <p className="section-subtitle text-center mx-auto">Structure organisationnelle de l'association</p>
          <div className="flex flex-col items-center gap-4 mt-10">
            <div className="bg-white border border-primary/20 text-primary px-6 py-3 rounded-lg font-semibold shadow-sm">Assemblee Generale</div>
            <div className="w-px h-6 bg-gray-300" />
            <div className="bg-white border border-secondary/20 text-secondary px-6 py-3 rounded-lg font-semibold shadow-sm">Bureau Executif</div>
            <div className="w-px h-6 bg-gray-300" />
            <div className="flex flex-wrap justify-center gap-4">
              {["Commission Evenements", "Commission Communication", "Commission Finances", "Commission Academique"].map((c) => (
                <div key={c} className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm text-gray-600 shadow-sm">
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-px py-16">
        <h2 className="section-title text-center mx-auto">Membres du bureau</h2>
        <p className="section-subtitle text-center mx-auto">Les personnes qui font vivre l'association</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
          {bureau.map((m) => (
            <div key={m.name} className="card text-center p-6">
              <img src={m.photo} alt={m.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-secondary" />
              <h3 className="font-bold text-primary">{m.name}</h3>
              <p className="text-gray-500 text-sm">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16 border-t border-gray-100">
        <div className="container-px grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4 text-primary">Le departement MISS</h2>
            <p className="text-gray-600 leading-relaxed">
              Le departement Mathematiques, Informatique, Statistiques et Systemes forme
              les futurs ingenieurs, chercheurs et data scientists a travers un cursus
              exigeant alliant theorie et pratique, dans un environnement stimulant et
              tourne vers l'innovation.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["Mathematiques", "Informatique", "Statistiques", "Systemes"].map((s) => (
              <div key={s} className="bg-white border border-gray-200 rounded-lg p-4 text-center font-semibold text-gray-700 shadow-sm">{s}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
