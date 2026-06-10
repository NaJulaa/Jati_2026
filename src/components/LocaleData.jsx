export default function LocaleData() {
    return (
        <section id="localedata" className="relative min-h-[50vh] py-25 bg-[#1B254B]/50 flex items-center justify-center border-t border-[#1B254B] overflow-hidden">

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-[#4ECCEA]/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">

                <div className="text-center flex flex-col items-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-wide">Local e Data</h2>
                    <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>
                    <p className="text-gray-400 font-sans text-lg">Sua próxima grande conexão já tem hora e lugar marcados. Nos vemos no JATI 2026</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">

                    <div className="group bg-linear-to-b from-[#0c122c] to-[#0d132e] border border-[#1B254B]/50 hover:border-[#4ECCEA]/70 transition-all duration-500 rounded-2xl p-10 flex flex-col items-center text-center backdrop-blur-sm">
                        <div className="w-16 h-16 rounded-full bg-[#1B254B]/40 flex items-center justify-center mb-6 group-hover:scale-130 transition-transform duration-300">
                            <svg className="w-8 h-8 text-[#4ECCEA]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Quando</h3>
                        <p className="text-gray-300 font-sans text-lg mb-1">25 a 29 de Maio, 2026</p>
                        <p className="text-gray-500 font-sans text-sm">Credenciamento a partir das 14:00h</p>
                    </div>


                    <div className="group bg-linear-to-b from-[#0c122c] to-[#0d132e] border border-[#1B254B]/50 hover:border-[#4ECCEA]/70 transition-all duration-500 rounded-2xl p-10 flex flex-col items-center text-center backdrop-blur-sm">
                        <div className="w-16 h-16 rounded-full bg-[#1B254B]/40 flex items-center justify-center mb-6 group-hover:scale-130 transition-transform duration-300">
                            <svg className="w-8 h-8 text-[#4ECCEA]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path>
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Onde</h3>
                        <p className="text-gray-300 font-sans text-lg mb-1">Unidade Acadêmica de Serra Talhada</p>
                        <p className="text-gray-300 font-sans text-lg mb-1">UAST - UFRPE</p>
                        <p className="text-gray-500 font-sans text-sm">Serra Talhada, PE</p>
                    </div>

                </div>
            </div>
        </section>
    );
}