import React from 'react';
import { Calendar, Coffee } from 'lucide-react';

interface SummaryCardProps {
    totalDays: number;
    totalBeans: number;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ totalDays, totalBeans }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-gradient-to-br from-indigo-500/10 to-indigo-500/5 border border-indigo-500/20 rounded-xl p-5 flex items-center space-x-4">
                <div className="p-3 bg-indigo-500/20 rounded-lg text-indigo-400">
                    <Calendar className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-sm font-medium text-slate-400">Days Remaining</p>
                    <p className="text-2xl font-bold text-slate-100">{totalDays} Days</p>
                </div>
            </div>

            <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-xl p-5 flex items-center space-x-4">
                <div className="p-3 bg-amber-500/20 rounded-lg text-amber-400">
                    <Coffee className="w-6 h-6" />
                </div>
                <div>
                    <p className="text-sm font-medium text-slate-400">Total Beans</p>
                    <p className="text-2xl font-bold text-slate-100">{totalBeans}g</p>
                </div>
            </div>
        </div>
    );
};
