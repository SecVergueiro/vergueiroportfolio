import { useLang } from '../context/LangContext'
import { LINKS } from '../data'
import { IcoDownload, IcoGitHub, IcoLinkedIn } from './Icones'
import styles from './Hero.module.css'

export default function Hero() {
  const { t } = useLang()
  const h = t.hero

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-nome">
      <div className={styles.inner}>
        <div className={styles.texto}>
          <div className={styles.topo}>
            <picture className={styles.avatar}>
              <img src="/img/opt/foto-400.webp" alt="" width="400" height="414" />
            </picture>
            <p className={styles.selo}><span className={styles.ponto} aria-hidden="true" />{h.selo}</p>
          </div>

          <h1 id="hero-nome" className={styles.nome}>
            <span className={styles.n1}>Isaque</span>
            <span className={styles.n2} data-text="Vergueiro">Vergueiro</span>
          </h1>

          <p className={styles.papel}>{h.papel}</p>
          <p className={styles.frase}>{h.frase}</p>

          <div className={styles.acoes}>
            <a href="#projetos" className="btn btn-primary">{h.verProjetos}</a>
            <a href={LINKS.cv} download="Curriculo-Isaque-Vergueiro.pdf" className="btn btn-ghost">
              <IcoDownload />{h.baixarCV} <small>{h.cvDica}</small>
            </a>
            <div className={styles.redes}>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <IcoLinkedIn />
              </a>
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <IcoGitHub />
              </a>
            </div>
          </div>

          <dl className={styles.fatos}>
            {h.fatos.map(f => (
              <div key={f.rot}>
                <dt>{f.rot}</dt>
                <dd>{f.val}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className={styles.foto}>
          <span className={styles.risco} aria-hidden="true" />
          <img
            src="/img/opt/foto-400.webp"
            srcSet="/img/opt/foto-400.webp 400w, /img/opt/foto-720.webp 720w"
            sizes="(max-width: 900px) 220px, 360px"
            alt={h.fotoAlt}
            width="720" height="745"
            fetchPriority="high"
          />
          <span className={styles.cantoA} aria-hidden="true" />
          <span className={styles.cantoB} aria-hidden="true" />
        </figure>
      </div>
    </section>
  )
}
