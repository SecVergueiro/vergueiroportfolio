import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../data/translations'

const LangContext = createContext(null)

// O idioma escolhido fica na URL (?lang=en) para o link compartilhado abrir
// no mesmo idioma, e no <html lang> para leitor de tela pronunciar certo.
function idiomaInicial() {
  if (typeof window === 'undefined') return 'pt'
  return new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'pt'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(idiomaInicial)

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR'
    document.title = translations[lang].meta.titulo
    const url = new URL(window.location.href)
    if (lang === 'en') url.searchParams.set('lang', 'en')
    else url.searchParams.delete('lang')
    window.history.replaceState(null, '', url)
  }, [lang])

  const toggle = () => setLang(l => (l === 'pt' ? 'en' : 'pt'))
  const t = translations[lang]

  return (
    <LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
