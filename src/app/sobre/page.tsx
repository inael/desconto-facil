import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sobre | DescontoFacil',
  description: 'Conheca o DescontoFacil: ferramentas gratuitas de calculo de desconto, markup, margem de lucro e comparacao de precos.',
}

export default function SobrePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Sobre o DescontoFacil</h1>
      <div className="prose prose-gray max-w-none">
        <p>O DescontoFacil e uma plataforma brasileira de ferramentas online gratuitas focadas em calculos financeiros do dia a dia. Nossa missao e ajudar consumidores e empreendedores a tomarem decisoes mais inteligentes com o dinheiro.</p>
        <h2>Nossas ferramentas</h2>
        <ul>
          <li><strong>Calculadora de Desconto</strong> - Calcule descontos em porcentagem instantaneamente</li>
          <li><strong>Dividir Conta</strong> - Divida a conta do restaurante de forma justa</li>
          <li><strong>Calculadora de Markup</strong> - Defina o preco de venda ideal</li>
          <li><strong>Margem de Lucro</strong> - Descubra a margem real do seu produto</li>
          <li><strong>Comparador de Precos</strong> - Compare precos por unidade entre produtos</li>
          <li><strong>Simulador de Parcelamento</strong> - Calcule parcelas com e sem juros</li>
        </ul>
        <h2>Por que gratuito?</h2>
        <p>Acreditamos que ferramentas financeiras basicas devem ser acessiveis a todos. O DescontoFacil e mantido por publicidade e nao exige cadastro nem instalacao. Todas as ferramentas funcionam diretamente no navegador, em qualquer dispositivo.</p>
        <h2>Equipe</h2>
        <p>Somos uma equipe brasileira de desenvolvedores e educadores financeiros comprometidos em criar ferramentas uteis e faceis de usar. Nosso foco e na experiencia do usuario e na precisao dos calculos.</p>
      </div>
    </div>
  )
}
