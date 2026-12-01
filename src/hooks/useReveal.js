import { useEffect, useRef } from 'react'

// Entrada suave ao rolar. O elemento só é escondido (classe `pre`) depois que
// o JS roda e se estiver abaixo da dobra; o que já está na tela, ou quem pediu
// menos movimento, vê o conteúdo direto.
export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduz || el.getBoundingClientRect().top < window.innerHeight) return

    el.classList.add('pre')
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove('pre')
          obs.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    obs.observe(el)
    // Rede de segurança: depois de 2,5 s tudo aparece, mesmo sem o observer.
    const garantia = setTimeout(() => el.classList.remove('pre'), 2500)
    return () => { obs.disconnect(); clearTimeout(garantia) }
  }, [])

  return ref
}
