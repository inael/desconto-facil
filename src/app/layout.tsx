import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

const SITE_URL = 'https://desconto.itbooster.com.br'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#22c55e',
}

export const metadata: Metadata = {
  title: { default: 'DescontoFacil - Calculadoras de Compras Online Gratis', template: '%s | DescontoFacil' },
  description: 'Calculadoras de compras online e gratuitas: desconto, dividir conta, markup, margem de lucro, comparador de precos e parcelamento. Sem cadastro.',
  keywords: ['calcular desconto', 'dividir conta', 'calculadora markup', 'margem de lucro', 'comparador de precos', 'simulador parcelamento', 'calculadora de desconto online'],
  authors: [{ name: 'DescontoFacil' }],
  creator: 'DescontoFacil',
  openGraph: { type: 'website', locale: 'pt_BR', url: SITE_URL, siteName: 'DescontoFacil', title: 'DescontoFacil - Calculadoras de Compras Online Gratis', description: 'Calcule descontos, divida contas, compare precos e simule parcelamentos. Gratis e sem cadastro.' },
  twitter: { card: 'summary_large_image', title: 'DescontoFacil - Calculadoras de Compras Online Gratis', description: 'Calculadoras de compras online e gratuitas. Sem cadastro.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  alternates: { canonical: SITE_URL, languages: { 'pt-BR': SITE_URL } },
  metadataBase: new URL(SITE_URL),
  appleWebApp: { capable: true, title: 'DescontoFacil', statusBarStyle: 'default' },
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: 'DescontoFacil', url: SITE_URL, description: 'Calculadoras de compras online e gratuitas para brasileiros.' }

  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411" crossOrigin="anonymous" />
        <meta name="google-site-verification" content="g2j9tWloBrGZ-oCb6MY8FrrmECMt99GC-n6wikiCKHE" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PWWWYZNG3G" />
        <script dangerouslySetInnerHTML={{ __html: 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-PWWWYZNG3G");' }} />
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className="font-sans bg-white">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
