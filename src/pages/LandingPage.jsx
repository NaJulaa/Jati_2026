// pages/JatiLandingPage.jsx
import Header from "../components/Header";
import { motion } from "framer-motion";
import { Calendar } from 'lucide-react';

const JatiLandingPage = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const organizadores = [
    { id: 1, nome: "Diretório Acadêmico José Ribamar", cargo: "Organizador Principal", imagem: "LogoDA.png" },
    { id: 2, nome: "Coordenação BSI", cargo: "Desenvolvedor", imagem: "" },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-[#060916] to-[#090d1f] font-['Gros Ventre'] text-[#4ECCEA] relative">
      <Header />


      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,#334155_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-20 z-0"></div>

      <main className="relative z-10">

        <section id="home" className="min-h-screen pt-32 pb-20 flex items-center bg-linear-b from-black to-[#090d1f]">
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

                <div className="flex gap-4">
                  <button className="cursor-pointer bg-[#32DB78] text-[#1B254B] font-bold px-9 py-5 rounded-lg hover:shadow-lg hover:shadow-[#32DB78]/30 transition-all">
                    Inscrição Whatsapp
                    <a href="https://wa.me/5587996453212"></a>
                  </button>
                  <button className="cursor-pointer bg-[#32DB78] text-[#1B254B] font-bold px-9 py-5 rounded-lg hover:shadow-lg hover:shadow-[#32DB78]/30 transition-all">
                    Inscrição Even
                  </button>
                  <a href="#pilares" className="cursor-pointer border-2 border-[#325FC3] text-[#325FC3] font-bold px-8 py-4 rounded-lg hover:bg-[#325FC3] hover:text-white transition-all flex items-center justify-center">
                    Saiba Mais
                  </a>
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
                <img src="/Vídeo_de_Anime_Minimalista_Branco.gif" alt="JATI Logo Animado" className="w-full h-full object-cover" />{/**/}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="sobre" className="min-h-[50vh] py-32 bg-linear-b from-gray-700 to-[#0e1533] flex items-center justify-center border-t border-[#2C41A3]/30">
          <div className="text-center items-center flex flex-col ">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Sobre o Evento</h2>
            <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)] "></div>

            <div className="grid grid-cols-5 max-5xl gap-10">
              <div className="col-span-3 max-w-3xl">
                <p className="text-gray-400 font-sans text-2xl text-justify"> A Jornada de Atualização em Tecnologia da Informação (JATI) 2026 é um evento promovido pelo curso de Bacharelado em Sistemas da Informação da Unidade Acadêmica de Serra Talhada da Universidade Federal Rural de Pernambuco e tem como objetivo oferecer aos alunos do Curso de Sistemas de Informação e a comunidade uma oportunidade para se atualizarem em temas diversos na área de tecnologia e inovação com pesquisadores e profissionais com experiência comprovada na área. O evento será constituído de palestras, minicursos e oficinas e será um espaço para atividades de aprofundamentos de conteúdos e a integralização entre alunos, professores e profissionais da área de informática possibilitando o acesso à tecnologia em evolução.</p>
              </div>
              <div className="col-span-2">
                <img src="imgsobre.jpeg" alt="imgsobre" className="w-130 rounded-2xl" />
              </div>
            </div>
          </div>

        </section>

        <section id="palestrantes" className="min-h-[50vh] py-32 bg-[#1B254B]/50 flex items-center justify-center border-t border-[#2C41A3]/30">
          <div className="text-center items-center flex flex-col ">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Palestrantes</h2>
            <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>


            <div className="grid grid-cols-2 space-between gap-20">
              <div>
                <div className="border-3 border-[#32DB78] rounded-full">
                  <img src="Robsu.jpeg" alt="palestrante1" className="w-60 rounded-full overflow-hidden " />
                </div>
                <h1 className="text-lg">Palestrante 1</h1>
                <p className=" text-gray-400"> de onde ele é blablabla</p>
              </div>
              <div>
                <div className="border-3 border-[#32DB78] rounded-full">
                  <img src="Tayane.png" alt="palestrante2" className="w-60 rounded-full overflow-hidden " />
                </div>
                <h1 className="text-lg">Palestrante 2</h1>
                <p className=" text-gray-400"> de onde ele é blablabla</p>
              </div>
            </div>
          </div>

        </section>

        <section id="programacao" className="min-h-[60vh] py-32 flex items-center justify-center border-t border-[#1B254B]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#325FC3] rounded-full blur-[120px]"></div>
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#4ECCEA] rounded-full blur-[100px]"></div>
          </div>

          <div className="relative container mx-auto px-6 max-w-7xl">
            <div className="flex flex-col items-center mb-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white">Programação</h2>
              <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>
              <p className="text-gray-300 max-w-2xl text-lg font-sans">
                O que teremos esse JATI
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
                  <p> Noite - Palestras</p>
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
                  <p>Tarde - Oficinas</p>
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
                   <p>Noite - Oficinas</p>
                  <p className="mb-2 mt-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500"> • APIs de Alta Performance: Construindo Microsserviços com Padrões de Mercado</p>
                  <p className="mb-2 text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500"> • Desenvolvimento de Soft Skills para Profissionais de TI </p>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500"> • Protótipos Inteligentes: Inteligência Artificial no Arduino Uno </p>
                </div>
              </motion.div>

              {/* Card 4 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-violet-900/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-violet-900/80 shadow-lg hover:shadow-violet-800/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-purple-700 opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-violet-400/20 group-hover:bg-white/20 transition-colors border border-violet-400/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-violet-400 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 4</h3>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">Frontend moderno com React e a agilidade do Tailwind CSS.</p>
                </div>
              </motion.div>

              {/* Card 5 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#325FC3]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#325FC3]/80 shadow-lg hover:shadow-[#325FC3]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#2C41A3] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#2C41A3]/30 group-hover:bg-white/20 transition-colors border border-[#2C41A3]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-purple-900 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 5</h3>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">Modelos eficientes e tomada de decisão orientada a dados.</p>
                </div>
              </motion.div>

              {/* Card 6 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#4ECCEA]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#4ECCEA]/80 shadow-lg hover:shadow-[#4ECCEA]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#f6339a] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#005C68]/70 group-hover:bg-white/20 transition-colors border border-[#f6339a]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-pink-500 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 6</h3>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">Arquitetura robusta para suportar o crescimento do seu negócio.</p>
                </div>
              </motion.div>
              {/* Card 7 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#fda5d5]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#fda5d5]/80 shadow-lg hover:shadow-[##fda5d5]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#fda5d5] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#10B981]/20 group-hover:bg-white/20 transition-colors border border-[#10B981]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-pink-300 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 7</h3>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">Frontend moderno com React e a agilidade do Tailwind CSS.</p>
                </div>
              </motion.div>

              {/* Card 8 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#325FC3]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#325FC3]/80 shadow-lg hover:shadow-[#325FC3]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#2C41A3] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#2C41A3]/30 group-hover:bg-white/20 transition-colors border border-[#2C41A3]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-blue-400 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 8</h3>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">Modelos eficientes e tomada de decisão orientada a dados.</p>
                </div>
              </motion.div>

              {/* Card 9 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#4ECCEA]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#4ECCEA]/80 shadow-lg hover:shadow-[#4ECCEA]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#005C68] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#005C68]/70 group-hover:bg-white/20 transition-colors border border-[#4ECCEA]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-[#4ECCEA] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 9</h3>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">Arquitetura robusta para suportar o crescimento do seu negócio.</p>
                </div>
              </motion.div>

              {/* Card 10 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#10B981]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#10B981]/80 shadow-lg hover:shadow-[#10B981]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#10B981] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#10B981]/20 group-hover:bg-white/20 transition-colors border border-[#10B981]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-[#10B981] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 10</h3>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">Frontend moderno com React e a agilidade do Tailwind CSS.</p>
                </div>
              </motion.div>

              {/* Card 11 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#325FC3]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#325FC3]/80 shadow-lg hover:shadow-[#325FC3]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#2C41A3] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#2C41A3]/30 group-hover:bg-white/20 transition-colors border border-[#2C41A3]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-[#5C7CFA] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 11</h3>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">Modelos eficientes e tomada de decisão orientada a dados.</p>
                </div>
              </motion.div>

              {/* Card 12 */}
              <motion.div whileHover="hover" initial="initial" variants={{ initial: { y: 0 }, hover: { y: -10 } }} transition={{ duration: 0.3 }} className="relative p-8 rounded-2xl border border-[#4ECCEA]/30 bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group hover:border-[#4ECCEA]/80 shadow-lg hover:shadow-[#4ECCEA]/20 transition-all">
                <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className="absolute inset-0 bg-[#005C68] opacity-90" style={{ zIndex: 0 }} />
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl mb-6 flex items-center justify-center bg-[#005C68]/70 group-hover:bg-white/20 transition-colors border border-[#4ECCEA]/50 group-hover:border-white/50">
                    <Calendar className="w-7 h-7 text-[#4ECCEA] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">DIA 12</h3>
                  <p className="text-sm font-sans text-gray-300 group-hover:text-white/95 transition-colors duration-500">Arquitetura robusta para suportar o crescimento do seu negócio.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="patrocinadores" className="min-h-[70vh] py-32 bg-[#1B254B]/50 flex items-center justify-center border-t border-[#2C41A3]/30">
          <div className="container mx-auto px-4 text-center">
            <div className="items-center flex flex-col mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">Parceiros & Patrocinadores</h2>
              <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>
            </div>
            <div className="relative mx-auto max-w-4xl">
              <div className="relative bg-white rounded-t-xl border-[8px] border-gray-300 shadow-2xl aspect-video overflow-hidden flex items-center justify-center">



              </div>

              <div className="relative mx-auto bg-gray-600 w-24 h-4 md:w-32 md:h-6"></div>
              <div className="relative mx-auto bg-gray-300 w-48 h-2 md:w-64 md:h-3 rounded-t-lg"></div>
            </div>
          </div>

        </section>

        <section id="localedata" className="relative min-h-[60vh] py-32 flex items-center justify-center border-t border-[#1B254B] overflow-hidden">


          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#4ECCEA]/5 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">

            <div className="text-center flex flex-col items-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-wide">Local & Data</h2>
              <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>
              <p className="text-gray-400 font-sans text-lg">Vem subir de nível conosco.</p>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">

              <div className="group bg-[#1B254B]/10 border border-[#1B254B]/50 hover:border-[#4ECCEA]/40 transition-all duration-500 rounded-2xl p-10 flex flex-col items-center text-center backdrop-blur-sm">
                <div className="w-16 h-16 rounded-full bg-[#1B254B]/40 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-[#4ECCEA]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Quando</h3>
                <p className="text-gray-300 font-sans text-lg mb-1">15 a 17 de Novembro, 2026</p>
                <p className="text-gray-500 font-sans text-sm">Credenciamento às 08:00h</p>
              </div>


              <div className="group bg-[#1B254B]/10 border border-[#1B254B]/50 hover:border-[#4ECCEA]/40 transition-all duration-500 rounded-2xl p-10 flex flex-col items-center text-center backdrop-blur-sm">
                <div className="w-16 h-16 rounded-full bg-[#1B254B]/40 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-[#4ECCEA]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Onde</h3>
                <p className="text-gray-300 font-sans text-lg mb-1">Centro de Convenções</p>
                <p className="text-gray-500 font-sans text-sm">Serra Talhada, PE</p>
              </div>

            </div>
          </div>
        </section>

        <section id="organizacao" className="min-h-[70vh] py-32 bg-[#1B254B]/50 flex items-center justify-center border-t border-[#2C41A3]/30">
          <div className="container mx-auto px-4 flex flex-col items-center">

            <div className="text-center flex flex-col items-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Organização</h2>
              <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-4 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>
              <p className="text-gray-400 font-sans">O software do nosso evento</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 w-full max-w-7xl">
              {organizadores.map(org => (
                <div key={org.id} className="flex flex-col items-center">


                  <div className="relative mb-6 w-full max-w-[220px]">

                    <div className="relative z-10 bg-gray-900 rounded-mg border-4 border-gray-400 shadow-[0_0_20px_rgba(78,204,234,0.15)] overflow-hidden flex items-center justify-center aspect-[4/3] w-full">

                      <div className="w-[95%] h-[85%] overflow-hidden bg-[#0a0f24] border-2 border-[#4ECCEA]/10 flex items-center justify-center">
                        {org.imagem ? (
                          <img src={org.imagem} alt={org.nome} className="w-full h-full object-cover" />
                        ) : (
                          <svg className="w-16 h-16 text-[#1B254B]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                          </svg>
                        )}
                      </div>
                    </div>


                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gray-600 w-12 h-6 z-0"></div>
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-gray-400 w-24 h-2 rounded-t-lg z-0"></div>
                  </div>


                  <h3 className="text-white font-bold text-lg leading-tight mt-2 text-center">{org.nome}</h3>
                  <p className="text-[#4ECCEA] font-sans text-sm font-medium text-center">{org.cargo}</p>

                </div>
              ))}
            </div>

          </div>
        </section>


        {/*<Footer />*/}


      </main>
    </div>
  );
};

export default JatiLandingPage;