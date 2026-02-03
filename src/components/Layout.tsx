import React from 'react';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 selection:bg-indigo-500 selection:text-white">
            <div className="w-full max-w-3xl space-y-8">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 sm:text-5xl md:text-6xl mb-2">
                        Coffee Inventory
                    </h1>
                    <p className="mt-3 max-w-md mx-auto text-slate-400 text-base sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                        Track your beans. Never run out of caffeine.
                    </p>
                </div>
                <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 md:p-8">
                    {children}
                </div>
                <footer className="text-center text-sm text-slate-600 pt-8">
                    <p>Designed for coffee lovers.</p>
                </footer>
            </div>
        </div>
    );
};
