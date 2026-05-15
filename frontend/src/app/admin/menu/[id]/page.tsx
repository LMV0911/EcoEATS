'use client';

import Navbar from '@/components/Navbar';
import { useState, useEffect } from 'react';
import { Plus, ChevronLeft } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { Restaurant } from '@/core/domain/entities';
import { AdminDishCard } from '@/components/admin/menu/AdminDishCard';
import { AdminDishModal } from '@/components/admin/menu/AdminDishModal';

interface Dish {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
}

export default function AdminMenuManagement() {
    const { id: restaurantId } = useParams();
    const router = useRouter();
    const [dishes, setDishes] = useState<Dish[]>([]);
    const [restaurantName, setRestaurantName] = useState('');
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentDish, setCurrentDish] = useState<Partial<Dish>>({
        name: '',
        price: 0,
        description: ''
    });
    const [isEditing, setIsEditing] = useState(false);

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const formData = new FormData();
        formData.append('image', file);
        try {
            const token = localStorage.getItem('ecoeats-token');
            const res = await fetch('http://localhost:3001/api/upload', { 
                method: 'POST', 
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData 
            });
            const data = await res.json();
            setCurrentDish({ ...currentDish, imageUrl: data.imageUrl });
        } catch (err) { console.error('Upload failed', err); }
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('ecoeats-token');
            const headers = { 'Authorization': `Bearer ${token}` };

            // Fetch restaurant details
            const restoRes = await fetch(`http://localhost:3001/api/restaurants`, { headers });
            const restas: Restaurant[] = await restoRes.json();
            const current = restas.find((r: Restaurant) => r.id === restaurantId);
            if (current) setRestaurantName(current.name);

            // Fetch dishes
            const res = await fetch(`http://localhost:3001/api/restaurants/${restaurantId}/dishes`, { headers });
            const data = await res.json();
            setDishes(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (restaurantId) {
            fetchData();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [restaurantId]);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const method = isEditing ? 'PUT' : 'POST';
        const url = isEditing 
            ? `http://localhost:3001/api/dishes/${currentDish.id}` 
            : 'http://localhost:3001/api/dishes';

        const token = localStorage.getItem('ecoeats-token');
        await fetch(url, {
            method,
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                ...currentDish,
                restaurantId: restaurantId,
                categoryId: '1'
            })
        });
        setIsModalOpen(false);
        fetchData();
    };

    const handleDelete = async (id: string) => {
        if (confirm('Supprimer ce plat ?')) {
            const token = localStorage.getItem('ecoeats-token');
            await fetch(`http://localhost:3001/api/dishes/${id}`, { 
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            fetchData();
        }
    };

    return (
        <div className="min-h-screen bg-[#050505]">
            <Navbar />
            <main className="max-w-7xl mx-auto px-6 py-12">
                <button onClick={() => router.back()} className="flex items-center gap-2 text-white/40 hover:text-white mb-8 transition-colors font-bold uppercase text-[10px] tracking-widest"><ChevronLeft size={16} /> Retour au Dashboard</button>
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black text-white mb-2 tracking-tighter">Menu : {restaurantName}</h1>
                        <p className="text-white/40">Administration des plats de l&apos;établissement.</p>
                    </div>
                    <button onClick={() => { setCurrentDish({ name: '', price: 0, description: '' }); setIsEditing(false); setIsModalOpen(true); }} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-4 rounded-2xl font-black transition-all shadow-lg shadow-emerald-500/20"><Plus size={20} /> AJOUTER UN PLAT</button>
                </div>

                {loading ? (
                    <div className="text-white/40 text-center py-20 font-black animate-pulse">CHARGEMENT...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {dishes.map((dish, i) => (
                            <AdminDishCard 
                                key={dish.id}
                                dish={dish}
                                index={i}
                                onEdit={(d) => { setCurrentDish(d); setIsEditing(true); setIsModalOpen(true); }}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </main>

            <AnimatePresence>
                <AdminDishModal 
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    isEditing={isEditing}
                    currentDish={currentDish}
                    setCurrentDish={setCurrentDish}
                    onSave={handleSave}
                    onFileUpload={handleFileUpload}
                />
            </AnimatePresence>
        </div>
    );
}
