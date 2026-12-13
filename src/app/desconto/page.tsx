'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

export default function DescontoPage() {
  const [preco, setPreco] = useState('')
  const [desconto, setDesconto] = useState('')
  const [tipo, setTipo] = useState<'percent' | 'fixed'>('percent')

  const precoNum = parseFloat(preco) || 0
  const descontoNum = parseFloat(desconto) || 0
  const valorDesconto = tipo === 'percent' ? precoNum * (descontoNum / 100) : descontoNum
  const precoFinal = Math.max(0, precoNum - valorDesconto)
  const percentReal = precoNum > 0 ? (valorDesconto / precoNum) * 100 : 0

  return (
    <>
      <section className="bg-gradient-to-b from-green-50/80 via-white to-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Calculadora de Desconto Online Gratis</h1>
          <p className="text-gray-500">Calcule o preco final com desconto em porcentagem ou reais</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-lg">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Preco original (R$)</label>
            <input type="number" value={preco} onChange={(e) => setPreco(e.target.value)} placeholder="100,00" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Desconto</label>
            <div className="flex gap-2">
              <input type="number" value={desconto} onChange={(e) => setDesconto(e.target.value)} placeholder={tipo === 'percent' ? '20' : '15,00'} className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button onClick={() => setTipo('percent')} className={`px-4 py-3 text-sm font-medium ${tipo === 'percent' ? 'bg-primary-600 text-white' : 'bg-gray-50 text-gray-600'}`}>%</button>
                <button onClick={() => setTipo('fixed')} className={`px-4 py-3 text-sm font-medium ${tipo === 'fixed' ? 'bg-primary-600 text-white' : 'bg-gray-50 text-gray-600'}`}>R$</button>
              </div>
            </div>
          </div>

          {precoNum > 0 && descontoNum > 0 && (
            <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-sm text-gray-500">Economia</p>
                  <p className="text-2xl font-bold text-red-600">-R$ {valorDesconto.toFixed(2)}</p>
                  <p className="text-sm text-gray-500">{percentReal.toFixed(1)}% de desconto</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Preco final</p>
                  <p className="text-2xl font-bold text-primary-700">R$ {precoFinal.toFixed(2)}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Como calcular desconto</h2>
          <p>Calcular descontos e uma habilidade essencial para compras inteligentes. Para calcular um desconto percentual, multiplique o preco original pela porcentagem e divida por 100. Por exemplo, um produto de R$200 com 30% de desconto tem uma economia de R$60, resultando em R$140. Nossa calculadora faz isso automaticamente, incluindo descontos em reais e cumulativos.</p>
          <p>Dica: em promocoes como Black Friday, sempre confira o preco original antes do desconto. Muitos varejistas aumentam o preco antes para simular descontos maiores. Use nossa ferramenta para validar se o desconto e real.</p>
          <h3 className="text-lg font-semibold text-gray-900">Veja tambem</h3>
          <ul>
            <li><Link href="/comparador-precos" className="text-primary-600 hover:underline">Comparador de Precos por Unidade</Link></li>
            <li><Link href="/parcelamento" className="text-primary-600 hover:underline">Simulador de Parcelamento</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
