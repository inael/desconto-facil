import Link from 'next/link'

const ferramentas = [
  { href: '/desconto', label: 'Calculadora de Desconto' },
  { href: '/dividir-conta', label: 'Dividir Conta' },
  { href: '/markup', label: 'Calculadora de Markup' },
  { href: '/margem-lucro', label: 'Margem de Lucro' },
  { href: '/comparador-precos', label: 'Comparador de Precos' },
  { href: '/parcelamento', label: 'Simulador de Parcelamento' },
]

const outrosSites = [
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
  { href: 'https://jogos.itbooster.com.br', label: 'JogosFacil' },
  { href: 'https://mapa.itbooster.com.br', label: 'MapaFacil' },
  { href: 'https://timer.itbooster.com.br', label: 'TimerFacil' },
  { href: 'https://audio.itbooster.com.br', label: 'AudioFacil' },
  { href: 'https://curriculo.itbooster.com.br', label: 'CurriculoFacil' },
  { href: 'https://sorteio.itbooster.com.br', label: 'SorteioFacil' },
  { href: 'https://gerador.itbooster.com.br', label: 'GeradorFacil' },
  { href: 'https://nota.itbooster.com.br', label: 'NotaFacil' },
  { href: 'https://imagem.itbooster.com.br', label: 'ImagemFacil' },
  { href: 'https://legenda.itbooster.com.br', label: 'LegendaFacil' },
]

export default function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                </svg>
              </div>
              <span className="text-lg font-bold text-gray-900">DescontoFacil</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">Calculadoras de compras online e gratuitas para decisoes financeiras mais inteligentes.</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Ferramentas</h3>
            <ul className="space-y-2.5">
              {ferramentas.map((f) => (
                <li key={f.href}><Link href={f.href} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">{f.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Institucional</h3>
            <ul className="space-y-2.5">
              <li><Link href="/blog" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Aviso</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Os calculos sao aproximados. Consulte sempre um profissional antes de tomar decisoes financeiras.</p>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">Ferramentas Gratuitas</p>
          <div className="flex flex-wrap gap-x-3 gap-y-1.5">
            {outrosSites.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">{s.label}</a>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-400">&copy; {ano} DescontoFacil - Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
