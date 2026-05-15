"use client";

import { Order, OrderStatus } from "@/core/domain/entities";
import { Clock, CheckCircle2, Package, Play } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function RestaurateurView({
  restaurantId,
}: {
  restaurantId: string;
}) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const fetchOrders = () => {
      const token = localStorage.getItem('ecoeats-token');
      fetch(`http://localhost:3001/api/restaurants/${restaurantId}/orders`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
        .then((res) => res.json())
        .then((data) => setOrders(Array.isArray(data) ? data : []))
        .catch((err) => console.error("Error fetching orders:", err));
    };

    fetchOrders();
    const interval = setInterval(fetchOrders, 5000); // Poll every 5s
    return () => clearInterval(interval);
  }, [restaurantId]);

  const updateStatus = async (id: string, newStatus: OrderStatus) => {
    try {
      const token = localStorage.getItem('ecoeats-token');
      const response = await fetch(
        `http://localhost:3001/api/orders/${id}/status`,
        {
          method: "PATCH",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ status: newStatus }),
        },
      );
      if (response.ok) {
        const updatedOrder = await response.json();
        setOrders(orders.map((o) => (o.id === id ? updatedOrder : o)));
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-8">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white">
            Gestion des Commandes
          </h2>
          <p className="text-white/50">
            Gérez la préparation de vos plats en temps réel
          </p>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl">
          <span className="text-emerald-400 font-bold">Restaurant Ouvert</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {["paid", "preparing", "ready"].map((status) => (
          <div
            key={status}
            className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 min-h-150"
          >
            <h3 className="text-lg font-bold text-white/80 mb-6 flex items-center gap-2 uppercase tracking-tighter">
              {status === "paid" && (
                <Clock className="text-orange-400" size={20} />
              )}
              {status === "preparing" && (
                <Play className="text-blue-400" size={20} />
              )}
              {status === "ready" && (
                <CheckCircle2 className="text-emerald-400" size={20} />
              )}
              {status === "paid"
                ? "À Accepter"
                : status === "preparing"
                  ? "En Préparation"
                  : "Prêtes"}
            </h3>

            <div className="space-y-4">
              {orders
                .filter((o) => o.status === status)
                .map((order) => (
                  <motion.div
                    layoutId={order.id}
                    key={order.id}
                    className="bg-white/10 border border-white/10 p-4 rounded-xl shadow-lg"
                  >
                    <div className="flex justify-between text-xs text-white/40 mb-3">
                      <div className="flex flex-col">
                        <span className="font-bold">#{order.serialNumber || order.id}</span>
                        <span className="text-emerald-400 font-bold mt-0.5">{order.customerName}</span>
                      </div>
                      <span>
                        {order.placedAt
                          ? new Date(order.placedAt).toLocaleTimeString()
                          : ""}
                      </span>
                    </div>
                    <div className="space-y-2 mb-4">
                      {order.items?.map((item, i) => (
                        <div key={i} className="text-white text-sm">
                          <span className="font-bold text-emerald-400">
                            {item.quantity}x
                          </span>{" "}
                          {item.itemNameSnapshot || "Article"}
                        </div>
                      ))}
                    </div>
                    <div className="text-white/60 text-xs italic mb-4">
                      📍 {order.deliveryAddress}
                    </div>

                    {status === "paid" && (
                      <button
                        onClick={() => updateStatus(order.id, "preparing")}
                        className="w-full bg-orange-600 hover:bg-orange-500 text-white py-2 rounded-lg text-sm font-bold transition-colors"
                      >
                        Accepter
                      </button>
                    )}
                    {status === "preparing" && (
                      <button
                        onClick={() => updateStatus(order.id, "ready")}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2"
                      >
                        <Package size={16} /> Prêt
                      </button>
                    )}
                  </motion.div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
