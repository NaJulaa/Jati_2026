// src/components/Footer.jsx

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-500 pt-2 pb-2 ">
      {/* Container principal usando Grid para dividir em colunas */}
      <div className="max-w-7xl mx-40 px-10 pl-20 grid md:grid-cols-4 gap-1 mb-4 text-center md:text-left">
        
        {/* Coluna 1: Sobre */}
        <div className="flex flex-col gap-1 pr-6">
          <p className="text-2xl text-white">JATI</p>
          <p className="text-sm leading-relaxed">
            Jornada de Atualização da Tecnologia e Informação. 
          </p>
        </div>

        {/* Coluna 2: Realização */}
        <div className="flex flex-col gap-1 pr-6">
          <h4 className="text-lg font-sm text-white">Realização</h4>
          <p className="text-sm">Diretório Acadêmico, UFRPE - UAST Serra Talhada, PE</p>
        </div>

        {/* Coluna 3: Contato */}
        <div className="flex flex-col gap-1">
          <h4 className="text-lg  text-white">Contato</h4>
          <a href="mailto:da.si.uast@ufrpe.br" className="text-sm hover:text-white transition-colors">
            Email: da.si.uast@ufrpe.br
          </a>
          <a href="tel:+5587996453212" className="text-sm hover:text-white transition-colors">Telefone: (87) 9 9645-3212</a>
          <a href="https://www.instagram.com/da_si_uast" className="text-sm hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
            Instagram: @da_si_uast
          </a>
        </div>

        {/* Coluna 4: Logo*/}
        <div className=" grid md:grid-cols-2 gap-1">
          <img src="bsi.png" className="w-27 rounded-10 overflow-hidden" />
          <img src="ufrpe_uast.png" className="w-27 rounded-10 overflow-hidden" />
        </div>
      </div>

      {/* Linha divisória e Copyright */}
      <div className="max-w-8x1 mx-40 px-8 border-t border-slate-700 pt-2 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <p>&copy; 2026 Todos os direitos reservados.</p>
        <div className="flex gap-4">
          <p>Termos de Uso</p>
          <p>Política de Privacidade</p>
        </div>
      </div>
    </footer>
  );
}