import Link from "next/link";
import WordRotator from "./WordRotator";

export default function Header() {
    return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans w-full home bg-cover rounded-xl">
        <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16">
          <p className="text-white-500 text-4xl font-bold">Innovatív kémiai <WordRotator /></p>
          <p>Precizitás. Hatékonyság. Fenntarthatóság.</p>
          <Link href={'/kapcsolat'} className="text-blue-400 border rounded-2xl p-5 transition-all hover:scale-115 hover:rounded-3xl mt-5 shadow-2xl font-bold hover:font-extrabold hover:underline-offset-8 hover:underline hover:backdrop-blur-3xl active:scale-90 backdrop-blur-sm">LÉPJ KAPCSOLATBA VELEM</Link>
        </main>
      </div>
  );
}