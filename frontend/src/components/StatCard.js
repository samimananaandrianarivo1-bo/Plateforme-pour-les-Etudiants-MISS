import React from "react";

export default function StatCard({ label, value, icon }) {
  return (
    <div className="card p-6 text-center">
      <div className="text-4xl mb-2">{icon}</div>
      <p className="text-3xl font-extrabold text-primary">{value}</p>
      <p className="text-gray-500 text-sm mt-1">{label}</p>
    </div>
  );
}
