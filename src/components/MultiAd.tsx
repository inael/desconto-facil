'use client'

import { useEffect, useRef, useState } from 'react'

type AdPosition = 'top' | 'middle' | 'sidebar' | 'bottom' | 'in-article'

interface MultiAdProps {
  position: AdPosition
  className?: string
}

const ADSENSE_CLIENT = 'ca-pub-6549371812887411'
const ADSENSE_SLOTS: Record<AdPosition, string> = {
  top: '1982393284',
  middle: '1982393284',
  bottom: '1982393284',
  sidebar: '7043148278',
  'in-article': '1982393284',
}

const SIZES: Record<AdPosition, { w: number; h: number }> = {
  top: { w: 728, h: 90 },
  bottom: { w: 728, h: 90 },
  middle: { w: 336, h: 280 },
  sidebar: { w: 300, h: 250 },
  'in-article': { w: 336, h: 280 },
}

export default function MultiAd({ position, className = '' }: MultiAdProps) {
  const adRef = useRef<HTMLDivElement>(null)
  const [adLoaded, setAdLoaded] = useState(false)

  useEffect(() => {
    if (!adRef.current) return
    try {
      const ins = document.createElement('ins')
      ins.className = 'adsbygoogle'
      ins.style.display = 'block'
      ins.style.width = '100%'
      ins.setAttribute('data-ad-client', ADSENSE_CLIENT)
      ins.setAttribute('data-ad-slot', ADSENSE_SLOTS[position])
      ins.setAttribute('data-ad-format', 'auto')
      ins.setAttribute('data-full-width-responsive', 'true')
      adRef.current.appendChild(ins)

      if (!document.querySelector('script[src*="adsbygoogle"]')) {
        const s = document.createElement('script')
        s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`
        s.async = true
        s.crossOrigin = 'anonymous'
        document.head.appendChild(s)
        s.onload = () => {
          try { (window as any).adsbygoogle = (window as any).adsbygoogle || []; (window as any).adsbygoogle.push({}); setAdLoaded(true) } catch {}
        }
      } else {
        try { (window as any).adsbygoogle = (window as any).adsbygoogle || []; (window as any).adsbygoogle.push({}); setAdLoaded(true) } catch {}
      }
    } catch {}
    return () => { if (adRef.current) adRef.current.innerHTML = '' }
  }, [position])

  const { w, h } = SIZES[position]
  return (
    <div className={`ad-slot ad-${position} flex items-center justify-center mx-auto my-4 ${className}`} style={{ maxWidth: w, minHeight: h / 3 }} aria-hidden="true">
      <div ref={adRef} className="w-full" style={{ minHeight: h / 3 }} />
    </div>
  )
}
