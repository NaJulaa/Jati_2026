import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

import { palestras} from '../data/constants';

export default function LocaleData() {

    const [descricaoAberto, setDescricaoAberto] = useState(null);

    // Palestrantes - Modal de descrição
    useEffect(() => { // Impede a rolagem da página quando a descrição estiver aberta
        if (descricaoAberto) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Limpeza de segurança (caso o componente seja desmontado)
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [descricaoAberto]);


    return (
        
        <>
            <section id="palestrantes" className="min-h-[50vh] py-25 flex items-center justify-center border-t border-[#2C41A3]/30">
                <div className="text-center items-center flex flex-col w-full max-w-6xl px-4">

                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Palestrantes</h2>
                    <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-12 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>

                    {/* PALESTRANTE 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 w-full items-center">

                        <div className="flex justify-center md:justify-end pr-0 md:pr-8">
                            <img src="palestrantes/Robsu.jpeg" alt="Prof. Dr. Robson Medeiros" className="w-52 h-52 object-cover rounded-full border-[#32DB78] border-4" />
                        </div>

                        <div className="flex flex-col items-center md:items-start text-center md:text-left">
                            <h3 className="text-xl text-[#4ECCEA] font-semibold">{palestras.ipe.ministrante}</h3>
                            <p className="text-[15px] text-gray-400 mt-1 mb-2">{palestras.ipe.cargo}</p>
                            <p className="text-gray-400">• {palestras.ipe.nome}</p>
                            <p className="text-gray-400 mt-1 text-justify w-125"> {palestras.ipe.descricao}
                                <button onClick={() => setDescricaoAberto('robson')} className="text-[#4ECCEA] hover:text-blue-400 ml-1 font-medium hover:underline transition-all cursor-pointer">
                                    Ver mais
                                </button>
                            </p>
                        </div>
                    </div>

                    {/* PALESTRANTE 2 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full items-center">

                        <div className="flex justify-center md:justify-end pr-0 md:pr-8 gap-4">
                            <img src="palestrantes/Tayane.png" alt="Dr. Tayane" className="w-50 object-cover rounded-full border-[#32DB78] border-4" />
                            <img src="palestrantes/debora.png" alt="Helena Guerra" className="w-50 object-cover rounded-full border-[#32DB78] border-4" />
                        </div>

                        <div className="flex flex-col items-center md:items-start text-center md:text-left">
                            <h3 className="text-xl text-[#4ECCEA] font-semibold">{palestras.oab.ministrante.join(' e ')}</h3>
                            <p className="text-[14px] text-gray-400 mt-1 mb-2 max-w-md">{palestras.oab.cargo}</p>
                            <p className="text-gray-400">• {palestras.oab.nome}</p>
                            <p className="text-gray-400 mt-1 text-justify indent-4 w-125">{palestras.oab.descricao[0]}
                                <button onClick={() => setDescricaoAberto('tayane')} className="text-[#4ECCEA] hover:text-blue-400 ml-1 font-medium hover:underline transition-all cursor-pointer">
                                    Ver mais
                                </button>
                            </p>
                        </div>
                    </div>

                </div>

            </section>

            {/* O MODAL */}
            {descricaoAberto && createPortal(
                
                
                <div
                    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
                    onClick={() => setDescricaoAberto(null)}
                >
                    <div
                        className="bg-[#1b254bef] border border-[#325FC3]/60 text-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl relative p-8 text-left"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setDescricaoAberto(null)}
                            className="absolute top-3 right-7 text-gray-400 hover:text-gray-600 text-3xl font-light"
                        >
                            &times;
                        </button>

                        {/* Palestra IPE */}
                        {descricaoAberto === 'robson' && (
                            <>
                                <h2 className="text-3xl font-semibold mb-8 text-gray-200 pr-8">
                                    Para que (e para quem) inovar?
                                </h2>

                                <div className="mb-4">
                                    <h3 className="font-bold text-[#4ECCEA] mb-1 text-lg">Palestrante</h3>

                                    <div className="p-4 flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-4">
                                            <img src="palestrantes/Robsu.jpeg" alt="Prof. Dr. Robson Medeiros" className="w-20 object-cover rounded-full border-[#32DB78] border-3" />
                                            <span className="font-bold text-gray-300 text-lg">{palestras.ipe.ministrante[0]}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <h3 className="font-bold text-[#4ECCEA] mb-2">Descrição</h3>
                                    <p className="text-gray-300 leading-relaxed text-[15px] indent-4 text-justify max-w-138">
                                        {palestras.ipe.descricao}
                                    </p>
                                </div>

                                <div>
                                    <h3 className="font-bold text-[#4ECCEA] mb-1">Data e horário</h3>
                                    <p className="text-gray-300 indent-4">25/05 - 19:00</p>
                                </div>
                            </>
                        )}

                        {/* Palestra OAB */}
                        {descricaoAberto === 'tayane' && (
                            <>
                                <h2 className="text-3xl font-semibold mb-4 text-gray-200 pr-8">
                                    Segurança de dados: Aspectos Jurídicos
                                </h2>

                                <div className="mb-4">
                                    <h3 className="font-bold text-[#4ECCEA] mb-1 text-lg">Palestrante</h3>

                                    <div className="pl-4 flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <img src="palestrantes/Tayane.png" alt="Dr. Tayane" className="w-20 object-cover rounded-full border-[#32DB78] border-3" />
                                            <span className="font-bold text-gray-300 text-lg">{palestras.oab.ministrante[0]}</span>
                                        </div>
                                    </div>

                                    <div className="pl-4 pt-2 flex items-center justify-between ">
                                        <div className="flex items-center gap-4">
                                            <img src="palestrantes/debora.png" alt="Helena Guerra" className="w-20 object-cover rounded-full border-[#32DB78] border-3" />
                                            <span className="font-bold text-gray-300 text-lg">{palestras.oab.ministrante[1]}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-2 ">
                                    <h3 className="font-bold text-[#4ECCEA] ">Descrição</h3>
                                    <p className="text-gray-300 leading-relaxed text-[14px] indent-8 text-justify max-w-138">{palestras.oab.descricao[0]}</p>
                                    <p className="text-gray-300 leading-relaxed text-[14px] indent-8 text-justify max-w-138">{palestras.oab.descricao[1]}</p>
                                </div>

                                <div>
                                    <h3 className="font-bold text-[#4ECCEA] mb-1">Data e horário</h3>
                                    <p className="text-gray-300 indent-4">Dia 25/05 - 20:10</p>
                                </div>
                            </>
                        )}
                    </div>
                </div>, 

                document.body

            )}
        </>
    );
}