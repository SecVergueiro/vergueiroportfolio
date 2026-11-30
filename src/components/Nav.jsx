import { useEffect, useState } from 'react'
import { useLang } from '../context/LangContext'
import { LINKS } from '../data'
import { IcoDownload } from './Icones'
import styles from './Nav.module.css'

export default function Nav() {
  const { lang, toggle, t } = useLang()
  const nav = t.nav
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)

  const ITENS = [
    { href: '#experiencia', label: nav.experiencia },
    { href: '#projetos',    label: nav.projetos },
    { href: '#stack',       label: nav.stack },
    { href: '#formacao',    label: nav.formacao },
    { href: '#contato',     label: nav.contato },
  ]

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 8)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  // Esc fecha o menu do celular e devolve a página.
  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e) => { if (e.key === 'Escape') setAberto(false) }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [aberto])

  return (
    <header className={`${styles.nav} ${rolou ? styles.rolou : ''}`}>
      <a href="#inicio" className={styles.brand} aria-label={`Isaque Vergueiro, ${nav.inicio}`}>
        I<span>V</span>
      </a>

      <nav aria-label={lang === 'pt' ? 'Seções' : 'Sections'}>
        <ul className={styles.links}>
          {ITENS.map(l => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
      </nav>

      <div className={styles.direita}>
        <button className={styles.lang} onClick={toggle} aria-label={nav.idioma}>
          <span aria-hidden="true" className={lang === 'pt' ? styles.on : ''}>PT</span>
          <span aria-hidden="true" className={styles.barra}>/</span>
          <span aria-hidden="true" className={lang === 'en' ? styles.on : ''}>EN</span>
        </button>

        <a href={LINKS.cv} download="Curriculo-Isaque-Vergueiro.pdf" className={`btn btn-primary btn-sm ${styles.cv}`}>
          <IcoDownload />{nav.cv}
        </a>

        <button
          className={styles.hamburger}
          onClick={() => setAberto(v => !v)}
          aria-label={aberto ? nav.menuFechar : nav.menuAbrir}
          aria-expanded={aberto}
          aria-controls="menu-celular"
        >
          <span className={aberto ? styles.x1 : ''} />
          <span className={aberto ? styles.x2 : ''} />
        </button>
      </div>

      <div id="menu-celular" className={`${styles.mobile} ${aberto ? styles.mobileAberto : ''}`} hidden={!aberto}>
        {ITENS.map(l => (
          <a key={l.href} href={l.href} onClick={() => setAberto(false)}>{l.label}</a>
        ))}
      </div>
    </header>
  )
}
