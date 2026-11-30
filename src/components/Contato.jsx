import { useLang } from '../context/LangContext'
import { useReveal } from '../hooks/useReveal'
import { LINKS } from '../data'
import { IcoEmail, IcoGitHub, IcoLinkedIn, IcoWhatsApp } from './Icones'
import styles from './Contato.module.css'

const CANAIS = [
  { href: `mailto:${LINKS.email}`, label: LINKS.email,                       icon: <IcoEmail />,    nome: 'E-mail' },
  { href: LINKS.linkedin,          label: 'linkedin.com/in/isaquevergueiro', icon: <IcoLinkedIn />, nome: 'LinkedIn' },
  { href: LINKS.github,            label: 'github.com/SecVergueiro',         icon: <IcoGitHub />,   nome: 'GitHub' },
  { href: `https://wa.me/${LINKS.whatsapp}`, label: LINKS.telefone,          icon: <IcoWhatsApp />, nome: 'WhatsApp' },
]

export default function Contato() {
  const { t } = useLang()
  const c = t.contato
  const esqRef = useReveal()
  const formRef = useReveal()

  function enviar(e) {
    e.preventDefault()
    const nome = e.target.nome.value.trim()
    const msg = e.target.mensagem.value.trim()
    const texto = `${c.saudacao} ${nome}.\n\n${msg}`
    window.open(`https://wa.me/${LINKS.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener')
  }

  return (
    <section id="contato" className="sec" aria-labelledby="contato-titulo">
      <div className={`inner ${styles.grid}`}>
        <div ref={esqRef} className="reveal">
          <p className="sec-label">{c.label}</p>
          <h2 id="contato-titulo" className="sec-heading">{c.heading[0]} <span>{c.heading[1]}</span></h2>
          <p className={styles.desc}>{c.desc}</p>

          <ul className={styles.canais}>
            {CANAIS.map(l => (
              <li key={l.nome}>
                <a href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                  <span className={styles.ico}>{l.icon}</span>
                  <span className={styles.canalNome}>{l.nome}</span>
                  <span className={styles.canalValor}>{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form ref={formRef} className={`reveal ${styles.form}`} onSubmit={enviar}>
          <label className={styles.label} htmlFor="ct-nome">{c.nomeLabel}</label>
          <input className={styles.input} type="text" id="ct-nome" name="nome"
            placeholder={c.nomePlaceholder} autoComplete="name" required />
          <label className={styles.label} htmlFor="ct-msg">{c.msgLabel}</label>
          <textarea className={styles.input} id="ct-msg" name="mensagem" rows={5}
            placeholder={c.msgPlaceholder} required />
          <button type="submit" className="btn btn-primary">
            <IcoWhatsApp />{c.enviar}
          </button>
        </form>
      </div>
    </section>
  )
}
