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
  { href: 'https://senha.itbooster.com.br', label: 'Senha' },
  { href: 'https://audio.itbooster.com.br', label: 'Audio' },
  { href: 'https://calcula.itbooster.com.br', label: 'Calcula' },
  { href: 'https://converte.itbooster.com.br', label: 'Converte' },
  { href: 'https://cores.itbooster.com.br', label: 'Cores' },
  { href: 'https://curriculo.itbooster.com.br', label: 'Curriculo' },
  { href: 'https://data.itbooster.com.br', label: 'Data' },
  { href: 'https://gerador.itbooster.com.br', label: 'Gerador' },
  { href: 'https://imagem.itbooster.com.br', label: 'Imagem' },
  { href: 'https://jogos.itbooster.com.br', label: 'Jogos' },
  { href: 'https://legenda.itbooster.com.br', label: 'Legenda' },
  { href: 'https://mapa.itbooster.com.br', label: 'Mapa' },
  { href: 'https://nota.itbooster.com.br', label: 'Nota' },
  { href: 'https://pdf.itbooster.com.br', label: 'PDF' },
  { href: 'https://qr.itbooster.com.br', label: 'QR' },
  { href: 'https://saude.itbooster.com.br', label: 'Saude' },
  { href: 'https://sorteio.itbooster.com.br', label: 'Sorteio' },
  { href: 'https://texto.itbooster.com.br', label: 'Texto' },
  { href: 'https://timer.itbooster.com.br', label: 'Timer' },
  { href: 'https://valida.itbooster.com.br', label: 'Valida' },
]

export default function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
                  <line x1="7" y1="7" x2="7.01" y2="7" />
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
                <li key={f.href}><Link href={f.href} className="text-sm text-gray-500 hover:text-amber-600 transition-colors">{f.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Institucional</h3>
            <ul className="space-y-2.5">
              <li><Link href="/blog" className="text-sm text-gray-500 hover:text-amber-600 transition-colors">Blog</Link></li>
              <li><Link href="/sobre" className="text-sm text-gray-500 hover:text-amber-600 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-sm text-gray-500 hover:text-amber-600 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-sm text-gray-500 hover:text-amber-600 transition-colors">Termos de Uso</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Mais Ferramentas</h3>
            <div className="flex flex-wrap gap-1.5">
              {outrosSites.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener" className="inline-block bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs font-medium hover:bg-amber-50 hover:text-amber-700 transition-colors">{s.label}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">&copy; {ano} DescontoFacil. Todos os direitos reservados.</p>
          <p className="text-xs text-gray-400">Um produto <a href="https://itbooster.com.br" target="_blank" rel="noopener" className="font-medium text-gray-500 hover:text-amber-600 transition-colors">IT Booster</a></p>
        </div>
      </div>
    </footer>
  )
}
