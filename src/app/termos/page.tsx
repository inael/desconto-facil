import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Termos de Uso | DescontoFacil',
  description: 'Termos de uso do DescontoFacil. Leia antes de utilizar nossas ferramentas online.',
}

export default function TermosPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Termos de Uso</h1>
      <p className="text-sm text-gray-400 mb-8">Ultima atualizacao: 01 de dezembro de 2024</p>
      <div className="prose prose-gray max-w-none">
        <h2>1. Aceitacao dos termos</h2>
        <p>Ao acessar e utilizar o DescontoFacil, voce concorda com estes termos de uso. Se nao concordar, por favor nao utilize o site.</p>

        <h2>2. Descricao do servico</h2>
        <p>O DescontoFacil oferece ferramentas online gratuitas para calculos financeiros, incluindo calculadoras de desconto, markup, margem de lucro, comparador de precos, divisor de conta e simulador de parcelamento. As ferramentas sao fornecidas "como estao" para uso pessoal e educacional.</p>

        <h2>3. Uso adequado</h2>
        <p>As ferramentas sao destinadas a calculos estimativos. Embora nos esforcemos para garantir a precisao, os resultados nao devem ser usados como unica base para decisoes financeiras importantes. Consulte um profissional para decisoes de investimento, precificacao empresarial ou planejamento financeiro.</p>

        <h2>4. Propriedade intelectual</h2>
        <p>Todo o conteudo do DescontoFacil, incluindo textos, design, logotipos e codigo, e protegido por direitos autorais. E permitido compartilhar links para nossas ferramentas, mas nao e permitido copiar ou reproduzir o conteudo sem autorizacao.</p>

        <h2>5. Publicidade</h2>
        <p>O DescontoFacil exibe anuncios para manter o servico gratuito. Nao nos responsabilizamos pelo conteudo dos anuncios de terceiros exibidos no site.</p>

        <h2>6. Limitacao de responsabilidade</h2>
        <p>O DescontoFacil nao se responsabiliza por decisoes tomadas com base nos calculos fornecidos pelas ferramentas. Use os resultados como referencia e sempre verifique os valores antes de tomar decisoes financeiras.</p>

        <h2>7. Alteracoes</h2>
        <p>Reservamo-nos o direito de alterar estes termos a qualquer momento. As alteracoes entram em vigor imediatamente apos a publicacao no site.</p>

        <h2>8. Contato</h2>
        <p>Para duvidas sobre estes termos: contato@desconto.itbooster.com.br</p>
      </div>
    </div>
  )
}
