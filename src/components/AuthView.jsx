// src/components/AuthView.jsx
import React, { useState } from 'react';
import { auth, db } from '../firebase';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { GamanthaLogoSvg } from './BrandIcons';

export default function AuthView() {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      if (isRegisterMode) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await updateProfile(user, { displayName: fullName });

        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          name: fullName,
          email: email,
          role: 'Kasir / Admin',
          warung: 'Warung Sembako Gamantha',
          createdAt: serverTimestamp()
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (err) {
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/wrong-password') {
        setErrorMsg('Email atau kata sandi tidak sesuai.');
      } else if (err.code === 'auth/email-already-in-use') {
        setErrorMsg('Email ini sudah terdaftar. Silakan masuk.');
      } else if (err.code === 'auth/weak-password') {
        setErrorMsg('Kata sandi minimal 6 karakter.');
      } else {
        setErrorMsg('Gagal memproses autentikasi. Periksa koneksi atau konfigurasi Firebase.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FDA4AF" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-rose-700/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-red-900/30 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10 border border-slate-800/40">
        <div className="lg:col-span-5 bg-gradient-to-br from-rose-950 via-rose-900 to-red-950 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <svg viewBox="0 0 200 200" className="absolute -right-12 -bottom-12 w-64 h-64 text-rose-500/10 pointer-events-none" fill="currentColor">
            <circle cx="100" cy="100" r="90" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="8" />
          </svg>

          <div className="space-y-6 relative z-10">
            <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-white/15">
              <GamanthaLogoSvg className="w-8 h-8" />
              <span className="font-bold text-sm tracking-wide text-rose-100">GAMANTHA POS v2.0</span>
            </div>

            <div className="space-y-3 pt-4">
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                Kendali Penuh Kasir & Stok Sembako.
              </h1>
              <p className="text-rose-200/80 text-sm leading-relaxed">
                Sistem manajemen transaksi terpadu untuk operasional harian <strong className="text-white">Warung Sembako Gamantha</strong>, Jl. Sambong Girang, Mangkubumi.
              </p>
            </div>
          </div>

          <div className="pt-10 relative z-10 border-t border-rose-800/60 mt-8">
            <p className="text-[11px] uppercase tracking-widest text-rose-300/70 font-bold">Sistem Dikembangkan Oleh</p>
            <p className="text-sm font-bold text-white mt-0.5">Ridzki Ahnovalrian Arifin</p>
            <p className="text-xs font-mono text-rose-200/70">NIM: 2503010031 • Teknik Informatika</p>
          </div>
        </div>

        <div className="lg:col-span-7 p-8 sm:p-12 bg-white flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-rose-700 bg-rose-50 px-3 py-1 rounded-full">
                {isRegisterMode ? 'Registrasi Pengelola' : 'Akses Sistem Kasir'}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
                {isRegisterMode ? 'Buat Akun Firebase Baru' : 'Selamat Datang Kembali'}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {isRegisterMode
                  ? 'Daftarkan akun kasir atau pemilik untuk mengakses sistem POS.'
                  : 'Masuk menggunakan email dan kata sandi yang terdaftar di Firebase.'}
              </p>
            </div>

            {errorMsg && (
              <div className="flex items-center space-x-2.5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-xs font-semibold">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {isRegisterMode && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Lengkap Kasir / Pemilik</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Contoh: Ridzki Ahnovalrian"
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-rose-600 focus:bg-white transition-all"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Alamat Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="kasir@gamantha.id"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-rose-600 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Kata Sandi</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full pl-10 pr-11 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-rose-600 focus:bg-white transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-rose-800 hover:bg-rose-900 disabled:bg-slate-400 text-white font-bold py-3.5 rounded-xl text-sm shadow-lg shadow-rose-900/25 flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <span>{loading ? 'Memproses...' : isRegisterMode ? 'Daftarkan Akun & Masuk' : 'Masuk ke Kasir'}</span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-500 font-medium">
                {isRegisterMode ? 'Sudah memiliki akun terdaftar?' : 'Belum punya akun kasir di Firebase?'}{' '}
                <button
                  type="button"
                  onClick={() => {
                    setIsRegisterMode(!isRegisterMode);
                    setErrorMsg('');
                  }}
                  className="text-rose-700 font-extrabold hover:underline ml-1"
                >
                  {isRegisterMode ? 'Masuk di sini' : 'Buat Akun Baru'}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}