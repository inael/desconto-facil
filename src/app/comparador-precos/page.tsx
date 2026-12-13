'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

interface Produto {
  nome: string
  preco: string
  quantidade: string
  unidade: string
}

export default function ComparadorPrecosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([
    { nome: 'Produto A', preco: '', quantidade: '', unidade: 'g' },
    { nome: 'Produto B', preco: '', quantidade: '', unidade: 'g' },
  ])

  const unidades = ['g', 'kg', 'ml', 'L', 'un']

  function converterParaBase(qtd: number, unidade: string): number {
    if (unidade === 'kg') return qtd * 1000
    if (unidade === 'L') return qtd * 1000
    return qtd
  }

  function unidadeBase(unidade: string): string {
    if (unidade === 'kg' || unidade === 'g') return 'g'
    if (unidade === 'L' || unidade === 'ml') return 'ml'
    return 'un'
  }

  const resultados = produtos.map((p) => {
    const preco = parseFloat(p.preco) || 0
    const qtd = parseFloat(p.quantidade) || 0
    const qtdBase = converterParaBase(qtd, p.unidade)
    const precoPorUnidade = qtdBase > 0 ? preco / qtdBase : 0
    return { ...p, precoPorUnidade, qtdBase }
  })

  const validos = resultados.filter((r) => r.precoPorUnidade > 0)
  const melhor = validos.length > 0
    ? validos.reduce((a, b) => a.precoPorUnidade < b.precoPorUnidade ? a : b)
    : null

  function atualizarProduto(index: number, campo: keyof Produto, valor: string) {
    const novos = [...produtos]
    novos[index] = { ...novos[index], [campo]: valor }
    setProdutos(novos)
  }

  function adicionarProduto() {
    if (produtos.length < 6) {
      setProdutos([...produtos, { nome: `Produto ${String.fromCharCode(65 + produtos.length)}`, preco: '', quantidade: '', unidade: 'g' }])
    }
  }

  function removerProduto(index: number) {
    if (produtos.length > 2) {
      setProdutos(produtos.filter((_, i) => i !== index))
    }
  }

  return (
    <>
      <section className="bg-gradient-to-b from-green-50/80 via-white to-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Comparador de Precos Online Gratis</h1>
          <p className="text-gray-500">Compare precos por unidade e descubra qual produto e mais barato</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="space-y-4">
          {produtos.map((p, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <input type="text" value={p.nome} onChange={(e) => atualizarProduto(i, 'nome', e.target.value)} className="text-lg font-semibold text-gray-900 border-none focus:ring-0 p-0 bg-transparent" />
                {produtos.length > 2 && (
                  <button onClick={() => removerProduto(i)} className="text-red-400 hover:text-red-600 text-sm">Remover</button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Preco (R$)</label>
                  <input type="number" value={p.preco} onChange={(e) => atualizarProduto(i, 'preco', e.target.value)} placeholder="12,90" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Quantidade</label>
                  <input type="number" value={p.quantidade} onChange={(e) => atualizarProduto(i, 'quantidade', e.target.value)} placeholder="500" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Unidade</label>
                  <select value={p.unidade} onChange={(e) => atualizarProduto(i, 'unidade', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500">
                    {unidades.map((u) => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              {resultados[i].precoPorUnidade > 0 && (
                <div className={`mt-3 text-sm font-medium ${melhor && resultados[i].nome === melhor.nome ? 'text-green-600' : 'text-gray-600'}`}>
                  R$ {(resultados[i].precoPorUnidade * 100).toFixed(2)} / 100{unidadeBase(p.unidade)}
                  {melhor && resultados[i].nome === melhor.nome && ' - Melhor preco!'}
                </div>
              )}
            </div>
          ))}
        </div>

        {produtos.length < 6 && (
          <button onClick={adicionarProduto} className="mt-4 w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-primary-400 hover:text-primary-600 transition-colors">
            + Adicionar produto
          </button>
        )}

        {melhor && validos.length >= 2 && (
          <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-6 text-center">
            <p className="text-green-800 font-semibold text-lg">{melhor.nome} e o mais barato!</p>
            <p className="text-green-600 text-sm mt-1">R$ {(melhor.precoPorUnidade * 100).toFixed(2)} por 100{unidadeBase(melhor.unidade)}</p>
          </div>
        )}

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Como comparar precos no supermercado</h2>
          <p>Comparar precos por unidade (preco por grama, litro ou unidade) e a forma mais confiavel de saber qual produto e realmente mais barato. Embalagens maiores nem sempre compensam. Um pacote de 1kg por R$15 pode ser mais caro por grama que um de 500g por R$6,90.</p>
          <p>Nossa ferramenta converte automaticamente entre gramas e quilos, mililitros e litros, para que voce compare produtos de tamanhos diferentes sem precisar fazer conta. Basta informar o preco e a quantidade de cada produto.</p>
          <h3 className="text-lg font-semibold text-gray-900">Veja tambem</h3>
          <ul>
            <li><Link href="/desconto" className="text-primary-600 hover:underline">Calculadora de Desconto</Link></li>
            <li><Link href="/dividir-conta" className="text-primary-600 hover:underline">Dividir Conta</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
