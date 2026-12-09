import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Margem de Lucro vs Markup: Entenda a Diferenca | DescontoFacil',
  description: 'Descubra a diferenca entre margem de lucro e markup com exemplos praticos. Aprenda qual usar na precificacao do seu produto.',
}

export default function ArtigoMargem() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Margem de Lucro vs Markup: Entenda a Diferenca de Uma Vez',
    datePublished: '2024-11-28',
    author: { '@type': 'Organization', name: 'DescontoFacil' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-400 mb-4">
          <Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '}
          <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '}
          <span className="text-gray-600">Margem vs Markup</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Margem de Lucro vs Markup: Entenda a Diferenca de Uma Vez</h1>
        <time className="text-sm text-gray-400">28 de novembro de 2024</time>

        <div className="mt-6 prose prose-gray max-w-none">
          <p>Margem de lucro e markup sao dois conceitos fundamentais para qualquer empreendedor, mas confundi-los pode levar a precos errados e ate prejuizo. Neste artigo vamos explicar cada um com exemplos reais e mostrar quando usar cada formula.</p>

          <h2>O que e margem de lucro?</h2>
          <p>A margem de lucro e o percentual do lucro em relacao ao preco de venda. Formula: <strong>Margem = (Lucro / Preco de Venda) x 100</strong>. Se voce compra um produto por R$60 e vende por R$100, seu lucro e R$40 e a margem e 40%. A margem nunca pode ser 100% ou mais, porque isso significaria custo zero.</p>

          <h2>O que e markup?</h2>
          <p>O markup e o percentual do lucro em relacao ao custo. Formula: <strong>Markup = (Lucro / Custo) x 100</strong>. No mesmo exemplo (custo R$60, venda R$100), o markup e 66,7%. O markup pode ser maior que 100%, o que significa que voce vende por mais do que o dobro do custo.</p>

          <MultiAd position="in-article" className="my-6" />

          <h2>Tabela comparativa</h2>
          <p>Para um produto com custo de R$60:</p>
          <table className="w-full text-sm border-collapse">
            <thead><tr className="bg-gray-100"><th className="p-2 text-left">Venda</th><th className="p-2 text-left">Lucro</th><th className="p-2 text-left">Margem</th><th className="p-2 text-left">Markup</th></tr></thead>
            <tbody>
              <tr className="border-t"><td className="p-2">R$80</td><td className="p-2">R$20</td><td className="p-2">25%</td><td className="p-2">33%</td></tr>
              <tr className="border-t"><td className="p-2">R$100</td><td className="p-2">R$40</td><td className="p-2">40%</td><td className="p-2">67%</td></tr>
              <tr className="border-t"><td className="p-2">R$120</td><td className="p-2">R$60</td><td className="p-2">50%</td><td className="p-2">100%</td></tr>
              <tr className="border-t"><td className="p-2">R$150</td><td className="p-2">R$90</td><td className="p-2">60%</td><td className="p-2">150%</td></tr>
            </tbody>
          </table>

          <h2>Qual usar na precificacao?</h2>
          <p>Use a margem quando quiser saber quanto do faturamento e lucro. E mais util para analise financeira e demonstrativos. Use o markup quando quiser definir o preco a partir do custo. E mais pratico no dia a dia para precificar. Para calcular ambos automaticamente, use nossa <Link href="/margem-lucro" className="text-primary-600 hover:underline">calculadora de margem de lucro</Link> ou a <Link href="/markup" className="text-primary-600 hover:underline">calculadora de markup</Link>.</p>

          <h2>Erros comuns</h2>
          <p>O erro mais perigoso e aplicar a margem desejada como markup. Se voce quer 30% de margem e adiciona 30% ao custo, a margem real sera apenas 23%. Isso corroe o lucro silenciosamente. Outro erro e esquecer de incluir impostos e custos fixos no calculo. Uma margem de 30% sobre o custo direto pode virar prejuizo quando se somam impostos de 15% e custos operacionais.</p>
        </div>

        <MultiAd position="bottom" className="mt-8" />
      </article>
    </>
  )
}
