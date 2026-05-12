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

  // Home - menu de inscrições
  const [menuAberto, setMenuAberto] = useState(false);
  const menuRef = useRef(null);

  // Palestrantes - Modal palestra
  const [descricaoAberto, setDescricaoAberto] = useState(null);

  // Programação - Modal programação
  const [diaAberto, setDiaAberto] = useState(null);
  const [atividadeAberta, setAtividadeAberta] = useState(null);
  const fecharModalCompleto = () => {
    setDiaAberto(null);
    setAtividadeAberta(null); // Limpa a atividade para voltar à estaca zero
  };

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

  // Palestras 
  const palestras = {
    ipe: {
      nome: "Para que (e para quem) inovar?",
      ministrante: ["Prof. Dr. Robson Medeiros"],
      cargo: "Presidente do Instituto IPÊ/UFRPE",
      descricao: "A descrição desta atividade será disponibilizada em breve."
    },
    oab: {
      nome: "Segurança de dados: Aspectos Jurídicos",
      ministrante: ['Tayane Vanessa  Silva', 'Helena Débora  Guerra'],
      cargo: "Comissão de Direito Digital, Tecnologia, Inovação e Startups da OAB Serra Talhada",
      descricao: ["Com o avanço da tecnologia e a crescente digitalização das atividades econômicas e sociais, a coleta e o tratamento de dados pessoais tornaram-se práticas comuns em diversas organizações. Entretanto, incidentes de segurança e vazamentos de dados têm ocorrido com frequência, gerando impactos jurídicos, econômicos e sociais relevantes.", "Nesse contexto, a Lei Geral de Proteção de Dados Pessoais estabelece obrigações para empresas e profissionais que realizam tratamento de dados, incluindo desenvolvedores de sistemas, gestores de tecnologia e organizações que operam plataformas digitais. Assim, compreender os limites da responsabilidade jurídica nesses casos é fundamental para prevenir riscos e garantir a proteção dos direitos dos titulares de dados."]
    }

  };

  const oficinas = {
    softSkills: {
      nome: "Desenvolvimento de Soft Skills para Profissionais de TI",
      ministrante: ["Thiago Andrade"],
      descricao: "Esta oficina tem como objetivo desenvolver habilidades comportamentais fundamentais para profissionais da área de tecnologia, como comunicação eficaz, trabalho em equipe, resolução de conflitos e postura profissional. Por meio de dinâmicas práticas e simulações de situações reais do mercado, os participantes serão estimulados a refletir sobre sua atuação e aprimorar competências essenciais para se destacar na carreira."
    },
    powerBI: {
      nome: "Desenvolvimento de uma aplicação de Business Intelligence usando o MS Power BI",
      ministrante: ['Lucas Matheus Almeida Pereira', 'Marco Antonio de Sousa Santos', 'Pedro Henrique Anjo de Araújo'],
      descricao: "Dados são ativos valiosos, mas seu valor real só emerge quando são bem representados. Mais do que apenas armazenar informações, o desafio é transformá-las em interfaces que comuniquem a realidade de forma clara e estratégica. Nesta oficina, focaremos na representação visual de dados utilizando o Microsoft Power BI conectado a uma base PostgreSQL. Uniremos teoria e prática para consumir dados reais, realizando o tratamento e a construção de dashboards intuitivos. Aprenda a estruturar informações de forma ágil e interativa, priorizando a clareza visual e a eficiência na entrega de insights para a resolução de problemas."
    },
    api: {
      nome: "APIs de Alta Performance: Construindo Microsserviços com Padrões de Mercado",
      ministrante: ['Eder Miqueias Cordeiro Rodrigues', 'João Pedro Tavares Ferreira'],
      descricao: "Esta oficina oferece uma imersão prática na construção de uma API robusta com Python e PostgreSQL, focada em transpor a barreira entre o código acadêmico e os padrões de excelência da indústria. Através da implementação de Dependency Injection, Repository Pattern e validação de dados, os participantes aprenderão a estruturar projetos escaláveis, testáveis e documentados. O ciclo de aprendizado se completa com uma introdução estratégica à orquestração de containers com Docker, garantindo que o aluno compreenda o fluxo completo desde o desenvolvimento da API até o empacotamento para ambientes em produção."
    },
    tecnologiasAssistivas: {
      nome: "Degustação de Tecnologias Assistivas",
      ministrante: ['Mariana Izabel Santos Souza', 'Itallo Miguel da Silva Santos', 'Luan Victor Carvalho Luz e Silva', 'Lucas Alves de Carvalho'],
      descricao: "A oficina une teoria e prática para demonstrar como os recursos tecnológicos promovem a inclusão e a autonomia de pessoas com deficiência. Inicialmente, apresentaremos a contextualização teórica sobre o conceito e a importância da Tecnologia Assistiva. Logo após, os participantes serão divididos em um circuito prático de quatro estações para experimentação. Durante essa etapa, o público vivenciará o uso de recursos computacionais acessíveis, tecnologias de comunicação, robótica interativa e gamificação com foco no aprendizado inclusivo. O objetivo é desmistificar o uso desses recursos e provar na prática que a tecnologia é uma ponte essencial para a dignidade, a educação e a adaptação curricular."
    },
    modelagem3D: {
      nome: "Introdução a Modelagem e Impressão 3D",
      ministrante: ['Thiago Bezerra Batista', 'Nicolas Borges', 'Marcelo Silva'],
      descricao: "A oficina apresenta os fundamentos da modelagem 3D e da prototipação rápida, abordando conceitos, aplicações no mercado e tendências. Inclui a demonstração de um projeto de órtese com impacto social. Na prática, os participantes aprendem no Autodesk Fusion 360, entendem o processo de impressão 3D e desenvolvem um modelo simples."
    },
    Pitch: {
      nome: "Oficina de Pitch para Novas Startups",
      ministrante: ['Luiz Cláudio Ribeiro Machado'],
      descricao: "Apresentar e simular técnicas para elaborar pitchs de alto impacto para ideias de startups"
    },
    Pentaho: {
      nome: "Extração, Transformação e Carga com Pentaho Data Integration",
      ministrante: ['Francisco de Assis Nunes Filho', 'Gabriel Mesquita Gomeso'],
      descricao: "Introdução prática a processos de ETL utilizando Pentaho Data Integration, abordando extração, transformação e carga de dados."
    },
    prototipos: {
      nome: "Protótipos Inteligentes: Inteligência Artificial no Arduíno Uno",
      ministrante: ['Lab Maker'],
      descricao: "Nesta oficina, os participantes descobrem como modelos de Machine Learning podem ser compactados para rodar em hardware limitado. O foco é a coleta de dados de sensores, o treinamento de uma rede neural simples e a execução da inferência diretamente no microcontrolador, permitindo que o Arduino (tome decisões) sem depender de um computador."
    },
    iot: {
      nome: "IoT Blindado: Segurança Prática para Dispositivos Embarcados",
      ministrante: ['Lab Maker'],
      descricao: "Com a popularização da cultura maker e das casas inteligentes, milhões de dispositivos são conectados à rede sem a devida proteção. Esta oficina explora as vulnerabilidades comuns em microcontroladores com Wi-Fi (como a linha ESP8266 e ESP32). Os participantes aprenderão, na prática, como um ataque de interceptação de dados funciona e como implementar criptografia básica e autenticação para proteger projetos de automação contra invasões."
    },

  };

  const minicursos = {
    n8n: {
      nome: "Automação com N8N",
      ministrante: ['Rodrigo dos Santos Beserra', 'Weslley leite de Sá'],
      descricao: "Introdução à automação de workflows com n8n, incluindo integração com APIs, automação de processos e práticas no ambiente corporativo."
    },
    excelPowerBI: {
      nome: "Análise de Dados com Excel e Power BI (Nível Empresarial)",
      ministrante: ['Thiago Andrade', 'Rondyson Silva'],
      descricao: "Este minicurso aborda a análise de dados com foco em aplicações empresariais, utilizando ferramentas amplamente adotadas no mercado: Excel e Power BI. Os participantes irão aprender a organizar, tratar e analisar dados, além de construir dashboards interativos que auxiliam na tomada de decisão. A abordagem é prática, com uso de exemplos reais de negócios, proporcionando uma visão clara de como os dados podem gerar valor estratégico."
    },
    startups: {
      nome: "Startups: Transformando Ideias em Negócios",
      ministrante: ['Thiago Andrade'],
      descricao: "Este minicurso apresenta, de forma prática e acessível, os principais conceitos do ecossistema de startups, abordando desde a identificação de problemas reais até a validação de soluções no mercado. Os participantes irão aprender a estruturar ideias utilizando ferramentas como Lean Canvas, compreender o conceito de MVP (Produto Mínimo Viável) e aplicar estratégias de validação rápida. Além disso, serão introduzidos aos fundamentos de vendas e estruturação comercial, entendendo como transformar uma solução validada em um modelo de negócio escalável. Ao final, terão desenvolvido uma proposta inicial de negócio com potencial de aplicação real."
    },
    sql: {
      nome: "Introdução ao SQL: Inserir, Consultar, Atualizar e Deletar Dados",
      ministrante: ['César Augusto Rodrigues Tavares', 'Luiz Antônio da Silva Carvalho'],
      descricao: "Este minicurso tem como objetivo introduzir os participantes aos conceitos fundamentais de SQL, com foco nas operações básicas de manipulação de dados, conhecidas como CRUD (Create, Read, Update e Delete). Durante o workshop, os participantes aprenderão, de forma prática e didática, como inserir, consultar, atualizar e remover dados em um banco de dados relacional. A abordagem será voltada para iniciantes, utilizando exemplos reais e exercícios guiados para facilitar a compreensão e aplicação dos conceitos. Ao final da oficina, os participantes estarão aptos a executar comandos essenciais em SQL, compreendendo a lógica por trás das operações e adquirindo uma base sólida para evoluir em bancos de dados e desenvolvimento."
    },
    analiseDados: {
      nome: "Introdução À Análise De Dados",
      ministrante: ['Leonardo dos Santos Silva', 'Pedro Henrique Paz Sobral'],
      descricao: "Objetiva que o aluno reconheça e compreenda de forma integrada e significativa o conteúdo de análise de dados, a partir de uma linguagem de alto nível (python) com a aplicação em contextos reais, a partir da conceituação, observação e análise."
    },
    arquitetura: {
      nome: "Padrões de arquitetura de software",
      ministrante: ['Klayvert Gabriel Alves Rodrigues de Carvalho'],
      descricao: "Ensinar aos discentes interessados sobre padrões de arquitetura de software mais comuns e explicar os cases onde eles podem ser aplicados, tanto para mobile quanto para backend. A proposta é ensinar MVVM, MVC, Clean Arch, feature based, Multi-layer, etc."
    },
    versionamento: {
      nome: "Versionamento descomplicado: Git e Github",
      ministrante: ['Klayvert Gabriel Alves Rodrigues de Carvalho'],
      descricao: "Simplificar o conhecimento de git e github para os discentes interessados visando a criação e manutenção de um portfólio de códigos."
    },
    django: {
      nome: "Criação de Sistemas Web com Django",
      ministrante: ['Renan Nicolau Gomes'],
      descricao: "O minicurso se propõe a ensinar como criar um sistema web para frequência básica com Django, mas que sirva como base para a criação de sistemas maiores."
    },
    apiDjango: {
      nome: "Construindo sua primeira API com Django e DRF",
      ministrante: ['Jonas Renan de Moraes Lima', 'João Vitor Alcântara da Silva'],
      descricao: "Introdução ao desenvolvimento de APIs REST utilizando Python, Django e Django REST Framework (DRF). Durante a oficina, os participantes irão aprender desde a criação do ambiente de desenvolvimento até a construção de uma API funcional, abordando conceitos fundamentais como requisições HTTP, estrutura de projetos Django, criação de modelos, serializers e endpoints. Ao final, será desenvolvida uma API simples de forma prática, consolidando os conhecimentos adquiridos."
    },
    fullstack: {
      nome: "Desenvolvimento Fullstack com Python, Flask e Kivy",
      ministrante: ['Célio Vieira de Lima Júnior', 'Misael Vinícius de Souza Silva'],
      descricao: "Por meio deste minicurso, buscamos nortear os alunos sobre as metodologias de desenvolvimento utilizadas no mercado. Queremos ensinar o básico de tecnologias práticas e acessíveis para construir pequenos apps e, com isso, almejamos que busquem mais profundidade e consigam evoluir como programadores em suas carreiras."
    },
    academiaMaker: {
      nome: "Academia Maker: Lógica de Programação e Prototipagem com Arduino",
      ministrante: ['Lab Maker'],
      descricao: "Este minicurso oferece uma base sólida para quem deseja criar soluções tecnológicas do zero. O conteúdo abrange desde a lógica de programação em C++ e o controle de componentes eletrônicos básicos (LEDs, botões e sensores) até o desenvolvimento de projetos de automação. É o ponto de partida ideal para integrar eletrônica e software em soluções práticas e educacionais."
    },
    dimensoesCriativas: {
      nome: "Dimensões Criativas: Introdução a modelagem mecânica para Impressão 3D",
      ministrante: ['Lab Maker'],
      descricao: "O curso inicia com a simplicidade e rapidez do Tinkercad para prototipagem geométrica e avança para as ferramentas avançadas de malhas do Blender. Ao final, os alunos estarão aptos a exportar e preparar seus modelos para a impressão 3D, compreendendo as limitações e possibilidades de cada software."
    },
    tcc: {
      nome: "Entendendo o TCC: Escrita Científica, Estrutura Completa e Ferramentas Digitais Essenciais",
      ministrante: ['Ávila Daniel de Carvalho Barbosa'],
      descricao: "Este minicurso foi desenvolvido para desmistificar as etapas de produção do Trabalho de Conclusão de Curso (TCC), transformando um processo frequentemente desgastante em uma jornada estruturada e produtiva. Com uma carga horária de 8 horas, guiando o estudante desde a delimitação estratégica do tema e buscas avançadas em bases de dados até a defesa final perante a banca examinadora. A importância desta proposta reside na entrega de um método claro de escrita científica que otimiza o tempo do aluno, garante o rigor técnico das normas ABNT e introduz o uso ético de ferramentas de Inteligência Artificial como aliadas na produtividade acadêmica. Ao focar na estruturação sólida dos resultados e na segurança da apresentação, o curso transforma a complexidade da pesquisa em um processo organizado, assegurando que o graduando desenvolva um trabalho de alta qualidade com autonomia e confiança."
    },
  }

  const mostra = {
    feira: {
      nome: "Feira Maker: Materializando a Inovação",
      ministrante: ['Lab Maker'],
      descricao: "A Feira Maker reúne projetos de ponta desenvolvidos em laboratórios de fabricação digital, grupos e centros de pesquisa, destacando o uso de ferramentas como Arduino, modelagem 3D e eletrônica aplicada para a solução de problemas reais. A feira proporciona uma imersão nas novas tecnologias que moldam o futuro, é um ambiente de troca de conhecimento onde a inovação tecnológica ganha forma, cor e funcionalidade, incentivando a próxima geração de desenvolvedores e criadores."
    },
  }

  // lista de cards - programação
  const programacaoData = [
    {
      id: 'dia1',
      dia: 'DIA 1 - 25/05',
      turno: 'Turno - Noite',
      atividades: [palestras.ipe, palestras.oab],
      tema: {

        border: 'border-[#32DB78]/30', borderHover: 'hover:border-[#32DB78]/80', shadowHover: 'hover:shadow-[#32DB78]/20',
        bgHover: 'bg-[#32DB78]/20', iconBg: 'bg-[#32DB78]/20', iconColor: 'text-[#32DB78]', iconHoverColor: 'group-hover:bg-[#32DB78]/40'
      }
    },
    {
      id: 'dia2_tarde',
      dia: 'DIA 2 - 26/05',
      turno: 'Turno - Tarde',
      atividades: [oficinas.softSkills, oficinas.Pitch, oficinas.prototipos],
      tema: {

        border: 'border-[#325FC3]/30', borderHover: 'hover:border-[#325FC3]/80', shadowHover: 'hover:shadow-[#325FC3]/20',
        bgHover: 'bg-[#2C41A3]/30', iconBg: 'bg-[#325FC3]/20', iconColor: 'text-[#4EA1FA]', iconHoverColor: 'group-hover:bg-[#325FC3]/40'
      }
    },
    {
      id: 'dia2_noite',
      dia: 'DIA 2 - 26/05',
      turno: 'Turno - Noite',
      atividades: [oficinas.api, oficinas.tecnologiasAssistivas, oficinas.powerBI, oficinas.Pentaho, oficinas.modelagem3D, oficinas.iot, minicursos.startups],
      tema: {

        border: 'border-[#4ECCEA]/30', borderHover: 'hover:border-[#4ECCEA]/80', shadowHover: 'hover:shadow-[#4ECCEA]/20',
        bgHover: 'bg-[#005C68]/30', iconBg: 'bg-[#4ECCEA]/20', iconColor: 'text-[#4ECCEA]', iconHoverColor: 'group-hover:bg-[#4ECCEA]/40'
      }
    },
    {
      id: 'dia3_tarde',
      dia: 'DIA 3 - 27/05',
      turno: 'Turno - Tarde',
      atividades: [minicursos.academiaMaker, minicursos.sql, minicursos.arquitetura],
      tema: {

        border: 'border-[#00D158]/30', borderHover: 'hover:border-[#00D158]/80', shadowHover: 'hover:shadow-[#00D158]/20',
        bgHover: 'bg-[#00A324]/30', iconBg: 'bg-[#00D158]/20', iconColor: 'text-[#00D158]', iconHoverColor: 'group-hover:bg-[#00D158]/40'
      }
    },
    {
      id: 'dia3_noite',
      dia: 'DIA 3 - 27/05',
      turno: 'Turno - Noite',
      atividades: [minicursos.analiseDados, minicursos.n8n, minicursos.apiDjango, minicursos.django, minicursos.fullstack, minicursos.dimensoesCriativas, minicursos.tcc, minicursos.analiseDados, minicursos.versionamento],
      tema: {

        border: 'border-[#3883E9]/30', borderHover: 'hover:border-[#3883E9]/80', shadowHover: 'hover:shadow-[#3883E9]/20',
        bgHover: 'bg-[#325FC3]/30', iconBg: 'bg-[#3883E9]/20', iconColor: 'text-[#6AB2FB]', iconHoverColor: 'group-hover:bg-[#3883E9]/40'
      }
    },
    {
      id: 'dia4_tarde',
      dia: 'DIA 4 - 28/05',
      turno: 'Turno - Tarde',
      atividades: [minicursos.academiaMaker, minicursos.sql, minicursos.arquitetura],
      tema: {

        border: 'border-[#0DA6C8]/30', borderHover: 'hover:border-[#0DA6C8]/80', shadowHover: 'hover:shadow-[#0DA6C8]/20',
        bgHover: 'bg-[#007E95]/30', iconBg: 'bg-[#0DA6C8]/20', iconColor: 'text-[#81DAF2]', iconHoverColor: 'group-hover:bg-[#0DA6C8]/40'
      }
    },
    {
      id: 'dia4_noite',
      dia: 'DIA 4 - 28/05',
      turno: 'Turno - Noite',
      atividades: [minicursos.analiseDados, minicursos.n8n, minicursos.apiDjango, minicursos.django, minicursos.fullstack, minicursos.dimensoesCriativas, minicursos.tcc, minicursos.analiseDados, minicursos.versionamento],
      tema: {

        border: 'border-[#82E5A1]/30', borderHover: 'hover:border-[#82E5A1]/80', shadowHover: 'hover:shadow-[#82E5A1]/20',
        bgHover: 'bg-[#008632]/30', iconBg: 'bg-[#82E5A1]/20', iconColor: 'text-[#82E5A1]', iconHoverColor: 'group-hover:bg-[#82E5A1]/40'
      }
    },
    {
      id: 'dia5_tarde',
      dia: 'DIA 5 - 29/05',
      turno: 'Turno - Tarde e Noite',
      atividades: [mostra.feira],
      tema: {

        border: 'border-[#4EA1FA]/30', borderHover: 'hover:border-[#4EA1FA]/80', shadowHover: 'hover:shadow-[#4EA1FA]/20',
        bgHover: 'bg-[#2C41A3]/30', iconBg: 'bg-[#4EA1FA]/20', iconColor: 'text-[#BDDDFD]', iconHoverColor: 'group-hover:bg-[#4EA1FA]/40'
      }
    },

    // O seu card especial do Jatinho fica marcado assim:
    { id: 'mascote', isGif: true, src: 'jatinho_acenando.gif' }
  ];

  // Identifica qual item foi clicado para abrir no Modal
  const infoModalSelecionado = programacaoData.find(item => item.id === diaAberto);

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
            <div class="absolute inset-0 bg-linear-to-r from-black/80 via-black/20 to-transparent h-130 w-130"></div>

          </div>

        </section>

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
                  </button></p>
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
                  </button></p>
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

                // Se for um card normal de programação, desenha usando as cores do objeto
                return (
                  <motion.div
                    key={item.id}
                    whileHover="hover"
                    initial="initial"
                    variants={{ initial: { y: 0 }, hover: { y: -10 } }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setDiaAberto(item.id)} // ABRE O MODAL
                    className={`relative p-8 rounded-2xl border ${item.tema.border} bg-[#1B254B]/40 backdrop-blur-md cursor-pointer overflow-hidden group ${item.tema.borderHover} shadow-lg ${item.tema.shadowHover} transition-all flex flex-col`}
                  >
                    <motion.div variants={{ initial: { y: "-100%" }, hover: { y: 0 } }} transition={{ delay: 0.06, duration: 0.5, ease: "circOut" }} className={`absolute inset-0 ${item.tema.bgHover} opacity-90`} style={{ zIndex: 0 }} />

                    <div className="relative z-10 grow">
                      <div className={`w-14 h-14 rounded-xl mb-6 flex items-center justify-center ${item.tema.iconBg} ${item.tema.iconHoverColor} transition-colors border ${item.tema.border} group-hover:border-white/50`}>
                        <Calendar className={`w-7 h-7 ${item.tema.iconColor} group-hover:text-white transition-colors`} />
                      </div>
                      <h3 className="text-2xl font-bold mb-3 text-white">{item.dia}</h3>
                      <p className="text-gray-400 text-sm font-semibold mb-4">{item.turno}</p>

                      {/* Lista os bullet points automaticamente */}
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

        <section id="parceiros" className="min-h-[70vh] py-25 flex items-center justify-center border-t border-[#2C41A3]/30">

          <div className="container mx-auto px-4 text-center">
            <div className="items-center flex flex-col mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">Parceiros e Patrocinadores</h2>
              <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>
            </div>

            <div className="relative mx-auto max-w-5xl">
              <div className="relative bg-white rounded-t-xl border-7 border-gray-300 shadow-2xl aspect-video overflow-hidden flex items-center justify-center ">

                <div className=" items-center justify-center grid grid-cols-1 md:grid-cols-4 gap-6 -translate-y-5">

                  <div className=" w-40 ">
                    <img src="Parceiros/leia.png" alt="leia" />
                  </div>
                  <a href="https://www.instagram.com/meuteabot/" target="_blank" rel="noopener noreferrer">
                    <div className=" w-40 ml-5">
                      <img src="Parceiros/teabot.png" alt="teabot" />
                    </div>
                  </a>
                  <div className=" w-50 ">
                    <img src="Parceiros/oab.png" alt="oab" />
                  </div>
                  <a href="https://t2solucoes.com" target="_blank" rel="noopener noreferrer">
                    <div className=" w-40 ">
                      <img src="Parceiros/t2.png" alt="t2" />
                    </div>
                  </a>
                  <a href="https://www.instagram.com/ipeufrpe" target="_blank" rel="noopener noreferrer">
                    <div className=" w-40  ">
                      <img src="Parceiros/ipe.png" alt="ipe" />
                    </div>
                  </a>
                  <a href="https://www.instagram.com/cafeouroverdeoficial" target="_blank" rel="noopener noreferrer">
                    <div className=" w-35 ml-6">
                      <img src="Parceiros/ouroverde.png" alt="ouro_verde" />
                    </div>
                  </a>
                  <a href="https://www.instagram.com/a.renovart" target="_blank" rel="noopener noreferrer">
                    <div className=" w-35 ml-6">
                      <img src="Parceiros/renovart.png" alt="renovart" />
                    </div>
                  </a>
                  <a href="https://www.instagram.com/francysmaya_" target="_blank" rel="noopener noreferrer">
                    <div className=" w-35 ml-3">
                      <img src="Parceiros/radio_branco.png" alt="radio" />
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

      </main>

      <Footer />

      {/* MODAL das palestras */}
      {descricaoAberto && (
        <div
          // Fundo escuro
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
          onClick={() => setDescricaoAberto(null)}
        >
          <div
            // Caixa do Modal
            className="bg-[#1b254bef] border border-[#325FC3]/60 text-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl relative p-8 text-left"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Botão de Fechar (X) */}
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

                  {/* Card Robson */}
                  <div className="p-4 flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4">
                      <img src="palestrantes/Robsu.jpeg" alt="Prof. Dr. Robson Medeiros" className="w-20 object-cover rounded-full border-[#32DB78] border-3" />
                      <span className="font-bold text-gray-300 text-lg">{palestras.ipe.ministrante}</span>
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

                  {/* Card Tayane */}
                  <div className="pl-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img src="palestrantes/Tayane.png" alt="Dr. Tayane" className="w-20 object-cover rounded-full border-[#32DB78] border-3" />
                      <span className="font-bold text-gray-300 text-lg">{palestras.oab.ministrante[0]}</span>
                    </div>
                  </div>

                  {/* Card Helena */}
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
        </div>
      )}

      {/* MODAL PRINCIPAL */}
      {diaAberto && infoModalSelecionado && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-999 p-4 backdrop-blur-sm"
          onClick={fecharModalCompleto} // Usa a nova função para fechar tudo
        >
          <div
            className="bg-[#1B254B] border border-[#325FC3]/50 text-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative p-8 text-left transition-all"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Botão X (Fechar Tudo) - Fica visível nas duas telas */}
            <button
              onClick={fecharModalCompleto}
              className="absolute top-4 right-6 text-gray-400 hover:text-white text-3xl font-light transition-colors z-50"
            >
              &times;
            </button>

            {/* RENDERIZAÇÃO CONDICIONAL DAS TELAS */}
            {!atividadeAberta ? (

              /* ==========================================
                TELA 1: LISTA DE ATIVIDADES DO DIA
                ========================================== */
              <div className="animate-fade-in">
                <h2 className="text-3xl font-bold mb-2 pr-8">{infoModalSelecionado.dia}</h2>
                <p className="text-[#4ECCEA] font-semibold mb-8">{infoModalSelecionado.turno}</p>

                <div className="mb-6">
                  <h3 className="text-lg font-bold mb-4 border-b border-white/10 pb-2">Atividades Programadas</h3>
                  <ul className="space-y-3">
                    {infoModalSelecionado.atividades.map((atividade, idx) => (
                      <li
                        key={idx}
                        onClick={() => setAtividadeAberta(atividade)} // <--- O CLIQUE MÁGICO AQUI!
                        className="bg-white/5 p-4 rounded-lg border border-white/10 hover:border-[#4ECCEA]/50 hover:bg-white/10 transition-all cursor-pointer group flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <Calendar className="w-5 h-5 text-[#4ECCEA] shrink-0" />
                          <span className="text-gray-200 group-hover:text-white font-medium">{atividade.nome}</span>
                        </div>
                        {/* Setinha indicando que dá para clicar */}
                        <span className="text-gray-500 group-hover:text-[#4ECCEA] transition-colors">➔</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            ) : (

              /* ==========================================
                TELA 2: DETALHES DA ATIVIDADE SELECIONADA
                ========================================== */
              <div className="animate-fade-in pt-4">

                {/* Botão Voltar para a lista */}
                <button
                  onClick={() => setAtividadeAberta(null)} // Transforma a atividade em null, voltando pra Tela 1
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

                    {/* Mostra o ministrante formatado bonitinho */}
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

                      /* O React pergunta: A descrição é uma Lista (Array) usando [ ]? */
                      Array.isArray(atividadeAberta.descricao) ? (


                        <div className="space-y-4">
                          {atividadeAberta.descricao.map((itemDaLista, index) => (
                            <p key={index} className="text-gray-300 leading-relaxed text-justify indent-8">
                              {itemDaLista}
                            </p>
                          ))}
                        </div>

                      ) : (

                        /* Se NÃO for lista (for um texto com aspas ""), ele usa o .split() */
                        atividadeAberta.descricao.split('\n').map((paragrafo, index) => (
                          <p key={index} className="text-gray-300 leading-relaxed text-justify indent-8">
                            {paragrafo}
                          </p>
                        ))

                      )

                    ) : (

                      /* Se não tiver descrição nenhuma */
                      <p className="text-gray-500 italic">
                        A descrição desta atividade será disponibilizada em breve.
                      </p>

                    )}
                  </div>
                </div>

              </div>

            )}
          </div>
        </div>
      )}

    </div>
  );
};

export default JatiLandingPage;