import React from 'react';
import { Star } from 'lucide-react';

interface Review {
    id: string;
    rating: number;
    comment: string;
    email?: string;
    created_at: string;
    first_name?: string;
    last_name?: string;
}

interface ReviewCardProps {
    review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
    return (
        <div className="bg-white/5 border border-white/10 p-6 rounded-4xl hover:bg-white/10 transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
                <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                        <Star 
                            key={i} 
                            size={14} 
                            className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-white/10"} 
                        />
                    ))}
                </div>
                <div className="text-[10px] font-bold text-white/40 uppercase">
                    {new Date(review.created_at).toLocaleDateString()}
                </div>
            </div>
            <p className="text-white/80 text-sm mb-4 italic leading-relaxed">
                &quot;{review.comment || "Pas de commentaire laissé"}&quot;
            </p>
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-black font-black text-xs">
                    {(review.first_name?.[0] || review.email?.[0] || 'U').toUpperCase()}
                </div>
                <div className="text-xs font-bold text-white">
                    {review.first_name ? `${review.first_name} ${review.last_name?.[0]}.` : review.email?.split('@')[0]}
                </div>
            </div>
        </div>
    );
};
