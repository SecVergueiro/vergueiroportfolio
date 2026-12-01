import { useEffect, useRef, useState } from 'react'
import { IcoCodigo, IcoDownload, IcoExterno, IcoFechar, IcoSeta } from './Icones'
import styles from './Modal.module.css'

// <dialog> nativo com showModal(): o navegador cuida de prender o foco, de
// fechar no Esc e de devolver o foco ao botão que abriu.
export default function Modal({ projeto, txt, onClose }) {
  const ref = useRef(null)
  const [idx, setIdx] = useState(0)
  const imagens = projeto?.imagens ?? []
  const multi = imagens.length > 1

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (projeto && !d.open) { setIdx(0); d.showModal() }
    if (!projeto && d.open) d.close()
  }, [projeto])

  useEffect(() => {
    const d = ref.current
    if (!d) return
    const aoFechar = () => onClose()
    d.addEventListener('close', aoFechar)
    return () => d.removeEventListener('close', aoFechar)
  }, [onClose])

  const mudar = (passo) => setIdx(i => (i + passo + imagens.length) % imagens.length)

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="modal-titulo"
      onClick={e => { if (e.target === ref.current) ref.current.close() }}
      onKeyDown={e => {
        if (!multi) return
        if (e.key === 'ArrowRight') mudar(1)
        if (e.key === 'ArrowLeft') mudar(-1)
      }}
    >
      {projeto && (
        <div className={styles.box}>
          <button className={styles.fechar} onClick={() => ref.current.close()} aria-label={txt.fechar} autoFocus>
            <IcoFechar />
          </button>

          {imagens.length > 0 && (
            <div className={styles.galeria}>
              <img
                src={imagens[idx].src}
                srcSet={imagens[idx].srcSet}
                sizes={imagens[idx].retrato ? '300px' : '(max-width: 900px) 100vw, 880px'}
                className={imagens[idx].retrato ? styles.retrato : undefined}
                alt={`${projeto.titulo}, ${txt.imagem} ${idx + 1} ${txt.de} ${imagens.length}`}
              />
              {multi && (
                <div className={styles.controles}>
                  <button onClick={() => mudar(-1)} aria-label={txt.anterior}><IcoSeta dir="esq" /></button>
                  <span aria-live="polite">{idx + 1} / {imagens.length}</span>
                  <button onClick={() => mudar(1)} aria-label={txt.proxima}><IcoSeta /></button>
                </div>
              )}
            </div>
          )}

          <div className={`${styles.corpo} ${imagens.length ? '' : styles.semGaleria}`}>
            <p className={styles.contexto}>{projeto.contexto}</p>
            <h3 id="modal-titulo" className={styles.titulo}>{projeto.titulo}</h3>
            <p className={styles.resumo}>{projeto.resumo}</p>

            <div className={styles.colunas}>
              <div>
                <p className={styles.rotulo}>{txt.desafio}</p>
                <p>{projeto.desafio}</p>
              </div>
              <div>
                <p className={styles.rotulo}>{txt.solucao}</p>
                <p>{projeto.solucao}</p>
              </div>
            </div>

            {projeto.troca && (
              <div className={styles.troca}>
                <p className={styles.rotulo}>{txt.troca}</p>
                <p>{projeto.troca}</p>
              </div>
            )}

            <div className={styles.prova}>
              <span>{txt.prova}</span>
              <p>{projeto.prova}</p>
              {projeto.testes && (
                <a href={projeto.testes} target="_blank" rel="noopener noreferrer" className={styles.provaLink}>
                  {txt.verTestes}<IcoExterno />
                </a>
              )}
              {projeto.ci && (
                <a href={projeto.ci} target="_blank" rel="noopener noreferrer" className={styles.provaLink}>
                  {txt.verCI}<IcoExterno />
                </a>
              )}
            </div>

            <ul className={styles.chips} aria-label={txt.tecnologias}>
              {projeto.tecnologias.map(t => <li key={t} className="chip">{t}</li>)}
            </ul>

            <div className={styles.acoes}>
              {projeto.demo && (
                <a href={projeto.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                  {txt.demo}<IcoExterno />
                </a>
              )}
              {projeto.apk && (
                <a href={projeto.apk} className="btn btn-primary btn-sm" download>
                  <IcoDownload />{txt.apk}
                </a>
              )}
              {projeto.repo && (
                <a href={projeto.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                  <IcoCodigo />{txt.codigo}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
