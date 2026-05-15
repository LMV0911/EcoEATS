"use client";

import Navbar from "@/components/Navbar";
import { AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { User, Restaurant } from "@/core/domain/entities";
import { UserListItem } from "@/components/admin/UserListItem";
import { RestaurantListItem } from "@/components/admin/RestaurantListItem";
import { UserModal } from "@/components/admin/UserModal";
import { RestaurantModal } from "@/components/admin/RestaurantModal";

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"users" | "restaurants">("users");

  // Modal states
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isRestoModalOpen, setIsRestoModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<Partial<User>>({});
  const [currentResto, setCurrentResto] = useState<
    Partial<Restaurant> & { ownerEmail?: string }
  >({});
  const [isEditing, setIsEditing] = useState(false);

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "user" | "resto",
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("image", file);
    try {
      const res = await fetch("http://localhost:3001/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (type === "resto")
        setCurrentResto({ ...currentResto, imageUrl: data.imageUrl });
    } catch (err) {
      console.error("Upload failed", err);
    }
  };

  const fetchData = useCallback(async () => {
    try {
      const token = localStorage.getItem('ecoeats-token');
      const headers = { 'Authorization': `Bearer ${token}` };

      const usersRes = await fetch("http://localhost:3001/api/users", { headers });
      const usersData: User[] = await usersRes.json();
      setUsers(usersData);

      const restaurantsRes = await fetch("http://localhost:3001/api/restaurants", { headers });
      const restaurantsData: Restaurant[] = await restaurantsRes.json();
      setRestaurants(restaurantsData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initFetch = async () => {
      await fetchData();
    };
    initFetch();
  }, [fetchData]);

  //USER CRUD
  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('ecoeats-token');
    const method = isEditing ? "PUT" : "POST";
    const url = isEditing
      ? `http://localhost:3001/api/users/${currentUser.id}`
      : "http://localhost:3001/api/users";

    await fetch(url, {
      method,
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(currentUser),
    });
    setIsUserModalOpen(false);
    fetchData();
  };

  const deleteUser = async (id: string) => {
    if (confirm("Supprimer cet utilisateur ?")) {
      const token = localStorage.getItem('ecoeats-token');
      await fetch(`http://localhost:3001/api/users/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      fetchData();
    }
  };

  const toggleUserStatus = async (userId: string, currentStatus: boolean) => {
    const token = localStorage.getItem('ecoeats-token');
    await fetch(`http://localhost:3001/api/users/${userId}/status`, {
      method: "PATCH",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ isActive: !currentStatus }),
    });
    fetchData();
  };

  // RESTO CRUD
  const handleSaveResto = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('ecoeats-token');
    const method = isEditing ? "PUT" : "POST";
    const url = isEditing
      ? `http://localhost:3001/api/restaurants/${currentResto.id}`
      : "http://localhost:3001/api/restaurants";

    await fetch(url, {
      method,
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(currentResto),
    });
    setIsRestoModalOpen(false);
    fetchData();
  };

  const deleteResto = async (id: string) => {
    if (confirm("Supprimer ce restaurant ?")) {
      const token = localStorage.getItem('ecoeats-token');
      await fetch(`http://localhost:3001/api/restaurants/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      fetchData();
    }
  };

  return (
    <div className="min-h-screen bg-[#050505]">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-white mb-2 tracking-tighter">
              Backoffice Admin
            </h1>
            <p className="text-white/40">
              Contrôle global de la plateforme EcoEATS.
            </p>
          </div>

          <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveTab("users")}
              className={`px-6 py-3 rounded-xl text-sm font-black transition-all ${activeTab === "users" ? "bg-white text-black" : "text-white/40 hover:text-white"}`}
            >
              UTILISATEURS
            </button>
            <button
              onClick={() => setActiveTab("restaurants")}
              className={`px-6 py-3 rounded-xl text-sm font-black transition-all ${activeTab === "restaurants" ? "bg-white text-black" : "text-white/40 hover:text-white"}`}
            >
              RESTAURANTS
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-white/40 text-center py-20 font-black animate-pulse">
            CHARGEMENT...
          </div>
        ) : (
          <div className="space-y-4">
            {activeTab === "users" &&
              users.map((user, i) => (
                <UserListItem
                  key={user.id}
                  user={user}
                  index={i}
                  onEdit={(u) => {
                    setCurrentUser(u);
                    setIsEditing(true);
                    setIsUserModalOpen(true);
                  }}
                  onToggleStatus={toggleUserStatus}
                  onDelete={deleteUser}
                />
              ))}

            {activeTab === "restaurants" && (
              <>
                <button
                  onClick={() => {
                    setCurrentResto({});
                    setIsEditing(false);
                    setIsRestoModalOpen(true);
                  }}
                  className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-white/20 hover:text-white hover:border-white/30 transition-all font-black uppercase tracking-widest flex items-center justify-center gap-2 mb-6"
                >
                  <Plus size={20} /> Ajouter un restaurant
                </button>
                {restaurants.map((restaurant, i) => (
                  <RestaurantListItem
                    key={restaurant.id}
                    restaurant={restaurant}
                    index={i}
                    onEdit={(r) => {
                      setCurrentResto(r);
                      setIsEditing(true);
                      setIsRestoModalOpen(true);
                    }}
                    onDelete={deleteResto}
                  />
                ))}
              </>
            )}
          </div>
        )}
      </main>

      <AnimatePresence>
        <UserModal
          isOpen={isUserModalOpen}
          onClose={() => setIsUserModalOpen(false)}
          isEditing={isEditing}
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
          onSave={handleSaveUser}
        />
      </AnimatePresence>

      <AnimatePresence>
        <RestaurantModal
          isOpen={isRestoModalOpen}
          onClose={() => setIsRestoModalOpen(false)}
          isEditing={isEditing}
          currentResto={currentResto}
          setCurrentResto={setCurrentResto}
          onSave={handleSaveResto}
          onFileUpload={handleFileUpload}
        />
      </AnimatePresence>
    </div>
  );
}
