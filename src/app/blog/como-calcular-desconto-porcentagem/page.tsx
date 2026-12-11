import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Como Calcular Desconto em Porcentagem: Guia Completo | DescontoFacil',
  description: 'Aprenda a calcular descontos de forma rapida com formulas simples e exemplos praticos. Nunca mais erre na hora das compras.',
}

export default function ArtigoDesconto() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Como Calcular Desconto em Porcentagem: Guia Completo',
    datePublished: '2024-12-01',
    author: { '@type': 'Organization', name: 'DescontoFacil' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '}
          <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '}
          <span className="text-gray-600">Calcular Desconto</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Como Calcular Desconto em Porcentagem: Guia Completo</h1>
        <time className="text-sm text-gray-400">01 de dezembro de 2024</time>

        <div className="mt-6 prose prose-gray max-w-none">
          <p>Saber calcular desconto em porcentagem e uma habilidade essencial para qualquer consumidor. Seja na Black Friday, em liquidacoes ou no dia a dia, entender rapidamente quanto voce vai pagar de fato pode evitar gastos desnecessarios e ajudar a identificar ofertas reais.</p>

          <h2>A formula basica do desconto</h2>
          <p>A formula para calcular o valor do desconto e simples: <strong>Valor do desconto = Preco original x (Porcentagem / 100)</strong>. Por exemplo, um produto de R$200 com 15% de desconto: 200 x 0,15 = R$30 de desconto. O preco final seria R$170.</p>
          <p>Para chegar direto ao preco final, voce pode usar a formula inversa: <strong>Preco final = Preco original x (1 - Porcentagem / 100)</strong>. No mesmo exemplo: 200 x 0,85 = R$170.</p>

          <MultiAd position="in-article" className="my-6" />

          <h2>Descontos cumulativos: cuidado com a armadilha</h2>
          <p>Quando uma loja oferece "20% + 10% de desconto", muitas pessoas pensam que sao 30%. Na verdade, sao descontos cumulativos: primeiro aplica-se 20%, depois 10% sobre o valor ja descontado. Um produto de R$100 com 20%+10% fica R$72, nao R$70. A diferenca parece pequena, mas em compras grandes pode ser significativa.</p>

          <h2>Como identificar descontos falsos</h2>
          <p>Infelizmente, e comum que lojas aumentem o preco antes de uma promocao para simular descontos maiores. Algumas dicas para se proteger: acompanhe o preco do produto com antecedencia usando historico de precos, compare o preco em pelo menos 3 lojas diferentes, desconfie de descontos acima de 50% em eletronicos novos, e use nossa <Link href="/desconto" className="text-primary-600 hover:underline">calculadora de desconto</Link> para confirmar os valores.</p>

          <h2>Desconto no boleto vs cartao</h2>
          <p>Muitas lojas oferecem desconto para pagamento a vista no boleto ou Pix, geralmente entre 5% e 15%. Para decidir se vale a pena, compare o desconto com os juros que voce receberia deixando o dinheiro investido. Se o desconto for superior ao rendimento mensal do seu investimento multiplicado pelo numero de meses do parcelamento, compensa pagar a vista.</p>

          <h2>Calculadora automatica</h2>
          <p>Para evitar erros de calculo, use nossa <Link href="/desconto" className="text-primary-600 hover:underline">calculadora de desconto online</Link>. Basta informar o preco original e a porcentagem de desconto para ver instantaneamente o valor final, a economia e o valor do desconto. Funciona no celular e nao precisa de cadastro.</p>
        </div>

        <MultiAd position="bottom" className="mt-8" />
      
        {/* Ferramentas relacionadas */}
        <div className="mt-8 p-6 bg-primary-50 rounded-xl border border-primary-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Explore outras ferramentas gratuitas</h3>
          <div className="flex flex-wrap gap-2">
            <a href="https://calcula-facil-ckd.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              CalculaFacil <span className="text-gray-400">- Calculadoras de juros</span>
            </a>
            <a href="https://converte-facil-cso.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              ConverteFacil <span className="text-gray-400">- Conversor de moedas</span>
            </a>
            <a href="https://data-facil.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              DataFacil <span className="text-gray-400">- Calcule prazos e datas</span>
            </a>
          </div>
        </div>
      </article>
    </>
  )
}
