import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Como Dividir a Conta no Restaurante Sem Discussao | DescontoFacil',
  description: 'Aprenda formas justas de dividir a conta no restaurante, incluindo gorjeta, couvert e quem pediu mais caro.',
}

export default function ArtigoDividirConta() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Como Dividir a Conta no Restaurante Sem Discussao',
    datePublished: '2024-11-25',
    author: { '@type': 'Organization', name: 'DescontoFacil' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '}
          <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '}
          <span className="text-gray-600">Dividir Conta</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Como Dividir a Conta no Restaurante Sem Discussao</h1>
        <time className="text-sm text-gray-400">25 de novembro de 2024</time>

        <div className="mt-6 prose prose-gray max-w-none">
          <p>Dividir a conta no restaurante e um momento que pode gerar desconforto entre amigos. Quem pediu so uma agua deve pagar o mesmo que quem pediu o prato mais caro? E a gorjeta, como fica? Vamos resolver essas duvidas com dicas praticas e uma ferramenta que facilita tudo.</p>

          <h2>Divisao igual: quando funciona</h2>
          <p>A divisao igualitaria (valor total dividido pelo numero de pessoas) e a mais simples e funciona bem quando todos pediram itens de valor semelhante. E o metodo mais rapido e evita calculos complexos. Use nossa <Link href="/dividir-conta" className="text-primary-600 hover:underline">calculadora de dividir conta</Link> para fazer a divisao instantaneamente.</p>

          <h2>Divisao proporcional: quando cada um paga o que consumiu</h2>
          <p>Se a diferenca nos pedidos e grande (alguem pediu so um suco de R$8 e outro pediu um prato de R$80), a divisao proporcional e mais justa. Cada pessoa soma o que pediu e paga sua parte. Para itens compartilhados como couvert, entrada e sobremesa, divida igualmente entre quem consumiu.</p>

          <MultiAd position="in-article" className="my-6" />

          <h2>E a gorjeta?</h2>
          <p>No Brasil, a gorjeta padrao e 10% sobre o total da conta (taxa de servico). Por lei, ela e opcional, mas e costume paga-la. Na divisao, inclua os 10% antes de dividir. Se cada pessoa paga R$50, a parte com gorjeta e R$55. Algumas mesas preferem dar gorjeta extra ao garcom; nesse caso, combine o valor extra antes de dividir.</p>

          <h2>Dicas para evitar constrangimento</h2>
          <p>Combine o metodo de divisao no inicio da refeicao, nao no final. Se voce sabe que vai pedir algo muito mais caro, oferca pagar a diferenca antes que alguem peca. Use aplicativos ou nossa <Link href="/dividir-conta" className="text-primary-600 hover:underline">ferramenta online</Link> para calcular na hora, sem discussao. E se alguem estiver com orcamento apertado, seja discreto e flexivel.</p>

          <h2>Couvert artistico</h2>
          <p>O couvert artistico (quando ha musica ao vivo) e cobrado por pessoa e geralmente entre R$10 e R$30. Ele e obrigatorio por lei quando ha musica ao vivo, mas deve ser informado antes de sentar. Se nao foi informado, voce pode recusar o pagamento. Na divisao da conta, o couvert ja vem individual, entao cada um paga o seu.</p>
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
