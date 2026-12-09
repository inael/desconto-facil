import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  { href: '/desconto', icon: '🏷️', title: 'Calculadora de Desconto', desc: 'Calcule o preco final com desconto em porcentagem ou reais. Suporta descontos cumulativos.' },
  { href: '/dividir-conta', icon: '🍽️', title: 'Dividir Conta', desc: 'Divida a conta do restaurante entre amigos. Com gorjeta e divisao igual ou por consumo.' },
  { href: '/markup', icon: '📊', title: 'Calculadora de Markup', desc: 'Calcule o preco de venda ideal a partir do custo e margem desejada. Inclui impostos.' },
  { href: '/margem-lucro', icon: '💰', title: 'Margem de Lucro', desc: 'Descubra sua margem bruta e liquida. Calcule o ponto de equilibrio do seu negocio.' },
  { href: '/comparador-precos', icon: '⚖️', title: 'Comparador de Precos', desc: 'Compare produtos de tamanhos diferentes e descubra qual vale mais a pena por unidade.' },
  { href: '/parcelamento', icon: '💳', title: 'Simulador de Parcelamento', desc: 'Simule parcelamentos e descubra quanto de juros esta embutido. A vista ou parcelado?' },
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

      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">Calculadoras de Compras Online e Gratuitas</h1>
          <p className="text-lg text-primary-100">Calcule descontos, divida contas, compare precos e simule parcelamentos. Sem cadastro, sem complicacao.</p>
        </div>
      </section>

      <MultiAd position="top" />

      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Escolha uma ferramenta</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-primary-300 transition-all group">
              <div className="text-3xl mb-3">{tool.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-2">{tool.title}</h3>
              <p className="text-sm text-gray-500">{tool.desc}</p>
              <span className="inline-block mt-3 text-sm font-medium text-primary-600">Calcular agora &rarr;</span>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd position="middle" />

      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sobre o DescontoFacil</h2>
        <div className="prose prose-gray max-w-none text-gray-600 space-y-3">
          <p>O DescontoFacil e um conjunto de calculadoras online gratuitas voltadas para compras e negocios. Oferecemos ferramentas praticas que ajudam voce a tomar decisoes financeiras mais inteligentes no dia a dia, seja na hora de calcular descontos em promocoes, dividir a conta do restaurante com amigos, ou definir o preco de venda ideal para seus produtos.</p>
          <p>Todas as calculadoras funcionam 100% no seu navegador, sem necessidade de cadastro ou envio de dados para servidores. Seus calculos sao processados localmente, garantindo total privacidade. As ferramentas sao projetadas para serem simples e intuitivas, com resultados instantaneos que ajudam na tomada de decisao.</p>
          <p>Se voce e empreendedor, nosso simulador de markup e margem de lucro ajuda a precificar produtos corretamente. Para consumidores, o comparador de precos por unidade revela qual embalagem oferece o melhor custo-beneficio. E o simulador de parcelamento mostra exatamente quanto de juros esta escondido naquelas "parcelas sem juros" que nem sempre sao o que parecem.</p>
        </div>
      </section>

      <MultiAd position="bottom" />
    </>
  )
}
