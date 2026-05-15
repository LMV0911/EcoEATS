"use client";

import { Dish } from "@/core/domain/entities";
import { formatPrice } from "@/core/domain/logic";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

interface DishCardProps {
  dish: Dish;
  onAddToCart: (dish: Dish) => void;
}

export default function DishCard({ dish, onAddToCart }: DishCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl shadow-xl flex flex-col justify-between"
    >
      <div>
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-white">
            {dish.name}
          </h3>
          <span className="bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-lg text-sm font-bold">
            {formatPrice(dish.price)}
          </span>
        </div>
        <p className="text-white/60 text-sm mb-2">{dish.description}</p>
        {dish.stock !== undefined && dish.stock > 0 && dish.stock <= 5 && (
          <p className="text-amber-400 text-xs font-bold uppercase mb-4 animate-pulse">
            Plus que {dish.stock} en stock !
          </p>
        )}
      </div>
      <button
        onClick={() => onAddToCart(dish)}
        disabled={dish.stock === 0}
        className={`w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl transition-colors font-bold ${
          dish.stock === 0 
          ? "bg-white/10 text-white/20 cursor-not-allowed" 
          : "bg-blue-600 hover:bg-blue-500 text-white"
        }`}
      >
        <Plus size={18} /> {dish.stock === 0 ? "Rupture de stock" : "Ajouter au panier"}
      </button>
    </motion.div>
  );
}
