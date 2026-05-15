'use client';

import Navbar from '@/components/Navbar';
import { useState, useEffect } from 'react';
import { HomeHero } from '@/components/home/HomeHero';
import { RestaurantCard } from '@/components/home/RestaurantCard';

interface Restaurant {
    id: string;
    name: string;
    cuisineType?: string;
    status: string;
    imageUrl?: string;
    rating?: number;
    preparationTimeAvgMin?: number;
}

export default function Home() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [loadingRestos, setLoadingRestos] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    useEffect(() => {
        fetch('http://localhost:3001/api/restaurants')
            .then(res => {
                if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
                return res.json();
            })
            .then(data => {
                setRestaurants(Array.isArray(data) ? data : []);
                setLoadingRestos(false);
            })
            .catch(err => {
                console.error('Fetch error on Home:', err);
                setLoadingRestos(false);
            });
    }, []);

    const filteredRestaurants = restaurants.filter(resto => {
        const matchesSearch = resto.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = !selectedCategory || resto.cuisineType === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const categories = Array.from(new Set(restaurants.map(r => r.cuisineType).filter(Boolean))) as string[];

    return (
        <div className="min-h-screen bg-[#050505]">
            <Navbar />
            
            <HomeHero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

            <div className="max-w-7xl mx-auto px-6 pb-24">
                {/* Quick Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-20">
                    <button 
                        onClick={() => setSelectedCategory(null)}
                        className={`px-6 py-3 rounded-2xl font-bold transition-all border ${
                            !selectedCategory 
                            ? 'bg-emerald-500 border-emerald-500 text-black' 
                            : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                        }`}
                    >
                        Tout
                    </button>
                    {categories.map((cat) => (
                        <button 
                            key={cat} 
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-6 py-3 rounded-2xl font-bold transition-all border ${
                                selectedCategory === cat 
                                ? 'bg-emerald-500 border-emerald-500 text-black' 
                                : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Restaurants Grid */}
                {loadingRestos ? (
                    <div className="text-white/40 text-center py-20 font-black uppercase tracking-widest">Chargement des restaurants...</div>
                ) : filteredRestaurants.length === 0 ? (
                    <div className="text-white/40 text-center py-20 font-black uppercase tracking-widest border border-dashed border-white/10 rounded-4xl">
                        Aucun restaurant ne correspond à votre recherche.<br/>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filteredRestaurants.map((resto, i) => (
                            <RestaurantCard 
                                key={resto.id}
                                restaurant={resto}
                                index={i}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
