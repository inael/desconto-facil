'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

export default function DividirContaPage() {
  const [total, setTotal] = useState('')
  const [pessoas, setPessoas] = useState('2')
  const [gorjeta, setGorjeta] = useState('10')

  const totalNum = parseFloat(total) || 0
  const pessoasNum = parseInt(pessoas) || 1
  const gorjetaNum = parseFloat(gorjeta) || 0
  const valorGorjeta = totalNum * (gorjetaNum / 100)
  const totalComGorjeta = totalNum + valorGorjeta
  const porPessoa = totalComGorjeta / pessoasNum

  return (
    <>
      <section className="bg-gradient-to-b from-green-50/80 via-white to-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Dividir Conta Online Gratis</h1>
          <p className="text-gray-500">Divida a conta do restaurante com amigos, com gorjeta inclusa</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Valor total (R$)</label>
              <input type="number" value={total} onChange={(e) => setTotal(e.target.value)} placeholder="150,00" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Pessoas</label>
              <input type="number" value={pessoas} onChange={(e) => setPessoas(e.target.value)} min="1" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gorjeta (%)</label>
              <input type="number" value={gorjeta} onChange={(e) => setGorjeta(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
          </div>

          {totalNum > 0 && (
            <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6">
              <div className="space-y-3">
                <div className="flex justify-between text-sm"><span className="text-gray-500">Conta:</span><span className="text-gray-900 font-medium">R$ {totalNum.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Gorjeta ({gorjetaNum}%):</span><span className="text-gray-900 font-medium">R$ {valorGorjeta.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm border-t pt-2"><span className="text-gray-500">Total:</span><span className="text-gray-900 font-bold">R$ {totalComGorjeta.toFixed(2)}</span></div>
                <div className="flex justify-between text-lg border-t pt-3">
                  <span className="text-gray-700 font-medium">Por pessoa ({pessoasNum}):</span>
                  <span className="text-primary-700 font-bold text-2xl">R$ {porPessoa.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Como dividir a conta</h2>
          <p>Dividir a conta do restaurante pode ser complicado quando ha gorjeta e valores diferentes. Nossa calculadora facilita esse processo: basta informar o valor total, o numero de pessoas e a porcentagem de gorjeta. O resultado mostra quanto cada pessoa deve pagar, ja com a gorjeta inclusa.</p>
          <p>No Brasil, a gorjeta padrao em restaurantes e de 10%, mas ela nao e obrigatoria. Alguns estabelecimentos ja incluem a taxa de servico automaticamente na conta. Sempre confira se a gorjeta ja esta inclusa antes de adicionar uma extra.</p>
          <h3 className="text-lg font-semibold text-gray-900">Veja tambem</h3>
          <ul>
            <li><Link href="/desconto" className="text-primary-600 hover:underline">Calculadora de Desconto</Link></li>
            <li><Link href="/parcelamento" className="text-primary-600 hover:underline">Simulador de Parcelamento</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
