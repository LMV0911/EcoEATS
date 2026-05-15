'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Leaf, LogOut, User as UserIcon } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
    const { user, logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push('/login');
    };

    const getNavLinks = () => {
        if (!user) return [];
        const baseLinks = [
            { href: '/', label: 'Commander' },
            { href: '/client/orders', label: 'Mes Commandes' }
        ];

        switch (user.role) {
            case 'customer':
                return [
                    ...baseLinks,
                    { href: '/client/profile', label: 'Profil' }
                ];
            case 'restaurant_admin':
                return [
                    ...baseLinks,
                    { href: '/restaurateur', label: 'Tableau de Bord' },
                    { href: '/restaurateur/menu', label: 'Mon Menu' }
                ];
            case 'courier':
                return [
                    ...baseLinks,
                    { href: '/livreur', label: 'Missions' }
                ];
            case 'admin':
                return [
                    ...baseLinks,
                    { href: '/admin', label: 'Administration' }
                ];
            default:
                return baseLinks;
        }
    };

    const navLinks = getNavLinks();

    return (
        <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-white/5 bg-black/20">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform">
                        <Leaf className="text-black" size={20} fill="currentColor" />
                    </div>
                    <h1 className="text-xl font-black tracking-tighter text-white">
                        Eco<span className="text-emerald-500">EATS</span>
                    </h1>
                </Link>

                <div className="flex items-center gap-6">
                    {user ? (
                        <>
                            <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10 mr-4">
                                {navLinks.map(link => (
                                    <Link 
                                        key={link.href} 
                                        href={link.href}
                                        className="px-4 py-1.5 text-xs font-bold text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all"
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>

                            <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
                                <UserIcon size={16} className="text-emerald-400" />
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-white leading-tight">{user.email}</span>
                                    <span className="text-[10px] text-white/40 uppercase tracking-widest">{user.role}</span>
                                </div>
                            </div>

                            <button 
                                onClick={handleLogout}
                                className="p-2 text-white/40 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                                title="Déconnexion"
                            >
                                <LogOut size={20} />
                            </button>
                        </>
                    ) : (
                        <Link 
                            href="/login"
                            className="bg-white/5 hover:bg-white/10 text-white px-6 py-2 rounded-full border border-white/10 transition-all font-bold text-sm"
                        >
                            Connexion
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
