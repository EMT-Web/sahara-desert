'use client'

import { useEffect } from 'react'

const GA_ID = 'G-PPVZW7BWLB'
const EVENTS = ['pointerdown', 'keydown', 'scroll', 'touchstart']

// Loads gtag.js on the visitor's first interaction instead of during page
// load: the script alone cost ~400 ms of main-thread blocking on mobile, the
// biggest hit to the Lighthouse performance score. Skipped entirely when the
// visitor chose "Decline" in <CookieConsent />. window.gtag is defined up
// front, so calls made before the script arrives (e.g. ContactForm's
// generate_lead event) queue in dataLayer and are sent once it loads.
export default function GoogleAnalytics() {
  useEffect(() => {
    let consent = null
    try { consent = localStorage.getItem('cookie-consent') } catch {}
    if (consent === 'declined') return

    window.dataLayer = window.dataLayer || []
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments) }

    let loaded = false
    const load = () => {
      if (loaded) return
      loaded = true
      EVENTS.forEach((e) => window.removeEventListener(e, load))
      window.gtag('js', new Date())
      window.gtag('config', GA_ID)
      const s = document.createElement('script')
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
      s.async = true
      document.head.appendChild(s)
    }

    EVENTS.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }))
    return () => EVENTS.forEach((e) => window.removeEventListener(e, load))
  }, [])

  return null
}
