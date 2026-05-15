"use client";

import { Cart } from "@/core/domain/entities";
import { formatPrice } from "@/core/domain/logic";
import { ShoppingCart } from "lucide-react";

interface CartViewProps {
  cart: Cart;
  total: number;
  deliveryFee: number;
  onOrder: () => void;
  userLoggedIn: boolean;
}

export default function CartView({ cart, total, deliveryFee, onOrder, userLoggedIn }: CartViewProps) {
  return (
    <div className="sticky top-24 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl overflow-hidden">
      <div className="flex items-center gap-3 mb-6">
        <ShoppingCart className="text-blue-400" />
        <h2 className="text-2xl font-bold text-white">Votre Panier</h2>
      </div>

      <div className="space-y-4 max-h-[50vh] overflow-y-auto mb-6 pr-2 custom-scrollbar">
        {cart.items.length === 0 ? (
          <p className="text-white/40 text-center py-8">
            Votre panier est vide
          </p>
        ) : (
          cart.items.map((item) => (
            <div
              key={item.dish.id}
              className="flex justify-between items-center bg-white/5 p-3 rounded-xl"
            >
              <div>
                <h4 className="text-white font-medium">{item.dish.name}</h4>
                <p className="text-white/50 text-xs">
                  {formatPrice(item.dish.price)} x {item.quantity}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-white/10 pt-4 space-y-2">
        <div className="flex justify-between text-white text-xl font-bold pt-2">
          <span>Total</span>
          <span className="text-emerald-400">
            {formatPrice(total + deliveryFee)}
          </span>
        </div>
      </div>

      <button
        disabled={cart.items.length === 0}
        onClick={onOrder}
        className="w-full mt-8 bg-emerald-600 hover:bg-emerald-500 disabled:bg-white/10 disabled:text-white/20 text-white py-4 rounded-2xl transition-all font-bold text-lg shadow-lg hover:shadow-emerald-500/20"
      >
        {userLoggedIn ? "Commander" : "Se connecter pour commander"}
      </button>
    </div>
  );
}
