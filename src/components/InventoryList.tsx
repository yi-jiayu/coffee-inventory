import React from 'react';
import { format } from 'date-fns';
import { Package, Trash2, CalendarClock } from 'lucide-react';
import { type CoffeeBag, type BagSchedule } from '../utils/calculator';

interface InventoryListProps {
    bags: CoffeeBag[];
    schedule: BagSchedule[];
    onRemoveBag: (id: string) => void;
}

export const InventoryList: React.FC<InventoryListProps> = ({ bags, schedule, onRemoveBag }) => {
    if (bags.length === 0) {
        return (
            <div className="text-center py-12 text-slate-500 border-2 border-dashed border-slate-800 rounded-xl mt-8">
                <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No bags in inventory.</p>
                <p className="text-sm">Add some coffee above!</p>
            </div>
        );
    }

    return (
        <div className="mt-8 space-y-4">
            <h2 className="text-xl font-semibold text-slate-200 flex items-center gap-2">
                <Package className="w-5 h-5 text-indigo-400" />
                Integration Schedule
            </h2>
            <div className="space-y-3">
                {bags.map((bag, index) => {
                    const bagSchedule = schedule.find(s => s.id === bag.id);
                    const openDate = bagSchedule ? bagSchedule.openDate : null;
                    const daysLasting = bagSchedule ? bagSchedule.daysLasting : 0;

                    return (
                        <div
                            key={bag.id}
                            className="bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-lg p-4 flex items-center justify-between hover:bg-slate-800 transition-colors group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
                                    {index + 1}
                                </div>
                                <div>
                                    <div className="font-medium text-slate-200">{bag.name} <span className="text-slate-500 text-sm">({bag.weight}g)</span></div>
                                    {openDate && (
                                        <div className="text-sm text-cyan-400 flex items-center gap-1 mt-0.5">
                                            <CalendarClock className="w-3 h-3" />
                                            Opens: {format(openDate, 'MMM do, yyyy')}
                                            <span className="text-slate-500 mx-1">•</span>
                                            <span className="text-slate-400">Lasts {Math.round(daysLasting)} days</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <button
                                onClick={() => onRemoveBag(bag.id)}
                                className="text-slate-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                                aria-label="Remove bag"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
