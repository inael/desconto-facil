import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Juros Compostos no Parcelamento: Quanto Voce Paga a Mais? | DescontoFacil',
  description: 'Entenda como os juros compostos funcionam no cartao de credito e financiamentos. Veja exemplos reais e aprenda a calcular.',
}

export default function ArtigoJuros() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Juros Compostos no Parcelamento: Quanto Voce Paga a Mais?',
    datePublished: '2024-11-20',
    author: { '@type': 'Organization', name: 'DescontoFacil' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '}
          <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '}
          <span className="text-gray-600">Juros Compostos</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Juros Compostos no Parcelamento: Quanto Voce Paga a Mais?</h1>
        <time className="text-sm text-gray-400">20 de novembro de 2024</time>

        <div className="mt-6 prose prose-gray max-w-none">
          <p>Os juros compostos sao a base de praticamente todo financiamento no Brasil. Quando voce parcela uma compra com juros no cartao de credito ou faz um emprestimo, os juros sao calculados sobre o saldo devedor atualizado, nao sobre o valor original. Isso faz uma diferenca enorme no valor final.</p>

          <h2>Juros simples vs juros compostos</h2>
          <p>Nos juros simples, a taxa incide sempre sobre o valor original. R$1.000 a 2% ao mes por 12 meses = R$1.240. Nos juros compostos, a taxa incide sobre o saldo atualizado (juros sobre juros). R$1.000 a 2% ao mes por 12 meses = R$1.268,24. A diferenca de R$28 parece pouca em 12 meses, mas em 60 meses os juros compostos somam R$2.209 contra R$2.200 dos juros simples.</p>

          <h2>Exemplo real: celular parcelado</h2>
          <p>Um celular de R$3.000 parcelado em 12x com juros de 3,49% ao mes (taxa comum em lojas): cada parcela sai por R$310,67, totalizando R$3.728. Voce paga R$728 so de juros, 24% a mais que o valor a vista. Em 24x com a mesma taxa, o total vai para R$4.590, ou seja, 53% a mais. Use nosso <Link href="/parcelamento" className="text-primary-600 hover:underline">simulador de parcelamento</Link> para ver os numeros do seu caso.</p>

          <MultiAd position="in-article" className="my-6" />

          <h2>O rotativo do cartao: a armadilha mais cara</h2>
          <p>Quando voce paga o minimo da fatura do cartao de credito, entra no credito rotativo. A taxa media do rotativo no Brasil em 2024 ultrapassa 400% ao ano, ou cerca de 14% ao mes. Uma divida de R$1.000 no rotativo vira R$4.000 em menos de 12 meses. Sempre pague a fatura integralmente ou parcele a fatura se nao conseguir pagar tudo.</p>

          <h2>Quando parcelar compensa</h2>
          <p>Parcelar sem juros sempre compensa se voce tem o dinheiro investido rendendo. Com Selic a 12,25% ao ano, o rendimento mensal e de cerca de 0,97%. Se o parcelamento e sem juros, voce ganha mantendo o dinheiro aplicado. Ja com juros, so compensa se a taxa do parcelamento for menor que o rendimento do seu investimento, o que e raro no Brasil.</p>

          <h2>Faca a simulacao antes de comprar</h2>
          <p>Antes de parcelar qualquer compra, simule na nossa <Link href="/parcelamento" className="text-primary-600 hover:underline">calculadora de parcelamento</Link>. Compare o total pago com e sem juros, e use o <Link href="/comparador-precos" className="text-primary-600 hover:underline">comparador de precos</Link> para verificar se o preco a vista em outra loja nao sai mais barato que o parcelado.</p>
        </div>

        <MultiAd position="bottom" className="mt-8" />
      </article>
    </>
  )
}
