import { motion } from "framer-motion";
import { Calendar } from 'lucide-react';
import { useState } from 'react';
import { useEffect, useRef } from 'react';

// pages/JatiLandingPage.jsx
import Header from "../components/Header";
import Footer from "../components/Footer";
import Palestrantes from "../components/Palestrantes";
import Parceiros from "../components/Parceiros";
import Programacao from "../components/Programacao";
import LocaleData from "../components/LocaleData";

const JatiLandingPage = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  // Home - menu de inscrições
  const [menuAberto, setMenuAberto] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => { // Fecha o menu quando clicar fora

    function lidarComCliqueFora(event) {

      if (menuAberto && menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuAberto(false);
      }
    }

    document.addEventListener("mousedown", lidarComCliqueFora);

    return () => {
      document.removeEventListener("mousedown", lidarComCliqueFora);
    };
  }, [menuAberto]);

  return (
    <div className="min-h-screen bg-linear-to-b from-[#060916] to-[#090d1f] font-['Gros Ventre'] text-[#4ECCEA] relative">
      <Header />

      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,#334155_1px,transparent_1px)] [bg-size:24px_24px] pointer-events-none opacity-20 z-0"></div>

      <main className="relative z-10">

        <section id="home" className="min-h-screen pt-28 pb-20 flex items-center bg-linear-b from-black to-[#090d1f]">
          <div className="container mx-auto px-6 flex flex-col md:flex-row items-center ">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="md:w-1/2"
            >
              <div className="z-20 drop-shadow-[0_0_100px_rgba(255,255,255,0.50)] ">
                <img src="NomeJATI.svg" alt="NomeJati" className="w-32 z-20" />
                <p className="text-5xl font-bold text-[#32DB78] max-w-lg font-sans">
                  Inovação Tecnológica e Segurança da Informação na Sociedade Digital
                </p>
                <p className="mb-8 font-bold text-[#325FC3] text-xl">25-29 Maio</p>

                <div className="flex gap-4 -translate-y-8">
                  {/* Container dos dois botões principais */}
                  <div className="flex gap-4 mt-8">

                    {/* Agrupamento do Botão 1 (Inscreva-se + Pop-up) 
                    <div className="relative" ref={menuRef}>

                      {/* O botão principal que controla o pop-up 
                      <button
                        onClick={() => setMenuAberto(!menuAberto)}
                        className="cursor-pointer bg-[#32DB78] text-[#1B254B] font-bold px-9 py-4 rounded-lg hover:shadow-lg hover:shadow-[#32DB78]/30 transition-all"
                      >
                        Inscreva-se

                      </button>*/}

                      {/*{/* O Pop-up (Só aparece se 'menuAberto' for true)
                      {menuAberto && (
                        <div className="absolute top-full left-1/2 -translate-x-1/4 mt-4 flex flex-row gap-4  bg-slate-900 p-5 rounded-2xl border
                          after:content-[''] after:absolute after:bottom-full after:left-1/2 after:-translate-x-28
                          after:border-b-16 after:border-b-slate-700
                          after:border-l-12 after:border-l-transparent 
                          after:border-r-12 after:border-r-transparent">

                          <a href="https://wa.me/5587996453212" className="bg-[#2ecc71] hover:bg-[#27ae60] text-slate-900 font-semibold text-sm py-2 px-8 rounded-lg text-center transition-colors">
                            Inscrição WhatsApp
                          </a>

                          <a href="https://even3.com.br/jati-2026-717664" className="bg-[#2ecc71] hover:bg-[#27ae60] text-slate-900 font-semibold text-sm py-2 px-8 rounded-lg text-center transition-colors">
                            Inscrição Even
                          </a>

                        </div>
                      )}
                    </div> */}

                    {/* Botão 2: Saiba Mais */}
                    <a href="#sobre" className="cursor-pointer border-2 border-[#325FC3] text-[#325FC3] font-bold px-8 py-3 rounded-lg hover:bg-[#325FC3] hover:text-white transition-all flex items-center justify-center">
                      Saiba Mais
                    </a>

                  </div>

                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="md:w-1/2 mt-16 md:mt-0 relative flex justify-center"
            >
              <div className="w-80 h-80 md:w-105 md:h-105 bg-linear-to-tr from-[#325FC3] to-[#4ECCEA] rounded-[40px] rotate-12 absolute opacity-20 animate-pulse" />
              <div className="w-80 h-80 md:w-105 md:h-105 shadow-cyan-300 bg-white shadow-2xl rounded-[40px] z-10 flex items-center justify-center overflow-hidden relative">
                <img src="/Vídeo_de_Anime_Minimalista_Branco.gif" alt="JATI Logo Animado" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </section>

        <section id="sobre" className="bg-[#1B254B]/50 flex flex-col md:flex-row w-full gap-4 border-t min-h-[50vh] py-25 bg-linear-b from-gray-700 to-[#0e1533]  border-[#2C41A3]/30 pr-20 pl-20">

          <div className="text-center items-center flex flex-col flex-1 px-12">

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Sobre o Evento</h2>
            <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)] "></div>
            <div className="col-span-3 max-w-3xl">
              <p className="text-gray-400 font-sans text-[17px] text-justify "> A Jornada de Atualização em Tecnologia da Informação (JATI), consolidada pelo curso de Bacharelado em Sistemas de Informação da Unidade Acadêmica de Serra Talhada (UAST-UFRPE), configura-se como uma plataforma estratégica dedicada ao conhecimento técnico e à promoção da inovação regional. Ao estabelecer um elo direto entre a fundamentação teórica acadêmica e as demandas disruptivas do mercado global, o evento oferece aos estudantes, egressos e à sociedade em geral uma oportunidade de imersão em ecossistemas de alta tecnologia, mediada por pesquisadores de renome e especialistas com trajetórias profissionais consolidadas. A estrutura programática da JATI, composta por palestras, minicursos intensivos e oficinas práticas de alta aplicabilidade, é meticulosamente desenhada para transcender a sala de aula convencional, funcionando como um laboratório de experiências que fomenta a integralização entre o corpo docente e o setor produtivo, ao mesmo tempo em que estimula o desenvolvimento de competências essenciais (hard e soft skills). </p>
            </div>

          </div>
          <div className=" relative translate-y-3 rounded-3xl overflow-hidden border-2 border-[#1B254B]/30 ">

            <img src="jati_23_2.jpg" alt="imgsobre" className="w-150 h-120" />
            <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/20 to-transparent h-130 w-130"></div>

          </div>

        </section>
        
        <Palestrantes />

        <Programacao />

        <Parceiros />

        <LocaleData />

      </main>

      <Footer />
   
    </div>
  );
};

export default JatiLandingPage;