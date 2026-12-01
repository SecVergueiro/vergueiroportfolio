import { useReveal } from '../hooks/useReveal'
import { useLang } from '../context/LangContext'
import styles from './Formacao.module.css'

export default function Formacao() {
  const { t } = useLang()
  const f = t.formacao
  const topoRef = useReveal()
  const corpoRef = useReveal()

  return (
    <section id="formacao" className="sec" aria-labelledby="formacao-titulo">
      <div className="inner">
        <div ref={topoRef} className="reveal">
          <p className="sec-label">{f.label}</p>
          <h2 id="formacao-titulo" className="sec-heading">{f.heading[0]}<span>{f.heading[1]}</span></h2>
        </div>

        <div ref={corpoRef} className={`${styles.grade} reveal`}>
          {f.cursos.map(c => (
            <div key={c.titulo} className={styles.curso}>
              <p className={styles.quando}>{c.quando}</p>
              <h3 className={styles.titulo}>{c.titulo}</h3>
              <p className={styles.local}>{c.local}</p>
            </div>
          ))}

          <div className={styles.lado}>
            <h3 className={styles.rot}>{f.extrasTitulo}</h3>
            <ul className={styles.extras}>
              {f.extras.map(x => <li key={x}>{x}</li>)}
            </ul>
            <h3 className={styles.rot}>{f.idiomasTitulo}</h3>
            <p className={styles.idiomas}>{f.idiomas}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
