'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

export default function ParcelamentoPage() {
  const [valorTotal, setValorTotal] = useState('')
  const [parcelas, setParcelas] = useState('12')
  const [juros, setJuros] = useState('')
  const [entrada, setEntrada] = useState('')

  const total = parseFloat(valorTotal) || 0
  const numParcelas = parseInt(parcelas) || 1
  const taxaMensal = (parseFloat(juros) || 0) / 100
  const valorEntrada = parseFloat(entrada) || 0
  const saldo = total - valorEntrada

  let valorParcela = 0
  let totalPago = 0
  let totalJuros = 0

  if (saldo > 0 && numParcelas > 0) {
    if (taxaMensal > 0) {
      valorParcela = saldo * (taxaMensal * Math.pow(1 + taxaMensal, numParcelas)) / (Math.pow(1 + taxaMensal, numParcelas) - 1)
    } else {
      valorParcela = saldo / numParcelas
    }
    totalPago = valorParcela * numParcelas + valorEntrada
    totalJuros = totalPago - total
  }

  const opcoesComuns = [2, 3, 4, 5, 6, 10, 12, 18, 24, 36, 48]

  return (
    <>
      <section className="bg-gradient-to-b from-green-50/80 via-white to-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Simulador de Parcelamento Gratis</h1>
          <p className="text-gray-500">Calcule o valor das parcelas com ou sem juros</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-lg">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Valor total (R$)</label>
              <input type="number" value={valorTotal} onChange={(e) => setValorTotal(e.target.value)} placeholder="1.500,00" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Entrada (R$ - opcional)</label>
              <input type="number" value={entrada} onChange={(e) => setEntrada(e.target.value)} placeholder="0,00" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Numero de parcelas</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {opcoesComuns.map((n) => (
                  <button key={n} onClick={() => setParcelas(String(n))} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${parseInt(parcelas) === n ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                    {n}x
                  </button>
                ))}
              </div>
              <input type="number" value={parcelas} onChange={(e) => setParcelas(e.target.value)} min="1" max="360" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Juros ao mes (% - 0 = sem juros)</label>
              <input type="number" value={juros} onChange={(e) => setJuros(e.target.value)} placeholder="1,99" step="0.01" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            </div>
          </div>

          {saldo > 0 && numParcelas > 0 && (
            <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6">
              <div className="text-center mb-4">
                <p className="text-sm text-gray-500">Valor da parcela</p>
                <p className="text-3xl font-bold text-primary-700">{numParcelas}x de R$ {valorParcela.toFixed(2)}</p>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                {valorEntrada > 0 && (
                  <div>
                    <p className="text-xs text-gray-500">Entrada</p>
                    <p className="text-sm font-bold text-gray-700">R$ {valorEntrada.toFixed(2)}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-gray-500">Total pago</p>
                  <p className="text-sm font-bold text-gray-700">R$ {totalPago.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Total em juros</p>
                  <p className={`text-sm font-bold ${totalJuros > 0 ? 'text-red-600' : 'text-green-600'}`}>R$ {totalJuros.toFixed(2)}</p>
                </div>
              </div>

              {taxaMensal > 0 && (
                <div className="mt-4 border-t border-primary-200 pt-4">
                  <p className="text-xs text-gray-500 mb-2">Comparativo sem juros:</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Parcela sem juros: R$ {(saldo / numParcelas).toFixed(2)}</span>
                    <span className="text-red-600">Voce paga R$ {totalJuros.toFixed(2)} a mais</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Como funciona o calculo de parcelas</h2>
          <p>Nosso simulador usa a formula Price (tabela Price), o sistema mais comum em financiamentos e cartoes de credito no Brasil. Nele, todas as parcelas tem o mesmo valor, e os juros sao compostos (juros sobre juros). Quanto mais parcelas, mais juros voce paga no total.</p>
          <p>Sem juros, o calculo e simples: valor dividido pelo numero de parcelas. Com juros, a formula Price garante parcelas fixas: PMT = PV x [i(1+i)^n / ((1+i)^n - 1)], onde PV e o valor presente, i e a taxa mensal e n e o numero de parcelas.</p>
          <h3 className="text-lg font-semibold text-gray-900">Mais ferramentas</h3>
          <ul>
            <li><Link href="/desconto" className="text-primary-600 hover:underline">Calculadora de Desconto</Link></li>
            <li><Link href="/markup" className="text-primary-600 hover:underline">Calculadora de Markup</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
