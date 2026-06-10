export default function Parceiros() {
  return (
    
    <section id="parceiros" className="min-h-[70vh] py-25 flex items-center justify-center border-t border-[#2C41A3]/30">

        <div className="container mx-auto px-4 text-center">
            <div className="items-center flex flex-col mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">Parceiros e Patrocinadores</h2>
              <div className="w-20 h-1.5 bg-[#4ECCEA] rounded-full mb-6 shadow-[0_0_15px_rgba(78,204,234,0.4)]"></div>
            </div>

            <div className="relative mx-auto max-w-4xl">
                <div className=" bg-white rounded-t-xl border-7 border-gray-300 shadow-2xl aspect-video overflow-hidden flex items-center justify-center ">

                    <div className=" items-center justify-center grid grid-cols md:grid-cols-5 gap-x-12 gap-y-9 ">

                        {parceiros.map((parceiros) => (
                            <a href={parceiros.link} target="_blank" rel="noopener noreferrer" key={parceiros.nome}>
                                <div>
                                    <img src={parceiros.imagem} alt={parceiros.nome} className=" w-27 "/>
                                </div>
                            </a>
                        ))}
                    
                    </div>

                </div>

              <div className="relative mx-auto bg-gray-600 w-24 h-4 md:w-32 md:h-6"></div>
              <div className="relative mx-auto bg-gray-300 w-48 h-2 md:w-64 md:h-3 rounded-t-lg"></div>
            </div>
        </div>

    </section>
    
  );
}

const parceiros = [
  { 
    nome: "leia", 
    imagem: "/Parceiros/leia_.png",
    link: ""
    },
  { 
    nome: "teabot",
    imagem: "/Parceiros/teabot_.png",
    link: "https://www.instagram.com/meuteabot/"
    },
  { 
    nome: "oab", 
    imagem: "/Parceiros/oab_.png",
    link: "" 
    },
  { 
    nome: "t2", 
    imagem: "/Parceiros/t2_.png", 
    link: "https://t2solucoes.com" 
  },
  { 
    nome: "ipe", 
    imagem: "/Parceiros/ipe_.png", 
    link: "https://www.instagram.com/ipeufrpe" 
  },
  { 
    nome: "ouro_verde", 
    imagem: "/Parceiros/ouroverde.png", 
    link: "https://www.instagram.com/cafeouroverdeoficial" 
  },
  { 
    nome: "renovart", 
    imagem: "/Parceiros/renovart.png", 
    link: "https://www.instagram.com/a.renovart" 
  },
  { 
    nome: "radio", 
    imagem: "/Parceiros/radio_branco.png", 
    link: "https://www.instagram.com/francysmaya_" 
  },
  { 
    nome: "tambau", 
    imagem: "/Parceiros/tambau.png", 
    link: "https://www.instagram.com/tambaualimentos" 
  },
  { 
    nome: "oxebus", 
    imagem: "/Parceiros/oxebus.png", 
    link: "" 
  },
  { 
    nome: "editora",
    imagem: "/Parceiros/editora.png", 
    link: "https://www.instagram.com/editoraufrpe" 
  },
  { 
    nome: "labmaker", 
    imagem: "/Parceiros/labmaker.png", 
    link: "https://www.instagram.com/labmaker.uast" 
  },
  { 
    nome: "pinheirinho", 
    imagem: "/Parceiros/pinheirinho.png", 
    link: "https://www.instagram.com/pinheirinho_bebidas" 
  },
  { 
    nome: "v_pinheirinhos", 
    imagem: "/Parceiros/v_pinheirinho.png", 
    link: "https://www.instagram.com/da_si_uast" 
  },
  { 
    nome: "jatinho", 
    imagem: "jatinho_piscando.gif", 
    link: "" 
  }
];