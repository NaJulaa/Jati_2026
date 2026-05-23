import { s } from "framer-motion/client";

export default function Programacao() {

    return (
        <section id="programacao" className="min-h-[70vh] py-25 flex items-center justify-center border-t border-[#2C41A3]/30">
            
        </section>
    );

}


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
    descricao: "Esta oficina tem como objetivo desenvolver habilidades comportamentais fundamentais para profissionais da área de tecnologia, como comunicação eficaz, trabalho em equipe, resolução de conflitos e postura profissional. Por meio de dinâmicas práticas e simulações de situações reais do mercado, os participantes serão estimulados a refletir sobre sua atuação e aprimorar competências essenciais para se destacar na carreira.",
    horario: "14h às 18h"
},
powerBI: {
    nome: "Desenvolvimento de uma aplicação de Business Intelligence usando o MS Power BI",
    ministrante: ['Lucas Matheus Almeida Pereira', 'Marco Antonio de Sousa Santos', 'Pedro Henrique Anjo de Araújo'],
    descricao: "Dados são ativos valiosos, mas seu valor real só emerge quando são bem representados. Mais do que apenas armazenar informações, o desafio é transformá-las em interfaces que comuniquem a realidade de forma clara e estratégica. Nesta oficina, focaremos na representação visual de dados utilizando o Microsoft Power BI conectado a uma base PostgreSQL. Uniremos teoria e prática para consumir dados reais, realizando o tratamento e a construção de dashboards intuitivos. Aprenda a estruturar informações de forma ágil e interativa, priorizando a clareza visual e a eficiência na entrega de insights para a resolução de problemas.",
    horario: "18h às 22h"
},
api: {
    nome: "APIs de Alta Performance: Construindo Microsserviços com Padrões de Mercado",
    ministrante: ['Eder Miqueias Cordeiro Rodrigues', 'João Pedro Tavares Ferreira'],
    descricao: "Esta oficina oferece uma imersão prática na construção de uma API robusta com Python e PostgreSQL, focada em transpor a barreira entre o código acadêmico e os padrões de excelência da indústria. Através da implementação de Dependency Injection, Repository Pattern e validação de dados, os participantes aprenderão a estruturar projetos escaláveis, testáveis e documentados. O ciclo de aprendizado se completa com uma introdução estratégica à orquestração de containers com Docker, garantindo que o aluno compreenda o fluxo completo desde o desenvolvimento da API até o empacotamento para ambientes em produção.",
    horario: "18h às 22h"
},
tecnologiasAssistivas: {
    nome: "Degustação de Tecnologias Assistivas",
    ministrante: ['Mariana Izabel Santos Souza', 'Itallo Miguel da Silva Santos', 'Luan Victor Carvalho Luz e Silva', 'Lucas Alves de Carvalho'],
    descricao: "A oficina une teoria e prática para demonstrar como os recursos tecnológicos promovem a inclusão e a autonomia de pessoas com deficiência. Inicialmente, apresentaremos a contextualização teórica sobre o conceito e a importância da Tecnologia Assistiva. Logo após, os participantes serão divididos em um circuito prático de quatro estações para experimentação. Durante essa etapa, o público vivenciará o uso de recursos computacionais acessíveis, tecnologias de comunicação, robótica interativa e gamificação com foco no aprendizado inclusivo. O objetivo é desmistificar o uso desses recursos e provar na prática que a tecnologia é uma ponte essencial para a dignidade, a educação e a adaptação curricular.",
    horario: "18h às 22h"
},
modelagem3D: {
    nome: "Introdução a Modelagem e Impressão 3D",
    ministrante: ['Thiago Bezerra Batista', 'Nicolas Borges', 'Marcelo Silva'],
    descricao: "A oficina apresenta os fundamentos da modelagem 3D e da prototipação rápida, abordando conceitos, aplicações no mercado e tendências. Inclui a demonstração de um projeto de órtese com impacto social. Na prática, os participantes aprendem no Autodesk Fusion 360, entendem o processo de impressão 3D e desenvolvem um modelo simples.",
    horario: "18h às 22h"
},
Pitch: {
    nome: "Oficina de Pitch para Novas Startups",
    ministrante: ['Luiz Cláudio Ribeiro Machado'],
    descricao: "Apresentar e simular técnicas para elaborar pitchs de alto impacto para ideias de startups",
    horario: "14h às 18h"
},
Pentaho: {
    nome: "Extração, Transformação e Carga com Pentaho Data Integration",
    ministrante: ['Francisco de Assis Nunes Filho', 'Gabriel Mesquita Gomeso'],
    descricao: "Introdução prática a processos de ETL utilizando Pentaho Data Integration, abordando extração, transformação e carga de dados.",
    horario: "18h às 22h"
},
prototipos: {
    nome: "Protótipos Inteligentes: Inteligência Artificial no Arduíno Uno",
    ministrante: ['Lab Maker'],
    descricao: "Nesta oficina, os participantes descobrem como modelos de Machine Learning podem ser compactados para rodar em hardware limitado. O foco é a coleta de dados de sensores, o treinamento de uma rede neural simples e a execução da inferência diretamente no microcontrolador, permitindo que o Arduino (tome decisões) sem depender de um computador.",
    horario: "14h às 18h"
},
iot: {
    nome: "IoT Blindado: Segurança Prática para Dispositivos Embarcados",
    ministrante: ['Lab Maker'],
    descricao: "Com a popularização da cultura maker e das casas inteligentes, milhões de dispositivos são conectados à rede sem a devida proteção. Esta oficina explora as vulnerabilidades comuns em microcontroladores com Wi-Fi (como a linha ESP8266 e ESP32). Os participantes aprenderão, na prática, como um ataque de interceptação de dados funciona e como implementar criptografia básica e autenticação para proteger projetos de automação contra invasões.",
    horario: "18h às 22h"
},

};

const minicursos = {
    n8n: {
        nome: "Automação com N8N",
        ministrante: ['Rodrigo dos Santos Beserra', 'Weslley leite de Sá'],
        descricao: "Introdução à automação de workflows com n8n, incluindo integração com APIs, automação de processos e práticas no ambiente corporativo.",
        horario: "18h às 22h"
    },
    excelPowerBI: {
        nome: "Análise de Dados com Excel e Power BI (Nível Empresarial)",
        ministrante: ['Thiago Andrade', 'Rondyson Silva'],
        descricao: "Este minicurso aborda a análise de dados com foco em aplicações empresariais, utilizando ferramentas amplamente adotadas no mercado: Excel e Power BI. Os participantes irão aprender a organizar, tratar e analisar dados, além de construir dashboards interativos que auxiliam na tomada de decisão. A abordagem é prática, com uso de exemplos reais de negócios, proporcionando uma visão clara de como os dados podem gerar valor estratégico.",
        horario: "14h às 18h"
    },
    startups: {
        nome: "Startups: Transformando Ideias em Negócios",
        ministrante: ['Thiago Andrade'],
        descricao: "Este minicurso apresenta, de forma prática e acessível, os principais conceitos do ecossistema de startups, abordando desde a identificação de problemas reais até a validação de soluções no mercado. Os participantes irão aprender a estruturar ideias utilizando ferramentas como Lean Canvas, compreender o conceito de MVP (Produto Mínimo Viável) e aplicar estratégias de validação rápida. Além disso, serão introduzidos aos fundamentos de vendas e estruturação comercial, entendendo como transformar uma solução validada em um modelo de negócio escalável. Ao final, terão desenvolvido uma proposta inicial de negócio com potencial de aplicação real.",
        horario: "18h às 22h"
    },
    sql: {
        nome: "Introdução ao SQL: Inserir, Consultar, Atualizar e Deletar Dados",
        ministrante: ['César Augusto Rodrigues Tavares', 'Luiz Antônio da Silva Carvalho'],
        descricao: "Este minicurso tem como objetivo introduzir os participantes aos conceitos fundamentais de SQL, com foco nas operações básicas de manipulação de dados, conhecidas como CRUD (Create, Read, Update e Delete). Durante o workshop, os participantes aprenderão, de forma prática e didática, como inserir, consultar, atualizar e remover dados em um banco de dados relacional. A abordagem será voltada para iniciantes, utilizando exemplos reais e exercícios guiados para facilitar a compreensão e aplicação dos conceitos. Ao final da oficina, os participantes estarão aptos a executar comandos essenciais em SQL, compreendendo a lógica por trás das operações e adquirindo uma base sólida para evoluir em bancos de dados e desenvolvimento.",
        horario: "14h às 18h"
    },
    analiseDados: {
        nome: "Introdução À Análise De Dados",
        ministrante: ['Leonardo dos Santos Silva', 'Pedro Henrique Paz Sobral'],
        descricao: "Objetiva que o aluno reconheça e compreenda de forma integrada e significativa o conteúdo de análise de dados, a partir de uma linguagem de alto nível (python) com a aplicação em contextos reais, a partir da conceituação, observação e análise.",
        horario: "18h às 22h"
    },
    arquitetura: {
        nome: "Padrões de arquitetura de software",
        ministrante: ['Klayvert Gabriel Alves Rodrigues de Carvalho'],
        descricao: "Ensinar aos discentes interessados sobre padrões de arquitetura de software mais comuns e explicar os cases onde eles podem ser aplicados, tanto para mobile quanto para backend. A proposta é ensinar MVVM, MVC, Clean Arch, feature based, Multi-layer, etc.",
        horario: "14h às 18h"
    },
    versionamento: {
        nome: "Versionamento descomplicado: Git e Github",
        ministrante: ['Klayvert Gabriel Alves Rodrigues de Carvalho'],
        descricao: "Simplificar o conhecimento de git e github para os discentes interessados visando a criação e manutenção de um portfólio de códigos.",
        horario: "18h às 22h"
    },
    django: {
        nome: "Criação de Sistemas Web com Django",
        ministrante: ['Renan Nicolau Gomes'],
        descricao: "O minicurso se propõe a ensinar como criar um sistema web para frequência básica com Django, mas que sirva como base para a criação de sistemas maiores."
    },
    apiDjango: {
        nome: "Construindo sua primeira API com Django e DRF",
        ministrante: ['Jonas Renan de Moraes Lima', 'João Vitor Alcântara da Silva'],
        descricao: "Introdução ao desenvolvimento de APIs REST utilizando Python, Django e Django REST Framework (DRF). Durante a oficina, os participantes irão aprender desde a criação do ambiente de desenvolvimento até a construção de uma API funcional, abordando conceitos fundamentais como requisições HTTP, estrutura de projetos Django, criação de modelos, serializers e endpoints. Ao final, será desenvolvida uma API simples de forma prática, consolidando os conhecimentos adquiridos.",
        horario: "18h às 22h"
    },
    fullstack: {
        nome: "Desenvolvimento Fullstack com Python, Flask e Kivy",
        ministrante: ['Célio Vieira de Lima Júnior', 'Misael Vinícius de Souza Silva'],
        descricao: "Por meio deste minicurso, buscamos nortear os alunos sobre as metodologias de desenvolvimento utilizadas no mercado. Queremos ensinar o básico de tecnologias práticas e acessíveis para construir pequenos apps e, com isso, almejamos que busquem mais profundidade e consigam evoluir como programadores em suas carreiras.",
        horario: "18h às 22h"
    },
    academiaMaker: {
        nome: "Academia Maker: Lógica de Programação e Prototipagem com Arduino",
        ministrante: ['Lab Maker'],
        descricao: "Este minicurso oferece uma base sólida para quem deseja criar soluções tecnológicas do zero. O conteúdo abrange desde a lógica de programação em C++ e o controle de componentes eletrônicos básicos (LEDs, botões e sensores) até o desenvolvimento de projetos de automação. É o ponto de partida ideal para integrar eletrônica e software em soluções práticas e educacionais.",
        horario: "14h às 18h"

    },
    dimensoesCriativas: {
        nome: "Dimensões Criativas: Introdução a modelagem mecânica para Impressão 3D",
        ministrante: ['Lab Maker'],
        descricao: "O curso inicia com a simplicidade e rapidez do Tinkercad para prototipagem geométrica e avança para as ferramentas avançadas de malhas do Blender. Ao final, os alunos estarão aptos a exportar e preparar seus modelos para a impressão 3D, compreendendo as limitações e possibilidades de cada software.",
        horario: "14h às 18h"
    },
    tcc: {
        nome: "Entendendo o TCC: Escrita Científica, Estrutura Completa e Ferramentas Digitais Essenciais",
        ministrante: ['Ávila Daniel de Carvalho Barbosa'],
        descricao: "Este minicurso foi desenvolvido para desmistificar as etapas de produção do Trabalho de Conclusão de Curso (TCC), transformando um processo frequentemente desgastante em uma jornada estruturada e produtiva. Com uma carga horária de 8 horas, guiando o estudante desde a delimitação estratégica do tema e buscas avançadas em bases de dados até a defesa final perante a banca examinadora. A importância desta proposta reside na entrega de um método claro de escrita científica que otimiza o tempo do aluno, garante o rigor técnico das normas ABNT e introduz o uso ético de ferramentas de Inteligência Artificial como aliadas na produtividade acadêmica. Ao focar na estruturação sólida dos resultados e na segurança da apresentação, o curso transforma a complexidade da pesquisa em um processo organizado, assegurando que o graduando desenvolva um trabalho de alta qualidade com autonomia e confiança.",
        horario: "14h às 18h"
    },
}

const mostra = {
    feira: {
        nome: "Feira Maker: Materializando a Inovação",
        ministrante: ['Lab Maker'],
        descricao: "A Feira Maker reúne projetos de ponta desenvolvidos em laboratórios de fabricação digital, grupos e centros de pesquisa, destacando o uso de ferramentas como Arduino, modelagem 3D e eletrônica aplicada para a solução de problemas reais. A feira proporciona uma imersão nas novas tecnologias que moldam o futuro, é um ambiente de troca de conhecimento onde a inovação tecnológica ganha forma, cor e funcionalidade, incentivando a próxima geração de desenvolvedores e criadores.",
        horario: "08h às 18h"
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
        horario: "14h às 18h",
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
        horario: "18h às 22h",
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
        horario: "08h às 18h",
        tema: {

        border: 'border-[#4EA1FA]/30', borderHover: 'hover:border-[#4EA1FA]/80', shadowHover: 'hover:shadow-[#4EA1FA]/20',
        bgHover: 'bg-[#2C41A3]/30', iconBg: 'bg-[#4EA1FA]/20', iconColor: 'text-[#BDDDFD]', iconHoverColor: 'group-hover:bg-[#4EA1FA]/40'
        }
    },

    // Card especial do Jatinho fica marcado assim:
    { id: 'mascote', isGif: true, src: 'jatinho_acenando.gif' }
];