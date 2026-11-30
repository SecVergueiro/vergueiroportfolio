import { STACK } from '../data'
import { useReveal } from '../hooks/useReveal'
import { useLang } from '../context/LangContext'
import styles from './Stack.module.css'

function Grupo({ titulo, itens, estudo }) {
  const ref = useReveal()
  return (
    <div ref={ref} className={`${styles.grupo} ${estudo ? styles.estudo : ''} reveal`}>
      <h3 className={styles.grupoTitulo}>{titulo}</h3>
      <ul className={styles.itens}>
        {itens.map(it => (
          <li key={it.nome} className={styles.item}>
            {it.icon
              ? <span className="tech-ico" aria-hidden="true"
                  style={{ '--m': `url(/icons/${it.icon}.svg)`, '--c': it.cor }} />
              : <span className={styles.semIcone} aria-hidden="true" />}
            {it.nome}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Stack() {
  const { t } = useLang()
  const s = t.stack
  const topoRef = useReveal()

  return (
    <section id="stack" className="sec" aria-labelledby="stack-titulo">
      <div className="inner">
        <div ref={topoRef} className="reveal">
          <p className="sec-label">{s.label}</p>
          <h2 id="stack-titulo" className="sec-heading">{s.heading[0]}<span>{s.heading[1]}</span></h2>
        </div>
        <div className={styles.grade}>
          {STACK.map(g => <Grupo key={g.grupo} titulo={s.grupos[g.grupo]} itens={g.itens} estudo={g.estudo} />)}
        </div>
      </div>
    </section>
  )
}
