import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - Dicas de Economia e Financas | DescontoFacil',
  description: 'Artigos sobre como economizar, calcular descontos, margem de lucro e dicas financeiras para consumidores e empreendedores.',
}

const artigos = [
  {
    slug: 'como-calcular-desconto-porcentagem',
    titulo: 'Como Calcular Desconto em Porcentagem: Guia Completo',
    resumo: 'Aprenda a calcular descontos de forma rapida e nunca mais pague mais caro do que deveria nas compras.',
    data: '2024-12-01',
  },
  {
    slug: 'diferenca-margem-lucro-markup',
    titulo: 'Margem de Lucro vs Markup: Entenda a Diferenca de Uma Vez',
    resumo: 'Muitos empreendedores confundem margem e markup. Veja como cada um funciona e qual usar na precificacao.',
    data: '2024-11-28',
  },
  {
    slug: 'como-dividir-conta-restaurante',
    titulo: 'Como Dividir a Conta no Restaurante Sem Discussao',
    resumo: 'Dicas praticas para dividir a conta de forma justa, incluindo gorjeta e quem pediu mais caro.',
    data: '2024-11-25',
  },
  {
    slug: 'juros-compostos-parcelamento',
    titulo: 'Juros Compostos no Parcelamento: Quanto Voce Paga a Mais?',
    resumo: 'Entenda como os juros compostos funcionam no cartao de credito e financiamentos e como evitar pagar demais.',
    data: '2024-11-20',
  },
  {
    slug: 'dicas-economizar-supermercado',
    titulo: '10 Dicas Para Economizar no Supermercado em 2024',
    resumo: 'Estrategias testadas para reduzir a conta do supermercado sem abrir mao da qualidade.',
    data: '2024-11-15',
  },
]

export default function BlogPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-green-50/80 via-white to-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Blog DescontoFacil</h1>
          <p className="text-gray-500">Dicas de economia, precificacao e financas pessoais</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {artigos.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="block bg-white border border-gray-100 rounded-2xl p-6 shadow-lg hover:shadow-md hover:border-primary-300 transition-all">
              <time className="text-xs text-gray-400">{new Date(a.data).toLocaleDateString('pt-BR')}</time>
              <h2 className="text-xl font-bold text-gray-900 mt-1 mb-2">{a.titulo}</h2>
              <p className="text-gray-600 text-sm">{a.resumo}</p>
              <span className="inline-block mt-3 text-primary-600 text-sm font-medium">Ler artigo →</span>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
