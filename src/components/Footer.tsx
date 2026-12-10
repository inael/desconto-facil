import Link from 'next/link'

const ferramentas = [
  { href: '/desconto', label: 'Calculadora de Desconto' },
  { href: '/dividir-conta', label: 'Dividir Conta' },
  { href: '/markup', label: 'Calculadora de Markup' },
  { href: '/margem-lucro', label: 'Margem de Lucro' },
  { href: '/comparador-precos', label: 'Comparador de Precos' },
  { href: '/parcelamento', label: 'Simulador de Parcelamento' },
]

const sites = [
  { href: 'https://calcula-facil-ckd.pages.dev', label: 'CalculaFacil' },
  { href: 'https://pdf-rapido.pages.dev', label: 'PDFRapido' },
  { href: 'https://saude-facil.pages.dev', label: 'SaudeFacil' },
  { href: 'https://qr-facil-4qf.pages.dev', label: 'QRFacil' },
  { href: 'https://senha-segura.pages.dev', label: 'SenhaSegura' },
  { href: 'https://converte-facil-cso.pages.dev', label: 'ConverteFacil' },
  { href: 'https://texto-facil-9h3.pages.dev', label: 'TextoFacil' },
  { href: 'https://data-facil.pages.dev', label: 'DataFacil' },
  { href: 'https://valida-facil.pages.dev', label: 'ValidaFacil' },
  { href: 'https://cores-facil.pages.dev', label: 'CoresFacil' },
]

export default function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="text-lg font-bold text-white">Desconto<span className="text-primary-400">Facil</span></span>
            <p className="mt-3 text-sm text-gray-400">Calculadoras de compras online e gratuitas.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Ferramentas</h3>
            <ul className="space-y-2">
              {ferramentas.map((f) => (
                <li key={f.href}><Link href={f.href} className="text-sm text-gray-400 hover:text-primary-400 transition-colors">{f.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Institucional</h3>
            <ul className="space-y-2">
              <li><Link href="/blog" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-sm text-gray-400 hover:text-primary-400 transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Informacoes</h3>
            <p className="text-sm text-gray-400">Os calculos sao aproximados. Consulte sempre um profissional antes de tomar decisoes financeiras.</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6">
          <p className="text-sm text-gray-400 mb-3">Nossos Sites</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a href="https://calcula-facil-ckd.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CalculaFacil</a>
            <a href="https://pdf-rapido.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">PDFRapido</a>
            <a href="https://saude-facil.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SaudeFacil</a>
            <a href="https://qr-facil-4qf.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">QRFacil</a>
            <a href="https://senha-segura.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SenhaSegura</a>
            <a href="https://converte-facil-cso.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ConverteFacil</a>
            <a href="https://texto-facil-9h3.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">TextoFacil</a>
            <a href="https://data-facil.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">DataFacil</a>
            <a href="https://valida-facil.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ValidaFacil</a>
            <a href="https://cores-facil.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CoresFacil</a>
            <a href="https://jogos-facil.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">JogosFacil</a>
            <a href="https://mapa-facil-bym.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">MapaFacil</a>
            <a href="https://timer-facil.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">TimerFacil</a>
            <a href="https://audio-facil.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">AudioFacil</a>
            <a href="https://curriculo-facil-36r.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CurriculoFacil</a>
            <a href="https://sorteio-facil.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SorteioFacil</a>
            <a href="https://gerador-facil.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">GeradorFacil</a>
            <a href="https://nota-facil-6q5.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">NotaFacil</a>
            <a href="https://imagem-facil.pages.dev" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ImagemFacil</a>
            <a href="https://legenda-facil-kp2vwf7lg-inaels-projects-f2dcb9b7.vercel.app" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">LegendaFacil</a>
          
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-800 text-center">
          <p className="text-sm text-gray-500">&copy; {ano} DescontoFacil.com.br - Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
