import Link from "next/link";
import React from 'react';
import {
  TestTube2,
  Factory,
  BookText,
  ShieldCheck,
  RefreshCw,
  LineChart
} from 'lucide-react';

const services = [
  {
    title: "Laboratóriumi Elemzés",
    description: "KKjhdsjhdsghfhdgf",
    icon: <TestTube2 size={40} strokeWidth={1.5} />,
  },
  {
    title: "Folyamatoptimalizálás",
    description: "Gyártási folyamatok hatékonyságának növelése, veszteségek csökkentése, energia- és anyagmegtakarítás.",
    icon: <Factory size={40} strokeWidth={1.5} />,
  },
  {
    title: "ASD",
    description: "ASDasdadhasdasdsadhasd.",
    icon: <BookText size={40} strokeWidth={1.5} />,
  },
  {
    title: "Asd",
    description: "ASDasdadhasdasdsadhasd.",
    icon: <ShieldCheck size={40} strokeWidth={1.5} />,
  },
  {
    title: "Asdasd",
    description: "ASDasdadhasdasdsadhasd.",
    icon: <RefreshCw size={40} strokeWidth={1.5} />,
  },
  {
    title: "asasd",
    description: "ASDasdadhasdasdsadhasd.",
    icon: <LineChart size={40} strokeWidth={1.5} />,
  },
];

const stats = [
  { value: "10+", label: "Év Tapasztalat" },
  { value: "100+", label: "Sikeres Projekt" },
  { value: "12", label: "Folyamatban lévő projekt" },
  { value: "100%", label: "Megbízhatóság" },
];

export default function Szakteruletek() {
  return (
      <div className="bg-black grid grid-cols-1 items-center justify-center font-sans w-full place-content-center place-self-center py-20 px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-[#005f6b] uppercase tracking-wider mb-4 text-center mt-5">
          Szakterületek
        </h2>
        <p className="text-gray-400 mb-3 text-center mt-0">Amiben segíteni tudok vállalkozásának:</p>
        <div className="w-24 h-1 bg-[#00d1ff] mx-auto rounded-full"></div>

        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-md p-10 rounded-xl shadow-sm border border-white/10 flex flex-col items-center text-center hover:bg-white/10 hover:shadow-md transition-all"
                >
                  <div className="mb-6 text-gray-300">
                    {service.icon}
                  </div>

                  {/* cim */}
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {service.title}
                  </h3>

                  {/* leiras */}
                  <p className="text-gray-300 text-sm leading-relaxed max-w-[280px]">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="stats" className="bg-black py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="group flex flex-col items-center text-center p-6 transition-all duration-300"
                >
                  <h3 className="text-4xl md:text-5xl font-bold text-[#005f6b] mb-2 tracking-tight group-hover:scale-105 transition-transform duration-300">
                    {stat.value}
                  </h3>

                  <p className="text-gray-400 text-sm md:text-base uppercase tracking-widest font-medium">
                    {stat.label}
                  </p>

                  <div className="w-8 h-1 bg-gray-800 mt-4 group-hover:w-16 group-hover:bg-[#005f6b] transition-all duration-500 rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
  );
}
