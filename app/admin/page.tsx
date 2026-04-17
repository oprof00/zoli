"use client";

import React, { useEffect, useState } from 'react';
import { auth, db } from "@/lib/firebase";
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  doc, 
  deleteDoc 
} from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Trash2, User, Calendar, LogOut } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: any;
}

export default function AdminPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push("/login");
      } else {
        setUser(currentUser);
      }
    });

    return () => unsubscribeAuth();
  }, [router]);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "messages"), orderBy("createdAt", "desc"));
    
    const unsubscribeSnapshot = onSnapshot(q, (querySnapshot) => {
      const msgs: Message[] = [];
      querySnapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() } as Message);
      });
      setMessages(msgs);
      setLoading(false);
    });

    return () => unsubscribeSnapshot();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (confirm("Biztosan törölni szeretnéd ezt az üzenetet?")) {
      try {
        await deleteDoc(doc(db, "messages", id));
        toast.success("Üzenet törölve!");
      } catch (error) {
        toast.error("Hiba a törlésnél.");
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      toast.error("Hiba a kijelentkezésnél.");
    }
  };

  if (loading || !user) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center text-[#00bcd4]">
        <div className="animate-pulse tracking-widest uppercase">Betöltés...</div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen text-white p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-12 border-b border-gray-800 pb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#00bcd4] uppercase tracking-tighter">
              Admin Panel
            </h1>
            <p className="text-gray-500 text-xs mt-1">Beérkezett üzenetek kezelése</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-gray-900 hover:bg-red-900/20 text-gray-400 hover:text-red-500 px-4 py-2 rounded-lg border border-gray-800 transition-all text-sm"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Kijelentkezés</span>
          </button>
        </header>

        <div className="grid gap-6">
          {messages.length === 0 ? (
            <div className="text-center py-20 border-2 border-dashed border-gray-900 rounded-2xl">
              <p className="text-gray-600 tracking-wide">Nincsenek üzenetek az adatbázisban.</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div 
                key={msg.id} 
                className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6 shadow-xl hover:shadow-[#00bcd4]/5 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2 bg-[#00bcd4]/10 px-3 py-1 rounded-full border border-[#00bcd4]/20">
                        <User size={14} className="text-[#00bcd4]" />
                        <span className="text-sm font-semibold text-[#00bcd4]">{msg.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Calendar size={14} />
                        <span>{msg.createdAt?.toDate().toLocaleString('hu-HU')}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs uppercase text-gray-600 font-bold tracking-widest">Elérhetőség</p>
                      <p className="text-gray-300 text-sm">{msg.email}</p>
                    </div>

                    <div className="space-y-1">
                      <p className="text-xs uppercase text-gray-600 font-bold tracking-widest">Tárgy</p>
                      <p className="text-white font-medium">{msg.subject || "Nincs megadva tárgy"}</p>
                    </div>

                    <div className="bg-black/50 p-4 rounded-xl border border-gray-900">
                      <p className="text-gray-400 text-sm leading-relaxed whitespace-pre-wrap">
                        {msg.message}
                      </p>
                    </div>
                  </div>

                  <div className="flex md:items-start">
                    <button 
                      onClick={() => handleDelete(msg.id)}
                      className="w-full md:w-auto flex items-center justify-center gap-2 bg-red-950/30 hover:bg-red-600 text-red-500 hover:text-white p-4 md:p-3 rounded-xl transition-all border border-red-900/30 group"
                    >
                      <Trash2 size={20} className="group-hover:scale-110 transition-transform" />
                      <span className="md:hidden font-bold uppercase tracking-widest text-sm">Törlés</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}