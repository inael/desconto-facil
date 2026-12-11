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
  { href: 'https://calcula.itbooster.com.br', label: 'CalculaFacil' },
  { href: 'https://pdf.itbooster.com.br', label: 'PDFRapido' },
  { href: 'https://saude.itbooster.com.br', label: 'SaudeFacil' },
  { href: 'https://qr.itbooster.com.br', label: 'QRFacil' },
  { href: 'https://senha.itbooster.com.br', label: 'SenhaSegura' },
  { href: 'https://converte.itbooster.com.br', label: 'ConverteFacil' },
  { href: 'https://texto.itbooster.com.br', label: 'TextoFacil' },
  { href: 'https://data.itbooster.com.br', label: 'DataFacil' },
  { href: 'https://valida.itbooster.com.br', label: 'ValidaFacil' },
  { href: 'https://cores.itbooster.com.br', label: 'CoresFacil' },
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
            <a href="https://calcula.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CalculaFacil</a>
            <a href="https://pdf.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">PDFRapido</a>
            <a href="https://saude.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SaudeFacil</a>
            <a href="https://qr.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">QRFacil</a>
            <a href="https://senha.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SenhaSegura</a>
            <a href="https://converte.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ConverteFacil</a>
            <a href="https://texto.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">TextoFacil</a>
            <a href="https://data.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">DataFacil</a>
            <a href="https://valida.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ValidaFacil</a>
            <a href="https://cores.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CoresFacil</a>
            <a href="https://jogos.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">JogosFacil</a>
            <a href="https://mapa.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">MapaFacil</a>
            <a href="https://timer.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">TimerFacil</a>
            <a href="https://audio.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">AudioFacil</a>
            <a href="https://curriculo.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">CurriculoFacil</a>
            <a href="https://sorteio.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">SorteioFacil</a>
            <a href="https://gerador.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">GeradorFacil</a>
            <a href="https://nota.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">NotaFacil</a>
            <a href="https://imagem.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">ImagemFacil</a>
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
