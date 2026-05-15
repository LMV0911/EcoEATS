'use client';

import LivreurView from '@/components/LivreurView';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Navbar from '@/components/Navbar';

export default function LivreurPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && (!user || user.role !== 'courier')) {
            router.push('/login');
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) return null;

    return (
        <div className="min-h-screen bg-[#050505]">
            <Navbar />
            <main className="py-12">
                <LivreurView />
            </main>
        </div>
    );
}
