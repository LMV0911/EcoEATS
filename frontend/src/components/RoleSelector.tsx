"use client";

//import { User } from '@/core/domain/entities';
import { UserCircle, Utensils, Bike } from "lucide-react";
//import { motion } from 'framer-motion';

interface RoleSelectorProps {
  currentRole: string;
  onRoleChange: (role: "CLIENT" | "RESTAURATEUR" | "LIVREUR") => void;
}

export default function RoleSelector({
  currentRole,
  onRoleChange,
}: RoleSelectorProps) {
  const roles = [
    { id: "CLIENT", name: "Client", icon: UserCircle, color: "bg-blue-500" },
    {
      id: "RESTAURATEUR",
      name: "Restaurateur",
      icon: Utensils,
      color: "bg-emerald-500",
    },
    { id: "LIVREUR", name: "Livreur", icon: Bike, color: "bg-orange-500" },
  ];

  return (
    <div className="flex gap-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl">
      {roles.map((role) => (
        <button
          key={role.id}
          onClick={() =>
            onRoleChange(role.id as "CLIENT" | "RESTAURATEUR" | "LIVREUR")
          }
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
            currentRole === role.id
              ? `${role.color} text-white shadow-lg scale-105`
              : "bg-white/5 text-white/70 hover:bg-white/10"
          }`}
        >
          <role.icon size={20} />
          <span className="font-medium">{role.name}</span>
        </button>
      ))}
    </div>
  );
}
