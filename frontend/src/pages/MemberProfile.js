import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import memberService from "../services/memberService";

export default function MemberProfile() {
  const { id } = useParams();
  const [member, setMember] = useState(null);

  useEffect(() => {
    memberService.getById(id).then(setMember).catch(() => {});
  }, [id]);

  if (!member) return <div className="container-px py-24 text-center text-gray-400">Chargement du profil...</div>;

  return (
    <div className="container-px py-16 max-w-2xl mx-auto">
      <div className="card p-8 text-center">
        <img
          src={member.photo ? `${process.env.REACT_APP_API_URL?.replace("/api", "")}${member.photo}` : `https://i.pravatar.cc/150?u=${member.email}`}
          alt={member.firstName}
          className="w-28 h-28 rounded-full mx-auto mb-4 object-cover border-4 border-secondary"
        />
        <h1 className="text-2xl font-bold text-primary">{member.firstName} {member.lastName}</h1>
        <p className="text-gray-500">{member.specialization} - {member.level}</p>
        <div className="grid sm:grid-cols-2 gap-4 mt-8 text-left">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-xs text-gray-400">Numero etudiant</p>
            <p className="font-semibold text-primary">{member.studentNumber}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-xs text-gray-400">Statut</p>
            <p className="font-semibold text-primary">{member.membershipStatus}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-xs text-gray-400">Email</p>
            <p className="font-semibold text-primary">{member.email}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-xs text-gray-400">Telephone</p>
            <p className="font-semibold text-primary">{member.phone || "-"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
