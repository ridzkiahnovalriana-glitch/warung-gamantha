// src/components/DashboardView.jsx
import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { TrendingUp, ShoppingCart, AlertTriangle, PackageCheck, BarChart3, PieChart } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Filler,
  Legend
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

export default function DashboardView() {
  const [totalSales, setTotalSales] = useState(0);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [salesChartData, setSalesChartData] = useState(null);
  const [categoryChartData, setCategoryChartData] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 1. Ambil Data Transaksi
        const txQuery = query(collection(db, "transactions"), orderBy("createdAt", "desc"));
        const txSnapshot = await getDocs(txQuery);
        const txList = txSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        setTotalTransactions(txList.length);
        const sumSales = txList.reduce((acc, curr) => acc + (Number(curr.total) || 0), 0);
        setTotalSales(sumSales);
        setRecentTransactions(txList.slice(0, 5));

        // Olah data 7 hari terakhir untuk Line Chart
        const last7Days = [...Array(7)].map((_, i) => {
          const d = new Date();
          d.setDate(d.getDate() - (6 - i));
          return d.toISOString().split('T')[0];
        });

        const dailyTotals = last7Days.map(dateStr => {
          return txList
            .filter(tx => {
              if (!tx.createdAt?.toDate) return false;
              const txDate = tx.createdAt.toDate().toISOString().split('T')[0];
              return txDate === dateStr;
            })
            .reduce((sum, tx) => sum + (Number(tx.total) || 0), 0);
        });

        const formattedLabels = last7Days.map(dateStr => {
          const [, month, day] = dateStr.split('-');
          return `${day}/${month}`;
        });

        setSalesChartData({
          labels: formattedLabels,
          datasets: [
            {
              label: 'Omzet Harian (Rp)',
              data: dailyTotals,
              fill: true,
              borderColor: '#be123c',
              backgroundColor: 'rgba(225, 29, 72, 0.12)',
              pointBackgroundColor: '#881337',
              pointBorderColor: '#fff',
              pointRadius: 5,
              tension: 0.35
            }
          ]
        });

        // 2. Ambil Data Produk & Kategori
        const prodSnapshot = await getDocs(collection(db, "products"));
        const prodList = prodSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setLowStockProducts(prodList.filter(p => Number(p.stock) <= 5));

        const categoryCounts = prodList.reduce((acc, prod) => {
          const cat = prod.category || 'Sembako';
          acc[cat] = (acc[cat] || 0) + 1;
          return acc;
        }, {});

        setCategoryChartData({
          labels: Object.keys(categoryCounts),
          datasets: [
            {
              data: Object.values(categoryCounts),
              backgroundColor: ['#9f1239', '#0f766e', '#d97706', '#334155', '#e11d48'],
              borderWidth: 2,
              borderColor: '#ffffff'
            }
          ]
        });
      } catch (error) {
        console.error("Error memuat dashboard:", error);
      }
    };

    fetchDashboardData();
  }, []);

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `Rp ${Number(ctx.raw).toLocaleString('id-ID')}`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: '#f1f5f9' },
        ticks: {
          font: { size: 11 },
          callback: (val) => `Rp ${(val / 1000).toLocaleString('id-ID')}k`
        }
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 11 } }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { boxWidth: 12, font: { size: 11, weight: 'bold' }, padding: 14 }
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-rose-700">Ringkasan Operasional</span>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Analitik Warung Gamantha</h2>
        </div>
        <p className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg">
          Update Real-Time Firestore
        </p>
      </div>

      {/* Bento KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-slate-900 text-white rounded-2xl p-5 relative overflow-hidden border border-slate-800 shadow-lg">
          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Pendapatan</p>
              <h3 className="text-2xl sm:text-3xl font-black mt-1.5 text-white">
                Rp {totalSales.toLocaleString('id-ID')}
              </h3>
            </div>
            <div className="p-3 bg-rose-600/20 border border-rose-500/30 rounded-xl">
              <TrendingUp className="w-5 h-5 text-rose-400" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 font-medium">
            Akumulasi seluruh transaksi tercatat
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Volume Transaksi</p>
              <h3 className="text-2xl sm:text-3xl font-black mt-1.5 text-slate-900">{totalTransactions} Struk</h3>
            </div>
            <div className="p-3 bg-teal-50 border border-teal-100 rounded-xl">
              <ShoppingCart className="w-5 h-5 text-teal-700" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-teal-700 font-bold">
            Rata-rata: Rp {totalTransactions ? Math.round(totalSales / totalTransactions).toLocaleString('id-ID') : 0} / struk
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Perlu Kulakan (&le; 5)</p>
              <h3 className="text-2xl sm:text-3xl font-black mt-1.5 text-amber-600">{lowStockProducts.length} Item</h3>
            </div>
            <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 font-semibold">
            Segera cek tab Manajemen Stok
          </div>
        </div>
      </div>

      {/* Bento Chart Row (Chart.js) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Grafik Tren Pendapatan (8 Kolom) */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-rose-700" />
              <h3 className="font-extrabold text-slate-800 text-sm sm:text-base">Tren Penjualan 7 Hari Terakhir</h3>
            </div>
            <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-md">Harian</span>
          </div>
          <div className="h-64 w-full">
            {salesChartData ? (
              <Line data={salesChartData} options={lineOptions} />
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-400">Memuat grafik...</div>
            )}
          </div>
        </div>

        {/* Grafik Distribusi Kategori (4 Kolom) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center space-x-2 mb-3">
            <PieChart className="w-5 h-5 text-teal-700" />
            <h3 className="font-extrabold text-slate-800 text-sm sm:text-base">Komposisi Katalog</h3>
          </div>
          <div className="h-60 w-full flex items-center justify-center">
            {categoryChartData && categoryChartData.labels.length > 0 ? (
              <Doughnut data={categoryChartData} options={doughnutOptions} />
            ) : (
              <p className="text-xs text-slate-400 text-center">Belum ada data kategori produk.</p>
            )}
          </div>
        </div>
      </div>

      {/* Tabel Bawah: Peringatan Stok & Transaksi Terbaru */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <h3 className="font-extrabold text-slate-800 text-sm">Butuh Restock Segera</h3>
            </div>
            <span className="text-xs font-bold text-amber-700">{lowStockProducts.length} barang</span>
          </div>
          <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto px-4">
            {lowStockProducts.length === 0 ? (
              <p className="text-xs text-slate-400 py-8 text-center font-medium">Seluruh stok barang dalam batas aman.</p>
            ) : (
              lowStockProducts.map(p => (
                <div key={p.id} className="py-3 flex justify-between items-center text-sm">
                  <div>
                    <p className="font-bold text-slate-800">{p.name}</p>
                    <p className="text-[11px] text-slate-400">{p.category || 'Sembako'}</p>
                  </div>
                  <span className="bg-amber-50 border border-amber-200 text-amber-700 px-2.5 py-1 rounded-lg text-xs font-extrabold">
                    Sisa {p.stock}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <PackageCheck className="w-4 h-4 text-teal-600" />
              <h3 className="font-extrabold text-slate-800 text-sm">Transaksi Terbaru</h3>
            </div>
            <span className="text-xs font-bold text-teal-700">5 Terakhir</span>
          </div>
          <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto px-4">
            {recentTransactions.length === 0 ? (
              <p className="text-xs text-slate-400 py-8 text-center font-medium">Belum ada transaksi tercatat.</p>
            ) : (
              recentTransactions.map((tx) => (
                <div key={tx.id} className="py-3 flex justify-between items-center text-sm">
                  <div>
                    <p className="font-extrabold text-slate-800">Rp {Number(tx.total || 0).toLocaleString('id-ID')}</p>
                    <p className="text-[11px] text-slate-500">
                      Tunai: Rp {Number(tx.cashPaid || 0).toLocaleString('id-ID')}
                    </p>
                  </div>
                  <span className="bg-teal-50 border border-teal-200 text-teal-700 px-2.5 py-1 rounded-lg text-xs font-bold">
                    Lunas
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}