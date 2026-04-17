"use client";

import React, { useState } from 'react';
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";
import { toast } from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Sikeres belépés!");
      router.push("/admin"); // Belépés után az adminra dob
    } catch (error: any) {
      toast.error("Hibás adatok!");
    }
  };

  return (
    <div className="bg-black min-h-screen flex items-center justify-center p-4">
      <div className="bg-[#121212] p-8 rounded-2xl border border-gray-800 w-full max-w-md shadow-2xl">
        <h1 className="text-2xl font-bold text-white mb-6 text-center tracking-widest uppercase">Admin Belépés</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="email" 
            placeholder="E-mail" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black border border-gray-700 rounded-lg p-4 text-white focus:border-[#00bcd4] outline-none"
            required
          />
          <input 
            type="password" 
            placeholder="Jelszó" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black border border-gray-700 rounded-lg p-4 text-white focus:border-[#00bcd4] outline-none"
            required
          />
          <button type="submit" className="w-full bg-[#00bcd4] text-white font-bold py-4 rounded-full hover:bg-[#00acc1] transition-all uppercase tracking-widest">
            Bejelentkezés
          </button>
        </form>
      </div>
    </div>
  );
}