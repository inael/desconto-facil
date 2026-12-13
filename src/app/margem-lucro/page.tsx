'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

export default function MargemLucroPage() {
  const [custoTotal, setCustoTotal] = useState('')
  const [precoVenda, setPrecoVenda] = useState('')

  const custo = parseFloat(custoTotal) || 0
  const venda = parseFloat(precoVenda) || 0

  const lucro = venda - custo
  const margem = venda > 0 ? (lucro / venda) * 100 : 0
  const markup = custo > 0 ? (lucro / custo) * 100 : 0
  const roi = custo > 0 ? (lucro / custo) * 100 : 0

  return (
    <>
      <section className="bg-gradient-to-b from-green-50/80 via-white to-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Calculadora de Margem de Lucro Gratis</h1>
          <p className="text-gray-500">Descubra a margem de lucro, markup e ROI do seu produto ou servico</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-lg">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Custo total (R$)</label>
              <input type="number" value={custoTotal} onChange={(e) => setCustoTotal(e.target.value)} placeholder="70,00" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Preco de venda (R$)</label>
              <input type="number" value={precoVenda} onChange={(e) => setPrecoVenda(e.target.value)} placeholder="100,00" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
          </div>

          {custo > 0 && venda > 0 && (
            <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-sm text-gray-500">Lucro</p>
                  <p className={`text-2xl font-bold ${lucro >= 0 ? 'text-green-600' : 'text-red-600'}`}>R$ {lucro.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Margem de lucro</p>
                  <p className={`text-2xl font-bold ${margem >= 0 ? 'text-primary-700' : 'text-red-600'}`}>{margem.toFixed(2)}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Markup</p>
                  <p className="text-lg font-bold text-gray-700">{markup.toFixed(2)}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">ROI</p>
                  <p className="text-lg font-bold text-gray-700">{roi.toFixed(2)}%</p>
                </div>
              </div>

              {margem > 0 && margem < 10 && (
                <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
                  Margem abaixo de 10% pode ser arriscada. Considere renegociar custos ou ajustar o preco.
                </div>
              )}
              {margem >= 30 && (
                <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-800">
                  Margem saudavel! Acima de 30% indica boa rentabilidade para a maioria dos setores.
                </div>
              )}
            </div>
          )}
        </div>

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Margem de lucro vs Markup: qual a diferenca?</h2>
          <p>A margem de lucro e calculada sobre o preco de venda (Lucro / Venda x 100), enquanto o markup e calculado sobre o custo (Lucro / Custo x 100). Um produto vendido por R$100 com custo de R$60 tem margem de 40% mas markup de 66,7%. Confundir os dois pode levar a precos mal formados e prejuizo.</p>
          <p>O ROI (Retorno sobre Investimento) mostra quanto voce ganha em relacao ao que investiu. Neste caso, coincide com o markup porque o investimento e o proprio custo do produto. Em cenarios mais complexos, o ROI inclui outros investimentos como marketing e logistica.</p>
          <h3 className="text-lg font-semibold text-gray-900">Ferramentas relacionadas</h3>
          <ul>
            <li><Link href="/markup" className="text-primary-600 hover:underline">Calculadora de Markup</Link></li>
            <li><Link href="/desconto" className="text-primary-600 hover:underline">Calculadora de Desconto</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
