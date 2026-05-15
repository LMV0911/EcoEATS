"use client";

import { Dish, Cart } from "@/core/domain/entities";
import { canAddtoCart, calculateDeliveryFee } from "@/core/domain/logic";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import PaymentModal from "./PaymentModal";
import DishCard from "./DishCard";
import CartView from "./CartView";

export default function ClientView({
  restaurantId,
}: {
  restaurantId?: string;
}) {
  const { user } = useAuth();
  const router = useRouter();
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [cart, setCart] = useState<Cart>({ restaurantId: null, items: [] });
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3001/api/dishes")
      .then((res) => res.json())
      .then((data) => {
        if (restaurantId) {
          setDishes(data.filter((d: Dish) => d.restaurantId === restaurantId));
        } else {
          setDishes(data);
        }
      })
      .catch((err) => {
        console.error("Error fetching dishes:", err);
        setDishes([]);
      });
  }, [restaurantId]);

  const addToCart = (dish: Dish) => {
    if (!canAddtoCart(cart, dish)) {
      if (confirm("Voulez-vous vider votre panier actuel pour commander dans un autre restaurant ?")) {
        setCart({ restaurantId: dish.restaurantId || null, items: [{ dish, quantity: 1 }] });
      }
      return;
    }

    if (dish.stock !== undefined && dish.stock <= 0) {
      alert("Ce plat est malheureusement en rupture de stock.");
      return;
    }

    const existingItem = cart.items.find((item) => item.dish.id === dish.id);
    if (existingItem) {
      if (dish.stock !== undefined && existingItem.quantity >= dish.stock) {
        alert("Stock maximal atteint pour ce plat.");
        return;
      }
      setCart({
        ...cart,
        items: cart.items.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        ),
      });
    } else {
      setCart({
        restaurantId: dish.restaurantId || null,
        items: [...cart.items, { dish, quantity: 1 }],
      });
    }
  };

  const total = cart.items.reduce((acc, item) => acc + item.dish.price * item.quantity, 0);
  const deliveryFee = total > 0 ? calculateDeliveryFee(5) : 0;

  const handleOrderClick = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = async () => {
    const token = localStorage.getItem('ecoeats-token');
    const response = await fetch("http://localhost:3001/api/orders", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        clientId: user?.id,
        restaurantId: cart.restaurantId,
        items: cart.items.map((item) => ({
          dishId: item.dish.id,
          quantity: item.quantity,
          dishName: item.dish.name,
          priceAtOrder: item.dish.price,
        })),
        totalPrice: total + deliveryFee,
      }),
    });
    
    if (response.ok) {
      setCart({ restaurantId: null, items: [] });
      setTimeout(() => router.push("/client/orders"), 4500); 
    } else {
      throw new Error("Erreur lors de la commande");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto p-6">
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-3xl font-bold text-white mb-8">Découvrez les Menus</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} onAddToCart={addToCart} />
          ))}
        </div>
      </div>

      <div className="lg:col-span-1">
        <CartView 
          cart={cart} 
          total={total} 
          deliveryFee={deliveryFee} 
          onOrder={handleOrderClick}
          userLoggedIn={!!user}
        />
      </div>

      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        amount={total + deliveryFee}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
