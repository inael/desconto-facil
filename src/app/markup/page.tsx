'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

export default function MarkupPage() {
  const [custo, setCusto] = useState('')
  const [margemDesejada, setMargemDesejada] = useState('')
  const [impostos, setImpostos] = useState('')

  const custoNum = parseFloat(custo) || 0
  const margemNum = parseFloat(margemDesejada) || 0
  const impostosNum = parseFloat(impostos) || 0

  const markup = margemNum / 100
  const divisor = 1 - markup - (impostosNum / 100)
  const precoVenda = divisor > 0 ? custoNum / divisor : 0
  const lucro = precoVenda - custoNum - (precoVenda * impostosNum / 100)
  const markupMulti = custoNum > 0 ? (precoVenda / custoNum - 1) * 100 : 0

  return (
    <>
      <section className="bg-gradient-to-b from-green-50/80 via-white to-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Calculadora de Markup Online Gratis</h1>
          <p className="text-gray-500">Calcule o preco de venda ideal a partir do custo e margem desejada</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-lg">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Custo do produto (R$)</label>
              <input type="number" value={custo} onChange={(e) => setCusto(e.target.value)} placeholder="50,00" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Margem desejada (%)</label>
              <input type="number" value={margemDesejada} onChange={(e) => setMargemDesejada(e.target.value)} placeholder="30" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Impostos sobre venda (% - opcional)</label>
              <input type="number" value={impostos} onChange={(e) => setImpostos(e.target.value)} placeholder="6" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
          </div>

          {custoNum > 0 && margemNum > 0 && divisor > 0 && (
            <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-sm text-gray-500">Preco de venda</p>
                  <p className="text-2xl font-bold text-primary-700">R$ {precoVenda.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Lucro por unidade</p>
                  <p className="text-2xl font-bold text-green-600">R$ {lucro.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Markup</p>
                  <p className="text-lg font-bold text-gray-700">{markupMulti.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Margem real</p>
                  <p className="text-lg font-bold text-gray-700">{margemNum.toFixed(1)}%</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Entendendo markup e margem</h2>
          <p>Markup e margem sao conceitos frequentemente confundidos por empreendedores. O markup e o percentual adicionado SOBRE O CUSTO para definir o preco de venda. Ja a margem e o percentual do lucro em relacao ao PRECO DE VENDA. Por exemplo, um produto que custa R$70 e e vendido por R$100 tem markup de 42,8% mas margem de 30%.</p>
          <p>Nossa calculadora usa a formula de markup divisor: Preco = Custo / (1 - Margem% - Impostos%). Isso garante que a margem desejada seja efetivamente alcancada mesmo apos descontar os impostos sobre a venda, como ISS ou Simples Nacional.</p>
          <h3 className="text-lg font-semibold text-gray-900">Veja tambem</h3>
          <ul>
            <li><Link href="/margem-lucro" className="text-primary-600 hover:underline">Calculadora de Margem de Lucro</Link></li>
            <li><Link href="/comparador-precos" className="text-primary-600 hover:underline">Comparador de Precos</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
