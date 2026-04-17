import Link from "next/link";
export default function Home() {
  return (
     <div className="bg-black grid grid-cols-1 items-center justify-center font-sans w-full place-content-center place-self-center py-20 px-4">
          {/* <h1 className="text-white-500 text-2xl underline font-bold mb-0 text-center mt-5">Rólam</h1> */}
          <h2 className="text-3xl md:text-4xl font-bold text-[#005f6b] uppercase tracking-wider text-center mt-5 mb-0">
              Rólam
            </h2>
            <div className="w-24 h-1 bg-[#00d1ff] mx-auto rounded-full"></div>
        <main className="flex flex-col flex-2 w-full max-w-3xl items-center justify-between py-32 px-16 justify-items-center justify-self-center place-content-center">
          <img src="/ember.jpg" alt="ember" className="float-left mx-auto rounded-2xl mb-5" />
          {/* <Image src={'/ember.jpg'} alt="asd" width={1074} height={0} className="h-auto float-left" /> */}
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum pariatur odit similique quasi, natus tenetur dolorum ducimus voluptate, assumenda reiciendis dicta aut, voluptatum in velit rem sint at! Dolore, omnis.
          Reiciendis magnam neque ea, cum illum quod repellat exercitationem incidunt recusandae voluptatum officia inventore itaque quas ut nisi suscipit quibusdam odit laboriosam amet nostrum mollitia facere, voluptates dolor possimus? Fuga.
          Neque rem nesciunt expedita doloremque non ipsam ullam sint id iure atque quae maxime aliquam voluptas quam delectus, nulla rerum ipsa repellat commodi autem facere? Quisquam deserunt incidunt amet doloremque?</p>
          <Link href={'/oneletrajz.pdf'} className="border rounded-2xl p-5 hover:bg-white hover:text-black transition-all mt-5 hover:rounded-3xl">Letölthető önéletrajz</Link>
          
        </main>
      </div>
  );
}
