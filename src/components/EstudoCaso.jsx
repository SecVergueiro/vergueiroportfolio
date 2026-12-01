import { useReveal } from '../hooks/useReveal'
import { useLang } from '../context/LangContext'
import styles from './EstudoCaso.module.css'

// Estudo de caso do trabalho no estágio. Só fatos aprovados pelo Isaque
// (LinkedIn/perfil.md): código e dados são da empresa e não aparecem aqui.
export default function EstudoCaso() {
  const { t } = useLang()
  const c = t.estudoCaso
  const ref = useReveal()

  return (
    <article ref={ref} className={`${styles.caso} reveal`} aria-labelledby="caso-titulo">
      <p className={styles.rotulo}>{c.rotulo}</p>
      <h3 id="caso-titulo" className={styles.titulo}>{c.titulo}</h3>
      <p className={styles.contexto}>{c.contexto}</p>

      <dl className={styles.numeros}>
        {c.numeros.map(n => (
          <div key={n.rot}>
            <dt>{n.rot}</dt>
            <dd>{n.val}</dd>
          </div>
        ))}
      </dl>

      <ol className={styles.fluxo} aria-label={c.fluxoRotulo}>
        {c.fluxo.map((passo, i) => (
          <li key={passo.titulo}>
            <span className={styles.passoNum} aria-hidden="true">{i + 1}</span>
            <strong>{passo.titulo}</strong>
            <span>{passo.sub}</span>
          </li>
        ))}
      </ol>

      <div className={styles.texto}>
        <div>
          <p className={styles.mini}>{c.problemaRot}</p>
          <p>{c.problema}</p>
        </div>
        <div>
          <p className={styles.mini}>{c.construiRot}</p>
          <p>{c.construi}</p>
        </div>
      </div>
      <p className={styles.privado}>{c.privado}</p>
    </article>
  )
}
