import { useReveal } from '../hooks/useReveal'
import { useLang } from '../context/LangContext'
import EstudoCaso from './EstudoCaso'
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
        {e.tags?.length > 0 && (
          <ul className={styles.tags}>
            {e.tags.map(t => <li key={t} className="chip">{t}</li>)}
          </ul>
        )}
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
          <Item e={x.itens[0]} />
          <li className={styles.casoItem}><EstudoCaso /></li>
          {x.fora.map(f => (
            <li key={f.empresa} className={`${styles.item} ${styles.fora}`}>
              <p className={styles.periodo}>{f.periodo}</p>
              <div>
                <p className={styles.foraRot}>{x.outras}</p>
                <p className={styles.foraTexto}>{f.cargo} · {f.empresa}</p>
              </div>
            </li>
          ))}
          {x.itens.slice(1).map(e => <Item key={e.empresa} e={e} />)}
        </ol>
      </div>
    </section>
  )
}
