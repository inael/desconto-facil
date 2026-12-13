import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  {
    href: '/desconto',
    title: 'Calculadora de Desconto',
    desc: 'Calcule o preco final com desconto em porcentagem ou reais. Suporta descontos cumulativos.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 7h.01M17 17h.01M22 2L2 22M20 5a2 2 0 00-2-2h-2l-6 6h4a2 2 0 012 2v2l6-6V5zM4 19a2 2 0 002 2h2l6-6h-4a2 2 0 01-2-2v-2l-6 6v2z" />
      </svg>
    ),
    color: 'from-green-500 to-emerald-600',
    bgLight: 'bg-green-50',
  },
  {
    href: '/dividir-conta',
    title: 'Dividir Conta',
    desc: 'Divida a conta do restaurante entre amigos. Com gorjeta e divisao igual ou por consumo.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    color: 'from-sky-500 to-blue-600',
    bgLight: 'bg-sky-50',
  },
  {
    href: '/markup',
    title: 'Calculadora de Markup',
    desc: 'Calcule o preco de venda ideal a partir do custo e margem desejada. Inclui impostos.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V10M6 20V4M18 20v-6" />
      </svg>
    ),
    color: 'from-violet-500 to-purple-600',
    bgLight: 'bg-violet-50',
  },
  {
    href: '/margem-lucro',
    title: 'Margem de Lucro',
    desc: 'Descubra sua margem bruta e liquida. Calcule o ponto de equilibrio do seu negocio.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
    color: 'from-amber-500 to-orange-600',
    bgLight: 'bg-amber-50',
  },
  {
    href: '/comparador-precos',
    title: 'Comparador de Precos',
    desc: 'Compare produtos de tamanhos diferentes e descubra qual vale mais a pena por unidade.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2" />
      </svg>
    ),
    color: 'from-rose-500 to-pink-600',
    bgLight: 'bg-rose-50',
  },
  {
    href: '/parcelamento',
    title: 'Simulador de Parcelamento',
    desc: 'Simule parcelamentos e descubra quanto de juros esta embutido. A vista ou parcelado?',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" /><path d="M1 10h22" />
      </svg>
    ),
    color: 'from-teal-500 to-cyan-600',
    bgLight: 'bg-teal-50',
  },
]

const features = [
  {
    title: '100% Gratuito',
    desc: 'Todas as calculadoras sem custo, sem limite de uso e sem surpresas.',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
  },
  {
    title: 'Sem Cadastro',
    desc: 'Use imediatamente. Nenhum dado pessoal e necessario.',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: 'No Navegador',
    desc: 'Calculos processados localmente com total privacidade.',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
]

export default function Home() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'Como calcular desconto de porcentagem?', acceptedAnswer: { '@type': 'Answer', text: 'Multiplique o preco original pela porcentagem de desconto dividida por 100, e subtraia do preco original. Exemplo: R$100 com 20% de desconto = R$100 - (R$100 x 0,20) = R$80.' } },
      { '@type': 'Question', name: 'Como dividir a conta do restaurante?', acceptedAnswer: { '@type': 'Answer', text: 'Some todos os itens consumidos, adicione a gorjeta (geralmente 10%), e divida pelo numero de pessoas. Nossa calculadora faz isso automaticamente.' } },
      { '@type': 'Question', name: 'Qual a diferenca entre markup e margem?', acceptedAnswer: { '@type': 'Answer', text: 'Markup e calculado sobre o custo (preco de venda / custo - 1). Margem e calculada sobre o preco de venda (lucro / preco de venda). Sao formulas diferentes que podem confundir.' } },
      { '@type': 'Question', name: 'Como saber se vale a pena parcelar?', acceptedAnswer: { '@type': 'Answer', text: 'Compare o preco total parcelado com o preco a vista. Se o parcelado for maior, ha juros embutidos. Use nosso simulador para calcular exatamente quanto a mais voce pagaria.' } },
      { '@type': 'Question', name: 'Como comparar precos de produtos com tamanhos diferentes?', acceptedAnswer: { '@type': 'Answer', text: 'Divida o preco pela quantidade (ex: preco por litro, preco por quilo). O produto com menor preco por unidade e o mais vantajoso.' } },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-green-50/80 via-white to-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,197,94,0.08),_transparent_50%)]" />
        <div className="relative max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-50 border border-green-100 text-green-700 text-sm font-medium mb-8">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
            100% gratuito e sem cadastro
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Calculadoras de Compras
            <br />
            <span className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">Online e Gratuitas</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Calcule descontos, divida contas, compare precos e simule parcelamentos. Resultados instantaneos, direto no navegador.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/desconto" className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/30 hover:-translate-y-0.5 transition-all">
              Calcular Desconto
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
            <Link href="#ferramentas" className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all">
              Ver Ferramentas
            </Link>
          </div>
        </div>
      </section>

      <MultiAd position="top" />

      {/* Features badges */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                {f.icon}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{f.title}</h3>
                <p className="text-sm text-gray-500 mt-1">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools grid */}
      <section id="ferramentas" className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Escolha uma ferramenta</h2>
          <p className="mt-3 text-gray-500 text-lg">6 calculadoras para facilitar suas decisoes financeiras</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-gray-200 hover:-translate-y-1 transition-all duration-300">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-white shadow-lg mb-4`}>
                {tool.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">{tool.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{tool.desc}</p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-primary-600 group-hover:gap-2 transition-all">
                Calcular agora
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd position="middle" />

      {/* About */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6">Sobre o DescontoFacil</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>O DescontoFacil e um conjunto de calculadoras online gratuitas voltadas para compras e negocios. Oferecemos ferramentas praticas que ajudam voce a tomar decisoes financeiras mais inteligentes no dia a dia, seja na hora de calcular descontos em promocoes, dividir a conta do restaurante com amigos, ou definir o preco de venda ideal para seus produtos.</p>
            <p>Todas as calculadoras funcionam 100% no seu navegador, sem necessidade de cadastro ou envio de dados para servidores. Seus calculos sao processados localmente, garantindo total privacidade.</p>
            <p>Se voce e empreendedor, nosso simulador de markup e margem de lucro ajuda a precificar produtos corretamente. Para consumidores, o comparador de precos por unidade revela qual embalagem oferece o melhor custo-beneficio. E o simulador de parcelamento mostra exatamente quanto de juros esta escondido naquelas &ldquo;parcelas sem juros&rdquo; que nem sempre sao o que parecem.</p>
          </div>
        </div>
      </section>

      <MultiAd position="bottom" />
    </>
  )
}
