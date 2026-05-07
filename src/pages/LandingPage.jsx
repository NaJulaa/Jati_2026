// pages/JatiLandingPage.jsx
import Header from "../components/Header";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Calendar } from 'lucide-react';
import { useState } from 'react';
import { useEffect, useRef } from 'react';

const JatiLandingPage = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const organizadores = [
    { id: 1, nome: "Diretório Acadêmico José Ribamar", cargo: "Organizador Principal", imagem: "LogoDA.png" },
    //{ id: 2, nome: "Coordenação BSI", cargo: "Desenvolvedor", imagem: "" },
  ];

  const [menuAberto, setMenuAberto] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    // Esta função verifica onde o clique aconteceu
    function lidarComCliqueFora(event) {
      // Se o menu estiver aberto E o clique NÃO foi dentro da referência (menuRef)...
      if (menuAberto && menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuAberto(false); // ...então feche o menu!
      }
    }

    // Adiciona o espião de cliques na página toda
    document.addEventListener("mousedown", lidarComCliqueFora);

    // Limpeza de segurança quando o componente for desmontado
    return () => {
      document.removeEventListener("mousedown", lidarComCliqueFora);
    };
  }, [menuAberto]); // O efeito é atualizado sempre que o menu abre ou fecha

  return (
    <div className="min-h-screen bg-linear-to-b from-[#060916] to-[#090d1f] font-['Gros Ventre'] text-[#4ECCEA] relative">
      <Header />

      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,#334155_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-20 z-0"></div>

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
                    
                    {/* Agrupamento do Botão 1 (Inscreva-se + Pop-up) */}
                    <div className="relative" ref={menuRef}>
                      
                      {/* O botão principal que controla o pop-up */}
                      <button 
                        onClick={() => setMenuAberto(!menuAberto)}
                        className="cursor-pointer bg-[#32DB78] text-[#1B254B] font-bold px-9 py-4 rounded-lg hover:shadow-lg hover:shadow-[#32DB78]/30 transition-all"
                      >
                        Inscreva-se
                        
                      </button>

                      {/* O Pop-up (Só aparece se 'menuAberto' for true) */}
                      {menuAberto && (
                        <div className="absolute top-full left-1/2 -translate-x-1/4 mt-4 flex flex-row gap-4  bg-slate-900 p-5 rounded-2xl border-1
                          after:content-[''] after:absolute after:bottom-full after:left-1/2 after:-translate-x-28
                          after:border-b-[16px] after:border-b-slate-700
                          after:border-l-[12px] after:border-l-transparent 
                          after:border-r-[12px] after:border-r-transparent">
                          
                          <a href="https://wa.me/5587996453212" className="bg-[#2ecc71] hover:bg-[#27ae60] text-slate-900 font-semibold text-sm py-2 px-8 rounded-lg text-center transition-colors">
                            Inscrição Whatsapp
                          </a>
                          
                          <a href="https://even3.com.br/jati-2026-717664" className="bg-[#2ecc71] hover:bg-[#27ae60] text-slate-900 font-semibold text-sm py-2 px-8 rounded-lg text-center transition-colors">
                            Inscrição Even
                          </a>

                        </div>
                      )}
                    </div>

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
              <div className="w-80 h-80 md:w-[420px] md:h-[420px] bg-gradient-to-tr from-[#325FC3] to-[#4ECCEA] rounded-[40px] rotate-12 absolute opacity-20 animate-pulse" />
              <div className="w-80 h-80 md:w-[420px] md:h-[420px] shadow-cyan-300 bg-white shadow-2xl rounded-[40px] z-10 flex items-center justify-center overflow-hidden relative">
                <img src="/Vídeo_de_Anime_Minimalista_Branco.gif" alt="JATI Logo Animado" className="w-full h-full object-cover" />
              </div>
            </motion.div>
          </div>
        </section>

        <section id="sobre" className="bg-[#1B254B]/50 flex flex-col md:flex-row w-full gap-9 p-10 border-t min-h-[50vh] py-25 bg-linear-b from-gray-700 to-[#0e1533]  border-[#2C41A3]/30">
          
            <div className="text-center items-center flex flex-col flex-1 px-10">
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Sobre o Evento</h2>
              <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)] "></div>
              <div className="col-span-3 max-w-3xl">
                <p className="text-gray-400 font-sans text-2xl text-justify"> A Jornada de Atualização em Tecnologia da Informação (JATI) 2026 é um evento promovido pelo curso de Bacharelado em Sistemas da Informação da Unidade Acadêmica de Serra Talhada da Universidade Federal Rural de Pernambuco e tem como objetivo oferecer aos alunos do Curso de Sistemas de Informação e a comunidade uma oportunidade para se atualizarem em temas diversos na área de tecnologia e inovação com pesquisadores e profissionais com experiência comprovada na área. O evento será constituído de palestras, minicursos e oficinas e será um espaço para atividades de aprofundamentos de conteúdos e a integralização entre alunos, professores e profissionais da área de informática possibilitando o acesso à tecnologia em evolução.</p>
              </div>

            </div>
            <div className=" relative -translate-y-3 rounded-3xl overflow-hidden border-2 border-[#1B254B]/30 flex-1">
              
              <img src="jati_23_2.jpg" alt="imgsobre" className="w-310 h-150"/>
              <div class="absolute inset-0 bg-gradient-to-r from-black via-black/10 to-transparent h-150"></div> 
              
            </div>
          
        </section>

        <section id="palestrantes" className="min-h-[50vh] py-25 flex items-center justify-center border-t border-[#2C41A3]/30">
          <div className="text-center items-center flex flex-col ">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Palestrantes</h2>
            <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>


            <div className="grid grid-cols-2 space-between gap-5 ">
              <div claassName="translate-y-2">
                <div className="flex items-center justify-center  ">
                  <img src="palestrantes/Robsu.jpeg" alt="palestrante1" className="w-65 rounded-full overflow-hidden border-[#32DB78] border-4" />
                </div>
                <h1 className="mt-4 text-lg">Prof. Dr. Robson Medeiros</h1>
                <p className=" text-[14px] text-gray-400 mt-1 mb-1">Presidente do Instituto IPÊ/UFRPE</p>
                <p className=" text-gray-400">• Para que (e para quem) inovar?</p>
              </div>
              <div >

                <div className="flex items-center justify-center ">
                  <img src="palestrantes/Tayane.png" alt="palestrante2" className="w-60 rounded-full overflow-hidden border-[#32DB78] border-4" />
                  <img src="palestrantes/debora.png" alt="palestrante2" className="w-48 rounded-full overflow-hidden border-[#32DB78] border-4 translate-y-9 ml-2" />
                </div>
                <h1 className="mt-4 text-lg">Dr. Tayane da Silva e Helena Guerra</h1>
                <p className=" pl-16 w-100 text-[13px] text-gray-400  mt-1 mb-1">Comissão de Direito Digital, Tecnologia, Inovação e Startups da OAB Serra Talhada</p>
                <p className=" text-gray-400">• Segurança de dados: Aspectos Jurídicos</p>
                
              </div>
            </div>
          </div>

        </section>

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
              {/* Card 1 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#10B981]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#10B981]/80 shadow-lg hover:shadow-[#10B981]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#10B981] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#10B981]/20 group-hover:bg-white/20 transition-colors border border-[#10B981]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-[#10B981] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 1 - 25/05</h3>
                  <p>Turno - Noite</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Segurança de dados: Aspectos Jurídicos.</p>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500"> • Para que (e para quem) inovar?</p>
                </div>
              </motion.div>

              {/* Card 2 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#325FC3]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#325FC3]/80 shadow-lg hover:shadow-[#325FC3]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#2C41A3] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#2C41A3]/30 group-hover:bg-white/20 transition-colors border border-[#2C41A3]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-[#5C7CFA] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 2 - 26/05</h3>
                  <p>Turno - Tarde</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500"> • Oficina de Pitch para Novas Startups</p>
                  <p className="mb-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500"> • Desenvolvimento de Soft Skills para Profissionais de TI </p>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500"> • Protótipos Inteligentes: Inteligência Artificial no Arduino Uno </p>
                </div>
              </motion.div>

              {/* Card 3 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#4ECCEA]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#4ECCEA]/80 shadow-lg hover:shadow-[#4ECCEA]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#005C68] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#005C68]/70 group-hover:bg-white/20 transition-colors border border-[#4ECCEA]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-[#4ECCEA] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 2 - 26/05</h3>
                   <p>Turno - Noite</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500"> • APIs de Alta Performance: Construindo Microsserviços com Padrões de Mercado</p>
                  <p className="mb-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500"> • Desenvolvimento de uma aplicação de Business Intelligence usando o MS Power BI </p>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500"> • ... </p>
                </div>
              </motion.div>

              {/* Card 4 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-violet-900/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-violet-900/80 shadow-lg hover:shadow-violet-800/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-purple-700 opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-violet-400/20 group-hover:bg-white/20 transition-colors border border-violet-400/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-violet-400 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 3 - 27/05</h3>
                  <p>Turno - Tarde</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Academia Maker: Lógica de Programação e Prototipagem com Arduino</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Introdução ao SQL: Inserir, Consultar, Atualizar e Deletar Dados</p>
                  <p className=" text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Padrões de Arquitetura de Software</p>
                </div>
              </motion.div>

              {/* Card 5 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#325FC3]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#325FC3]/80 shadow-lg hover:shadow-[#325FC3]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#2C41A3] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#2C41A3]/30 group-hover:bg-white/20 transition-colors border border-[#2C41A3]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-purple-900 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 3 - 27/05</h3>
                  <p>Turno - Noite</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Análise de Dados com Excel e Power BI (Nível Empresarial)</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Construindo sua primeira API com Django e DRF</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Criação de Sistemas Web com Django</p>
                  <p className=" text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• ...</p>
                </div>
              </motion.div>

              {/* Card 6 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-violet-900/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-violet-900/80 shadow-lg hover:shadow-violet-800/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-purple-700 opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-violet-400/20 group-hover:bg-white/20 transition-colors border border-violet-400/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-violet-400 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 4 - 28/05</h3>
                  <p>Turno - Tarde</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Academia Maker: Lógica de Programação e Prototipagem com Arduino</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Introdução ao SQL: Inserir, Consultar, Atualizar e Deletar Dados</p>
                  <p className=" text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Padrões de Arquitetura de Software</p>
                </div>
              </motion.div>

              {/* Card 7 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#325FC3]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#325FC3]/80 shadow-lg hover:shadow-[#325FC3]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#2C41A3] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#2C41A3]/30 group-hover:bg-white/20 transition-colors border border-[#2C41A3]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-purple-900 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 4 - 28/05</h3>
                  <p>Turno - Noite</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Análise de Dados com Excel e Power BI (Nível Empresarial)</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Construindo sua primeira API com Django e DRF</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Criação de Sistemas Web com Django</p>
                  <p className=" text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• ...</p>
                </div>
              </motion.div>
              
              {/* Card 8 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#fda5d5]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#fda5d5]/80 shadow-lg hover:shadow-[##fda5d5]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#fda5d593] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#10B981]/20 group-hover:bg-white/20 transition-colors border border-[#10B981]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-pink-300 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 5 - 29/05</h3>
                  <p> Turno - Manhã e Tarde</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">• Feira Maker: Materializando a Inovação</p>
                </div>
              </motion.div>

              {/* Card 9 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#10B981]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#10B981]/80 shadow-lg hover:shadow-[#10B981]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0  opacity-90" style={{ zIndex: 0 }} />
                <div className="flex items-center">
                  <div className="ml-16">
                    <img src="jatinho_acenando.gif" alt="jatinho" className="w-50 "/>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="parceiros" className="min-h-[70vh] py-25 flex items-center justify-center border-t border-[#2C41A3]/30">

          <div className="container mx-auto px-4 text-center">
            <div className="items-center flex flex-col mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">Parceiros e Patrocinadores</h2>
              <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>
            </div>

            <div className="relative mx-auto max-w-7xl">
              <div className="relative bg-white rounded-t-xl border-[8px] border-gray-300 shadow-2xl aspect-video overflow-hidden flex items-center justify-center">

                <div className="flex items-center justify-center grid grid-cols-1 md:grid-cols-4 gap-6 ">
                  
                  <div className=" w-50 ">
                    <img src="Parceiros/leia.png" alt="leia" />
                  </div>
                  <a href="https://www.instagram.com/meuteabot/" target="_blank" rel="noopener noreferrer">
                    <div className=" w-50 ml-5">
                      <img src="Parceiros/teabot.png" alt="teabot" />
                    </div>
                  </a>
                  <div className=" w-62 ">
                    <img src="Parceiros/oab.png" alt="oab" />
                  </div>
                  <a href="https://t2solucoes.com" target="_blank" rel="noopener noreferrer">
                    <div className=" w-50 ">
                      <img src="Parceiros/t2.png" alt="t2" />
                    </div>
                  </a>
                  <a href="https://www.instagram.com/ipeufrpe" target="_blank" rel="noopener noreferrer">
                    <div className=" w-50  ">
                      <img src="Parceiros/ipe.png" alt="ipe" />
                    </div>
                  </a>
                  <a href="https://www.instagram.com/cafeouroverdeoficial" target="_blank" rel="noopener noreferrer">
                    <div className=" w-45 ml-6">
                      <img src="Parceiros/ouroverde.png" alt="ouro_verde" />
                    </div>
                  </a>
                  <a href="https://www.instagram.com/a.renovart" target="_blank" rel="noopener noreferrer">
                    <div className=" w-45 ml-6">
                      <img src="Parceiros/renovart.png" alt="renovart" />
                    </div>
                  </a>
                  <a href="https://www.instagram.com/francysmaya_" target="_blank" rel="noopener noreferrer">
                    <div className=" w-45 ml-3">
                      <img src="Parceiros/radio_branco.png" alt="radio" />
                    </div>
                  </a>
                  <a href="https://www.instagram.com/da_si_uast" target="_blank" rel="noopener noreferrer">
                    <div className=" w-50 ml-3">
                      <img src="da-si.png" alt="tambau" />
                    </div>
                  </a>
                  <a href="https://www.instagram.com/da_si_uast" target="_blank" rel="noopener noreferrer">
                    <div className=" w-50 ml-3">
                      <img src="da-si.png" alt="tambau" />
                    </div>
                  </a>

                  
                </div>
                
              </div>

              <div className="relative mx-auto bg-gray-600 w-24 h-4 md:w-32 md:h-6"></div>
              <div className="relative mx-auto bg-gray-300 w-48 h-2 md:w-64 md:h-3 rounded-t-lg"></div>
            </div>
          </div>

        </section>

        <section id="localedata" className="relative min-h-[50vh] py-25 bg-[#1B254B]/50 flex items-center justify-center border-t border-[#1B254B] overflow-hidden">

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#4ECCEA]/5 rounded-full blur-[100px] pointer-events-none"></div>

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

      </main>
      
      <Footer />
    </div>
  );
};

export default JatiLandingPage;