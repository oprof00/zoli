import { Share2, Globe, MessageSquare, Info, Mail, Link } from 'lucide-react';
import LinkNext from 'next/link';
import { FacebookIcon } from "@/components/ui/facebook";
import { InstagramIcon } from '@/components/ui/instagram';
import { LinkedinIcon } from '@/components/ui/linkedin';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-gray-800 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">
              Dr. Molnár Zoltán
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Innovatív megoldások a jövő technológiáival. Szakértelem és megbízhatóság minden projektben.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">Navigáció</h3>
            <ul className="space-y-4">
              {/* {['/', 'szakteruletek', 'tapasztalat', 'kapcsolat'].map((item) => (
                <li key={item}>
                  <LinkNext href={`/${item.toLowerCase()}`} className="text-gray-400 hover:text-[#00bcd4] transition-colors text-sm">
                    {item}
                    </LinkNext>
                </li>
              ))} */}
              <li><LinkNext href={'/'} className="text-gray-400 hover:text-[#00bcd4] transition-colors text-sm">Főoldal</LinkNext></li>
              <li><LinkNext href={'/szakteruletek'} className="text-gray-400 hover:text-[#00bcd4] transition-colors text-sm">Szakterületek</LinkNext></li>
              <li><LinkNext href={'/tapasztalat'} className="text-gray-400 hover:text-[#00bcd4] transition-colors text-sm">Tapasztalat</LinkNext></li>
              <li><LinkNext href={'/kapcsolat'} className="text-gray-400 hover:text-[#00bcd4] transition-colors text-sm">Kapcsolat</LinkNext></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">Szolgáltatások</h3>
            <ul className="space-y-4">
              {['Elemzés', 'Optimalizálás', 'Fejlesztés', 'Tanácsadás'].map((service) => (
                <li key={service}>
                  <span className="text-gray-400 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">Kövess minket</h3>
            <div className="flex space-x-4">
              {/* <a href="#" className="bg-gray-900 p-3 rounded-full text-gray-400 hover:bg-[#00bcd4] hover:text-white transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="bg-gray-900 p-3 rounded-full text-gray-400 hover:bg-[#00bcd4] hover:text-white transition-all">
                <Share2 size={18} />
              </a>
              <a href="#" className="bg-gray-900 p-3 rounded-full text-gray-400 hover:bg-[#00bcd4] hover:text-white transition-all">
                <MessageSquare size={18} />
              </a>
              <a href="#" className="bg-gray-900 p-3 rounded-full text-gray-400 hover:bg-[#00bcd4] hover:text-white transition-all">
                <Info size={18} />
              </a> */}
              <a href="#" className="bg-gray-900 p-3 rounded-full text-gray-400 hover:bg-[#00bcd4] hover:text-white transition-all">
                <FacebookIcon />
              </a>
              <a href="#" className="bg-gray-900 p-3 rounded-full text-gray-400 hover:bg-[#00bcd4] hover:text-white transition-all">
                <InstagramIcon />
              </a>
              <a href="#" className="bg-gray-900 p-3 rounded-full text-gray-400 hover:bg-[#00bcd4] hover:text-white transition-all">
                <LinkedinIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {currentYear} Minden jog fenntartva.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Adatvédelem</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">ÁSZF</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;