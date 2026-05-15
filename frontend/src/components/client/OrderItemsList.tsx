import React from 'react';
import { Receipt } from 'lucide-react';

interface OrderItem {
    id: string;
    itemNameSnapshot: string;
    quantity: number;
    unitPriceSnapshot: number;
    lineTotal: number;
}

interface OrderItemsListProps {
    items?: OrderItem[];
}

export const OrderItemsList: React.FC<OrderItemsListProps> = ({ items }) => {
    return (
        <div className="bg-white/5 border border-white/10 p-6 rounded-4xl">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Receipt className="text-emerald-400" /> Détail de la commande
            </h2>
            <div className="space-y-4">
                {items && items.length > 0 ? (
                    items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center pb-4 border-b border-white/5 last:border-0 last:pb-0">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-xs font-black text-white">
                                    {item.quantity}x
                                </div>
                                <div className="text-white font-medium">{item.itemNameSnapshot || 'Article'}</div>
                            </div>
                            <div className="text-white/70">
                                {(item.lineTotal || (item.quantity * (item.unitPriceSnapshot || 0))).toFixed(2)}€
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-white/40 text-sm italic">
                        Le détail des articles n&apos;est pas disponible pour cette commande.
                    </div>
                )}
            </div>
        </div>
    );
};
