"use client"
import { MapPin, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

export default function Kapcsolat() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Küldendő adatok:", formData);

    try {
      const docRef = await addDoc(collection(db, "messages"), {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        createdAt: serverTimestamp(),
      });

      // console.log("Sikeres mentés, ID:", docRef.id);

      // alert("Üzenet sikeresen elküldve!");

      setFormData({ name: '', email: '', subject: '', message: '' });

    } catch (err) {
      console.error("Hiba történt a küldés során:", err);
    }
    try {
    const loadingToast = toast.loading('Üzenet küldése...');

    await addDoc(collection(db, "messages"), {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      createdAt: serverTimestamp(),
    });
    toast.success('Üzenet sikeresen elküldve!', { id: loadingToast });
    
    setFormData({ name: '', email: '', subject: '', message: '' });

  } catch (err) {
    console.error(err);
    toast.error('Hiba történt a küldés során!');
  }
  };

  return (
      <section className="bg-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#005f6b] uppercase tracking-wider mb-2">
              Kapcsolat
            </h2>
            <p className="text-gray-400 mb-4">Kérdése van? Keressen bizalommal!</p>
            <div className="w-24 h-1 bg-[#00d1ff] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

            <div className="bg-[#121212] p-8 md:p-12 rounded-xl border border-gray-800 h-full flex flex-col justify-center space-y-10">

              <div className="flex items-center gap-6 group">
                <div className="bg-[#00bcd4] p-4 rounded-full text-white group-hover:scale-110 transition-transform">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">Cím</h3>
                  <p className="text-gray-400">1234 Tapolca, asd utca 5.</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="bg-[#00bcd4] p-4 rounded-full text-white group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">Email</h3>
                  <p className="text-gray-400">kapcsolat@nemtom.hu</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="bg-[#00bcd4] p-4 rounded-full text-white group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">Telefon</h3>
                  <p className="text-gray-400">+36 30 123 4567</p>
                </div>
              </div>

            </div>

            <div className="bg-[#121212] p-8 md:p-10 rounded-xl border border-gray-800 shadow-2xl">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Név"
                    id='name'
                    name='name'
                    onChange={handleChange}
                    value={formData.name}
                    className="name w-full bg-black border border-gray-700 rounded-lg p-4 text-white focus:border-[#00bcd4] focus:outline-none transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Email cím"
                    id='email'
                    name='email'
                    onChange={handleChange}
                    value={formData.email}
                    className="email w-full bg-black border border-gray-700 rounded-lg p-4 text-white focus:border-[#00bcd4] focus:outline-none transition-colors"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Tárgy"
                  id='subject'
                  name='subject'
                  onChange={handleChange}
                  value={formData.subject}
                  className="subject w-full bg-black border border-gray-700 rounded-lg p-4 text-white focus:border-[#00bcd4] focus:outline-none transition-colors"
                />

                <textarea
                  placeholder="Üzenet"
                  rows={6}
                  id='message'
                  name='message'
                  onChange={handleChange}
                  value={formData.message}
                  className="message w-full bg-black border border-gray-700 rounded-lg p-4 text-white focus:border-[#00bcd4] focus:outline-none transition-colors resize-none"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-[#00bcd4] hover:bg-[#00acc1] text-white font-bold py-4 rounded-full uppercase tracking-widest transition-all shadow-lg active:scale-95"
                >
                  Üzenet küldése
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
  );
}