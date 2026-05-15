import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';

interface OrderReviewFormProps {
    rating: number;
    setRating: (rating: number) => void;
    comment: string;
    setComment: (comment: string) => void;
    isReviewSubmitted: boolean;
    handleRate: () => void;
    hoveredRating: number;
    setHoveredRating: (rating: number) => void;
}

export const OrderReviewForm: React.FC<OrderReviewFormProps> = ({
    rating,
    setRating,
    comment,
    setComment,
    isReviewSubmitted,
    handleRate,
    hoveredRating,
    setHoveredRating
}) => {
    if (isReviewSubmitted) {
        return (
            <div className="bg-emerald-400/10 border border-emerald-400/20 p-8 rounded-4xl text-center">
                <div className="w-16 h-16 bg-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="text-[#050505]" size={32} />
                </div>
                <h3 className="text-xl font-black text-white mb-1 uppercase tracking-tighter">Merci pour votre avis !</h3>
                <p className="text-white/40 text-sm">Votre note a bien été prise en compte.</p>
            </div>
        );
    }

    return (
        <div className="bg-emerald-400/5 border border-emerald-400/20 p-8 rounded-4xl text-center">
            <h3 className="text-xl font-black text-white mb-2 uppercase tracking-tighter">Comment était votre repas ?</h3>
            <p className="text-white/40 text-sm mb-6">Notez votre commande pour aider le restaurant à s&apos;améliorer.</p>
            
            <div className="flex justify-center gap-3 mb-8">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        onClick={() => setRating(star)}
                        className="transition-all duration-300 transform hover:scale-125"
                        title={`Noter ${star} étoiles`}
                    >
                        <Star 
                            size={42} 
                            className={`transition-colors ${
                                (hoveredRating || rating) >= star 
                                    ? 'fill-yellow-400 text-yellow-400' 
                                    : 'text-white/10'
                            }`} 
                        />
                    </button>
                ))}
            </div>

            <textarea 
                placeholder="Laissez un petit commentaire (optionnel)..."
                value={comment}
                onChange={e => setComment(e.target.value)}
                className="w-full bg-white/5 border border-white/10 p-6 rounded-2xl text-white outline-none focus:border-emerald-500/50 transition-all text-sm mb-6 h-32 resize-none"
                aria-label="Commentaire de l'avis"
            />

            <button 
                disabled={rating === 0}
                onClick={handleRate}
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest transition-all ${
                    rating > 0 
                        ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-400' 
                        : 'bg-white/5 text-white/20 cursor-not-allowed'
                }`}
            >
                Envoyer mon avis
            </button>
        </div>
    );
};
