import Link from 'next/link'
import MultiAd from '@/components/MultiAd'
import FaqAccordion from '@/components/FaqAccordion'

const tools = [
  {
    href: '/desconto',
    title: 'Calculadora de Desconto',
    desc: 'Calcule o preco final com desconto em porcentagem ou reais. Suporta descontos cumulativos.',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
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

const steps = [
  { num: '1', title: 'Escolha a ferramenta', desc: 'Selecione entre 6 calculadoras especializadas para compras e negocios.' },
  { num: '2', title: 'Insira os valores', desc: 'Preencha os campos com precos, percentuais ou quantidades desejadas.' },
  { num: '3', title: 'Resultado instantaneo', desc: 'Veja o calculo completo na hora, sem espera e sem enviar dados.' },
]

const faqItems = [
  { q: 'Como calcular desconto de porcentagem?', a: 'Multiplique o preco original pela porcentagem de desconto dividida por 100, e subtraia do preco original. Exemplo: R$100 com 20% de desconto = R$100 - (R$100 x 0,20) = R$80.' },
  { q: 'Como dividir a conta do restaurante?', a: 'Some todos os itens consumidos, adicione a gorjeta (geralmente 10%), e divida pelo numero de pessoas. Nossa calculadora faz isso automaticamente.' },
  { q: 'Qual a diferenca entre markup e margem?', a: 'Markup e calculado sobre o custo (preco de venda / custo - 1). Margem e calculada sobre o preco de venda (lucro / preco de venda). Sao formulas diferentes que podem confundir.' },
  { q: 'Como saber se vale a pena parcelar?', a: 'Compare o preco total parcelado com o preco a vista. Se o parcelado for maior, ha juros embutidos. Use nosso simulador para calcular exatamente quanto a mais voce pagaria.' },
  { q: 'Como comparar precos de produtos com tamanhos diferentes?', a: 'Divida o preco pela quantidade (ex: preco por litro, preco por quilo). O produto com menor preco por unidade e o mais vantajoso.' },
]

export default function Home() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/80 via-white to-orange-50/40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(245,158,11,0.08),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(234,88,12,0.05),_transparent_50%)]" />
        <div className="relative max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-200/60 text-amber-700 text-sm font-medium mb-8 animate-fade-in">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
            100% gratuito e sem cadastro
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight animate-slide-up">
            Calculadoras de Compras
            <br />
            <span className="text-gradient">Online e Gratuitas</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Calcule descontos, divida contas, compare precos e simule parcelamentos. Resultados instantaneos, direto no navegador.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/desconto" className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-amber-600 to-orange-600 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5 transition-all">
              Calcular Desconto
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
            <Link href="#ferramentas" className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-amber-50 hover:border-amber-200 transition-all">
              Ver Ferramentas
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-6 md:gap-10 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              Dados 100% privados
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
              Resultado instantaneo
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
              Funciona em qualquer dispositivo
            </div>
          </div>
        </div>
      </section>

      <MultiAd position="top" />

      {/* Features badges */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm card-hover">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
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
            <Link key={tool.href} href={tool.href} className="group bg-white border border-gray-100 rounded-2xl p-6 card-hover">
              <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 mb-4 group-hover:bg-amber-100 transition-colors">
                {tool.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-amber-700 transition-colors mb-2">{tool.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{tool.desc}</p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-amber-600 group-hover:gap-2 transition-all">
                Calcular agora
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd position="middle" />

      {/* Como Funciona */}
      <section className="bg-gradient-to-b from-white to-amber-50/30 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Como Funciona</h2>
            <p className="mt-3 text-gray-500 text-lg">Tres passos simples para calculos financeiros precisos</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="text-center">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white text-xl font-bold mx-auto mb-5 shadow-lg shadow-amber-500/20">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">Perguntas Frequentes</h2>
          <p className="mt-3 text-gray-500 text-lg">Duvidas comuns sobre calculos financeiros</p>
        </div>
        <FaqAccordion items={faqItems} />
      </section>

      {/* CTA final */}
      <section className="max-w-4xl mx-auto px-4 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-600 to-orange-600 p-10 md:p-14 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.15),_transparent_50%)]" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">Pronto para economizar?</h2>
            <p className="text-amber-100 text-lg mb-8 max-w-xl mx-auto">Comece agora mesmo com nossas calculadoras gratuitas. Sem cadastro, sem complicacao.</p>
            <Link href="/desconto" className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-amber-700 bg-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Calcular Desconto
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </Link>
          </div>
        </div>
      </section>

      <MultiAd position="bottom" />
    </>
  )
}
