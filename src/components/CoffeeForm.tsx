import React, { useState } from 'react';
import { Plus, Settings } from 'lucide-react';

interface CoffeeFormProps {
    dailyUsage: number;
    onUpdateUsage: (grams: number) => void;
    onAddBag: (weight: number, name: string) => void;
}

export const CoffeeForm: React.FC<CoffeeFormProps> = ({ dailyUsage, onUpdateUsage, onAddBag }) => {
    const [bagWeight, setBagWeight] = useState<string>('');
    const [bagName, setBagName] = useState<string>('');

    const handleAddBag = (e: React.FormEvent) => {
        e.preventDefault();
        const weight = parseFloat(bagWeight);
        if (!isNaN(weight) && weight > 0) {
            onAddBag(weight, bagName.trim() || 'Generic Coffee');
            setBagWeight('');
            setBagName('');
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <label htmlFor="dailyUsage" className="block text-sm font-medium text-slate-400 mb-2 flex items-center gap-2">
                    <Settings className="w-4 h-4" /> Daily Usage (grams)
                </label>
                <div className="relative">
                    <input
                        type="number"
                        id="dailyUsage"
                        min="1"
                        value={dailyUsage}
                        onChange={(e) => onUpdateUsage(Math.max(0, parseFloat(e.target.value) || 0))}
                        className="block w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                        <span className="text-slate-500">g/day</span>
                    </div>
                </div>
            </div>

            <form onSubmit={handleAddBag} className="flex gap-4 items-end flex-wrap md:flex-nowrap">
                <div className="flex-1 min-w-[200px]">
                    <label htmlFor="bagName" className="block text-sm font-medium text-slate-400 mb-2">
                        Coffee Name
                    </label>
                    <input
                        type="text"
                        id="bagName"
                        value={bagName}
                        onChange={(e) => setBagName(e.target.value)}
                        placeholder="e.g. Ethiopia Yirgacheffe"
                        className="block w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                    />
                </div>
                <div className="w-32">
                    <label htmlFor="bagWeight" className="block text-sm font-medium text-slate-400 mb-2">
                        Weight
                    </label>
                    <div className="relative">
                        <input
                            type="number"
                            id="bagWeight"
                            min="1"
                            value={bagWeight}
                            onChange={(e) => setBagWeight(e.target.value)}
                            placeholder="0"
                            className="block w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                        />
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                            <span className="text-slate-500">g</span>
                        </div>
                    </div>
                </div>
                <button
                    type="submit"
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium py-3 px-6 rounded-lg shadow-lg flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed h-[50px]"
                    disabled={!bagWeight}
                >
                    <Plus className="w-5 h-5" />
                    Add
                </button>
            </form>
        </div>
    );
};
