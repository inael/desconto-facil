import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politica de Privacidade | DescontoFacil',
  description: 'Politica de privacidade do DescontoFacil conforme a LGPD. Saiba como tratamos seus dados.',
}

export default function PrivacidadePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Politica de Privacidade</h1>
      <p className="text-sm text-gray-400 mb-8">Ultima atualizacao: 01 de dezembro de 2024</p>
      <div className="prose prose-gray max-w-none">
        <h2>1. Informacoes que coletamos</h2>
        <p>O DescontoFacil nao coleta dados pessoais identificaveis. Nossas ferramentas funcionam inteiramente no navegador do usuario, sem enviar dados a servidores. Os calculos sao processados localmente no seu dispositivo.</p>

        <h2>2. Cookies e tecnologias semelhantes</h2>
        <p>Utilizamos cookies de terceiros para exibicao de anuncios (Google AdSense) e analise de trafego (Google Analytics). Esses cookies podem coletar informacoes como tipo de navegador, paginas visitadas e tempo de permanencia, mas nao identificam voce pessoalmente.</p>

        <h2>3. Google AdSense</h2>
        <p>Utilizamos o Google AdSense para exibir anuncios. O Google pode usar cookies para personalizar anuncios com base no seu historico de navegacao. Voce pode gerenciar as preferencias de anuncios em <strong>adssettings.google.com</strong>.</p>

        <h2>4. Seus direitos (LGPD)</h2>
        <p>Conforme a Lei Geral de Protecao de Dados (Lei 13.709/2018), voce tem direito a: confirmacao da existencia de tratamento, acesso aos dados, correcao de dados incompletos, anonimizacao ou exclusao de dados desnecessarios, portabilidade, eliminacao de dados tratados com consentimento, e revogacao do consentimento.</p>

        <h2>5. Seguranca</h2>
        <p>Nosso site utiliza HTTPS para garantir a seguranca da conexao. Como nao armazenamos dados pessoais, o risco de vazamento de informacoes e minimo.</p>

        <h2>6. Contato</h2>
        <p>Para duvidas sobre esta politica, entre em contato pelo email: contato@desconto.itbooster.com.br</p>
      </div>
    </div>
  )
}
