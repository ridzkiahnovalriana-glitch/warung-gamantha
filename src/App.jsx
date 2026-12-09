// src/App.jsx
import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import { LayoutDashboard, ShoppingCart, Package, Archive, History, LogOut, UserCheck } from 'lucide-react';

import AuthView from './components/AuthView';
import DashboardView from './components/DashboardView';
import PosView from './components/PosView';
import InventoryView from './components/InventoryView';
import StockView from './components/StockView';
import HistoryView from './components/HistoryView';
import { GamanthaLogoSvg } from './components/BrandIcons';

export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    if (window.confirm('Keluar dari sesi kasir Warung Gamantha?')) {
      await signOut(auth);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex flex-col items-center space-y-3">
          <GamanthaLogoSvg className="w-12 h-12 animate-pulse" />
          <p className="text-xs font-bold tracking-widest uppercase text-rose-300">Memuat Sistem Gamantha...</p>
        </div>
      </div>
    );
  }

  // Jika belum login, arahkan ke halaman AuthView (Login & Buat Akun)
  if (!user) {
    return <AuthView />;
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pos', label: 'Kasir (POS)', icon: ShoppingCart },
    { id: 'history', label: 'Riwayat Transaksi', icon: History },
    { id: 'inventory', label: 'Data Barang', icon: Package },
    { id: 'stock', label: 'Manajemen Stok', icon: Archive },
  ];

  return (
    <div className="min-h-screen bg-mesh-pattern bg-slate-50 flex flex-col text-slate-800 relative selection:bg-rose-700 selection:text-white">
      {/* Header / Navbar */}
      <header className="bg-slate-950 text-white shadow-lg sticky top-0 z-40 border-b border-rose-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center">
          <div className="flex items-center space-x-3.5">
            <GamanthaLogoSvg className="w-9 h-9 flex-shrink-0" />
            <div>
              <h1 className="font-black text-base sm:text-lg tracking-tight text-white">
                Warung Sembako Gamantha
              </h1>
              <p className="text-[11px] text-rose-300/80 font-medium">Jl. Sambong Girang, Mangkubumi</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="hidden md:flex items-center space-x-2 text-xs bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-xl font-medium">
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-slate-200">{user.displayName || user.email}</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1.5 bg-rose-800/80 hover:bg-rose-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all border border-rose-600/40"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex-1 flex flex-col lg:flex-row gap-6">
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-64 bg-white rounded-2xl shadow-sm border border-slate-200/90 p-3 lg:h-fit sticky lg:top-24 z-30">
          <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-bold text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-rose-800 text-white shadow-md shadow-rose-900/20'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block mt-6 pt-4 border-t border-slate-100 px-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Developer</p>
            <p className="text-xs font-bold text-slate-700 mt-0.5">Ridzki Ahnovalrian Arifin</p>
            <p className="text-[11px] font-mono text-slate-400">2503010031</p>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200/90 p-5 sm:p-6">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'pos' && <PosView />}
          {activeTab === 'history' && <HistoryView />}
          {activeTab === 'inventory' && <InventoryView />}
          {activeTab === 'stock' && <StockView />}
        </main>
      </div>
    </div>
  );
}