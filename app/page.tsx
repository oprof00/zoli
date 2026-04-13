import Image from "next/image";
import { setTimeout } from "timers";
import Link from "next/link";
import Form from "next/form";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <h1 className="text-4xl font-bold underline mt-5">Dr. Molnár Zoltán - vegyészmérnök</h1>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16">
        <p className="szinvalto text-white-500 text-2xl">Innovatív kémiai ....</p>
        <p>Precizitás. Hatékonyság. Fenntarthatóság.</p>
        <Link href={'/kapcsolat'} className="text-blue-400 border rounded-2xl p-5 transition-all hover:scale-110 hover:rounded-4xl mt-5 shadow-2xl filter">Lépj kapcsolatba velem</Link>
      </main>
    </div>
  );
}
