import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { motion } from "framer-motion";
import { createPortal } from 'react-dom';

import { palestras, oficinas, minicursos, mostra, programacaoData } from '../data/constants';

export default function Programacao() {

    // 1. ESTADOS
    const [diaAberto, setDiaAberto] = useState(null);
    const [atividadeAberta, setAtividadeAberta] = useState(null);
    
    const fecharModalCompleto = () => {
        setDiaAberto(null);
        setAtividadeAberta(null); 
    };

    // 2. EFEITOS
    useEffect(() => { 
        if (diaAberto) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [diaAberto]);

    const infoModalSelecionado = programacaoData.find(item => item.id === diaAberto);

    
    return (
        <>
            <section id="programacao" className="min-h-[60vh] py-25 bg-[#1B254B]/50 flex items-center justify-center border-t border-[#1B254B]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#325FC3] rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#4ECCEA] rounded-full blur-[100px]"></div>
                </div>

                <div className="relative container mx-auto px-6 max-w-7xl">
                    <div className="flex flex-col items-center mb-16 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white">Programação</h2>
                        <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>
                        <p className="text-gray-300 max-w-2xl text-lg font-sans">
                            Uma jornada de bits a grandes insights: explore a trilha do conhecimento que preparamos para você no JATI 2026
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {programacaoData.map((item) => {
                            if (item.isGif) {
                                return (
                                    <motion.div key={item.id} whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#10B981]/30 bg-[#1B254B]/40 backdrop-blur-md overflow-hidden group hover:border-[#10B981]/80 shadow-lg hover:shadow-[#10B981]/20 transition-all">
                                        <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 opacity-90" style={{ zIndex: 0 }} />
                                        <div className="flex items-center justify-center h-full relative z-10">
                                            <img src={item.src} alt="Mascote" className="w-50" />
                                        </div>
                                    </motion.div>
                                );
                            }

                            return (
                                <motion.div
                                    key={item.id}
                                    whileHover="hover"
                                    initial="initial"
                                    variants={{ initial: { y: 0 }, hover: { y: -10 } }}
                                    transition={{ duration: 0.3 }}
                                    onClick={() => setDiaAberto(item.id)}
                                    className={`relative p-8 rounded-2xl border ${item.tema.border} bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group ${item.tema.borderHover} shadow-lg ${item.tema.shadowHover} transition-all flex flex-col`}
                                >
                                    <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className={`absolute inset-0 ${item.tema.bgHover} opacity-90`} style={{ zIndex: 0 }} />

                                    <div className="relative z-10 grow">
                                        <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center ${item.tema.iconBg} ${item.tema.iconHoverColor} transition-colors border ${item.tema.border} group-hover:border-white/50`}>
                                            <Calendar className={`w-7 h-7 ${item.tema.iconColor} group-hover:text-white transition-colors`} />
                                        </div>
                                        <h3 className="text-2xl font-bold mb-3 text-white">{item.dia}</h3>
                                        <p className="text-gray-400 text-sm font-semibold mb-4">{item.turno}</p>

                                        <ul className="space-y-2 mb-6">
                                            {item.atividades.slice(0, 3).map((atividade, idx) => (
                                                <li key={idx} className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500 flex items-start gap-2">
                                                    <span className="mt-1">•</span>
                                                    <span>{atividade.nome}</span>
                                                </li>
                                            ))}
                                            {item.atividades.length > 3 && (
                                                <li className="text-sm font-sans text-gray-500 group-hover:text-white/70 transition-colors duration-500 flex items-start gap-2 italic">
                                                    <span className="mt-1"></span>
                                                    <span>... e mais {item.atividades.length - 3} atividade(s)</span>
                                                </li>
                                            )}
                                        </ul>
                                    </div>

                                    <div className="relative z-10 mt-auto pt-4 border-t border-white/10 group-hover:border-white/30 transition-colors">
                                        <span className="text-sm font-bold text-[#4ECCEA] group-hover:text-white transition-colors flex items-center gap-2">
                                            Ver detalhes <span className="text-lg">+</span>
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* MODAL PRINCIPAL (Agora dentro do Fragmento <> ) */}
            {diaAberto && infoModalSelecionado && createPortal(
                <div
                    className="fixed inset-0 bg-black/60 flex items-center justify-center z-999 p-4 backdrop-blur-sm"
                    onClick={fecharModalCompleto}
                >
                    <div
                        className="bg-[#1B254B] border border-[#325FC3]/50 text-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative p-8 text-left transition-all"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={fecharModalCompleto}
                            className="absolute top-4 right-6 text-gray-400 hover:text-white text-3xl font-light transition-colors z-50"
                        >
                            &times;
                        </button>

                        {!atividadeAberta ? (
                            <div className="animate-fade-in">
                                <h2 className="text-3xl font-bold mb-2 pr-8">{infoModalSelecionado.dia}</h2>
                                <p className="text-[#4ECCEA] font-semibold mb-8">{infoModalSelecionado.turno}</p>

                                <div className="mb-6">
                                    <h3 className="text-lg font-bold mb-4 border-b border-white/10 pb-2">Atividades Programadas</h3>
                                    <ul className="space-y-3">
                                        {infoModalSelecionado.atividades.map((atividade, idx) => (
                                            <li
                                                key={idx}
                                                onClick={() => setAtividadeAberta(atividade)}
                                                className="bg-white/5 p-4 rounded-lg border border-white/10 hover:border-[#4ECCEA]/50 hover:bg-white/10 transition-all cursor-pointer group flex items-center justify-between"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <Calendar className="w-5 h-5 text-[#4ECCEA] shrink-0" />
                                                    <span className="text-gray-200 group-hover:text-white font-medium">{atividade.nome}</span>
                                                </div>
                                                <span className="text-gray-500 group-hover:text-[#4ECCEA] transition-colors">➔</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ) : (
                            <div className="animate-fade-in pt-4">
                                <button
                                    onClick={() => setAtividadeAberta(null)}
                                    className="flex items-center gap-2 text-gray-400 hover:text-[#4ECCEA] transition-colors mb-6 font-medium cursor-pointer"
                                >
                                    <span>←</span> Voltar para programação
                                </button>

                                <div className="flex items-start gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-lg bg-[#4ECCEA]/20 flex items-center justify-center shrink-0 border border-[#4ECCEA]/30">
                                        <Calendar className="w-6 h-6 text-[#4ECCEA]" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-white leading-tight mb-2">
                                            {atividadeAberta.nome}
                                        </h2>
                                        {atividadeAberta.ministrante && (
                                            <p className="text-[#4ECCEA] text-sm font-medium">
                                                Ministrante(s): {atividadeAberta.ministrante.join(', ')}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                                    <h3 className="text-lg font-bold mb-3 border-b border-white/10 pb-2">Sobre a atividade</h3>
                                    <div className="space-y-4">
                                        {atividadeAberta.descricao ? (
                                            Array.isArray(atividadeAberta.descricao) ? (
                                                <div className="space-y-4">
                                                    {atividadeAberta.descricao.map((itemDaLista, index) => (
                                                        <p key={index} className="text-gray-300 leading-relaxed text-justify indent-8">
                                                            {itemDaLista}
                                                        </p>
                                                    ))}
                                                </div>
                                            ) : (
                                                atividadeAberta.descricao.split('\n').map((paragrafo, index) => (
                                                    <p key={index} className="text-gray-300 leading-relaxed text-justify indent-8">
                                                        {paragrafo}
                                                    </p>
                                                ))
                                            )
                                        ) : (
                                            <p className="text-gray-500 italic">
                                                A descrição desta atividade será disponibilizada em breve.
                                            </p>
                                        )}
                                    </div>
                                    
                                    {/* Mostra o Horário se houver */}
                                    {atividadeAberta.horario && (
                                        <div className="mt-5 pt-4 flex gap-2 border-t border-white/10">
                                            <h5 className="text-lm font-bold text-white">Horário:</h5>
                                            <p className="text-gray-300">{atividadeAberta.horario}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>,

                document.body
            )}
        </>
    );
}