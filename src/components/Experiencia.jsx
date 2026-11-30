import { useReveal } from '../hooks/useReveal'
import { useLang } from '../context/LangContext'
import styles from './Experiencia.module.css'

function Item({ e }) {
  const ref = useReveal()
  return (
    <li ref={ref} className={`${styles.item} reveal`}>
      <p className={styles.periodo}>{e.periodo}</p>
      <div>
        <h3 className={styles.cargo}>{e.cargo}</h3>
        <p className={styles.empresa}>{e.empresa}</p>
        <ul className={styles.pontos}>
          {e.pontos.map(p => <li key={p}>{p}</li>)}
        </ul>
      </div>
    </li>
  )
}

export default function Experiencia() {
  const { t } = useLang()
  const x = t.experiencia
  const topoRef = useReveal()

  return (
    <section id="experiencia" className={`sec ${styles.exp}`} aria-labelledby="exp-titulo">
      <div className="inner">
        <div ref={topoRef} className="reveal">
          <p className="sec-label">{x.label}</p>
          <h2 id="exp-titulo" className="sec-heading">{x.heading[0]}<span>{x.heading[1]}</span></h2>
        </div>

        <ol className={styles.linha}>
          {x.itens.map(e => <Item key={e.empresa} e={e} />)}
        </ol>

        <div className={styles.fora}>
          <p className={styles.foraRot}>{x.outras}</p>
          {x.fora.map(f => (
            <p key={f.empresa} className={styles.foraItem}>
              <span className={styles.foraPeriodo}>{f.periodo}</span>
              <span>{f.cargo} · {f.empresa}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
