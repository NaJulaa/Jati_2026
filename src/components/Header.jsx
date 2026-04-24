// components/Header.jsx
export default function Header() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 bg-gradient-to-b from-[#008cff] to-[#1B254B]/25 backdrop-blur-md shadow-sm border-b border-[#2C41A3]/30">
            <div className="flex items-center gap-2">
                <img src="/Logo.svg" alt="logoJati" className="h-12 md:h-16" />
                <span className="text-2xl font-bold tracking-tighter text-[#4ECCEA] font-['Gros Ventre']">
                    <img src="NomeJATI.svg" alt="logoHeader" className="w-20 drop-shadow-[0_0_20px_rgba(255,255,255,0.25)]" />
                </span>
            </div>

            <div className="hidden md:flex gap-8 text-[#ffffff] font-bold">
                <a href="#home" className="hover:text-black transition-colors">Início</a>
                <a href="#sobre" className="hover:text-black transition-colors">Sobre</a>
                <a href="#palestrantes" className="hover:text-black transition-colors">Palestrante</a>
                <a href="#programacao" className="hover:text-black transition-colors">Programação</a>
                <a href="#parceiros" className="hover:text-black transition-colors">Parceiros</a>
                <a href="#localedata" className="hover:text-black transition-colors">Local & Data</a>
                <a href="#organizacao" className="hover:text-black transition-colors">Organização</a>


            </div>
        </nav>
    );
}