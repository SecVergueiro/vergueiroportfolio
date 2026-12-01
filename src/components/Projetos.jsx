import { useState } from 'react'
import { DESTAQUES, OUTROS, ESTUDOS } from '../data'
import { useReveal } from '../hooks/useReveal'
import { useLang } from '../context/LangContext'
import { IcoCodigo, IcoDownload, IcoExterno, IcoMais, IcoMenos } from './Icones'
import Modal from './Modal'
import styles from './Projetos.module.css'

// Capa de projeto sem print: uma frase tirada do próprio README do projeto,
// em vez de um print inventado.
const CAPAS_TEXTO = {
}

function Capa({ projeto, lang }) {
  if (projeto.capa) {
    return (
      <img
        src={projeto.capa.src}
        srcSet={projeto.capa.srcSet}
        sizes="(max-width: 900px) 100vw, 560px"
        width={projeto.capa.largura}
        height={projeto.capa.altura}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ objectPosition: projeto.capa.foco, transform: projeto.capa.zoom ? `scale(${projeto.capa.zoom})` : undefined, transformOrigin: projeto.capa.foco }}
      />
    )
  }
  const c = CAPAS_TEXTO[projeto.id]
  return (
    <div className={styles.capaTexto}>
      <span className={styles.capaLinha}>{c?.linha[lang] ?? projeto.titulo}</span>
      <span className={styles.capaSub}>{c?.sub[lang]}</span>
    </div>
  )
}

function Destaque({ projeto, txt, abrir, lang }) {
  const ref = useReveal()
  return (
    <article ref={ref} className={`${styles.card} reveal`} aria-labelledby={`p-${projeto.id}`}>
      <div className={styles.capa}>
        <Capa projeto={projeto} lang={lang} />
      </div>

      <div className={styles.corpo}>
        <p className={styles.contexto}>{projeto.contexto}</p>
        <h3 id={`p-${projeto.id}`} className={styles.titulo}>{projeto.titulo}</h3>
        <p className={styles.resumo}>{projeto.resumo}</p>

        <div className={styles.bloco}>
          <p className={styles.rotulo}>{txt.desafio}</p>
          <p className={styles.desafio}>{projeto.desafio}</p>
        </div>

        {projeto.troca && (
          <div className={styles.bloco}>
            <p className={styles.rotulo}>{txt.troca}</p>
            <p className={styles.desafio}>{projeto.troca}</p>
          </div>
        )}

        <div className={styles.prova}>
          <span className={styles.provaRot}>{txt.prova}</span>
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
          {!projeto.demo && !projeto.repo && <span className={styles.privado}>{txt.privado}</span>}
          <button type="button" className={styles.detalhes} onClick={() => abrir(projeto)} aria-haspopup="dialog">
            {txt.detalhes}<span className={styles.sr}> — {projeto.titulo}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

function Outros({ txt, abrir }) {
  const { t } = useLang()
  const o = t.outros
  const lista = OUTROS.map(proj => ({ ...proj, ...t.projetos_data[proj.id] }))
  return (
    <div className={styles.outros}>
      <h3 className={styles.outrosTitulo}>{o.heading}</h3>
      <p className={styles.outrosIntro}>{o.intro}</p>
      <ul className={styles.outrosLista}>
        {lista.map(proj => (
          <li key={proj.id} className={styles.outro}>
            {proj.capa && (
              <img className={styles.outroImg} src={proj.capa.src} alt="" loading="lazy" decoding="async"
                width={proj.capa.largura} height={proj.capa.altura}
                style={{ objectPosition: proj.capa.foco || 'left top' }} />
            )}
            <div>
              <p className={styles.contexto}>{proj.contexto}</p>
              <p className={styles.outroTitulo}>{proj.titulo}</p>
              <p className={styles.outroResumo}>{proj.resumo}</p>
            </div>
            <div className={styles.outroAcoes}>
              {proj.demo && (
                <a href={proj.demo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                  {txt.demo}<IcoExterno />
                </a>
              )}
              {proj.repo && (
                <a href={proj.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                  <IcoCodigo />{txt.codigo}
                </a>
              )}
              {!proj.demo && !proj.repo && <span className={styles.privado}>{txt.privado}</span>}
              <button type="button" className={styles.detalhes} onClick={() => abrir(proj)} aria-haspopup="dialog">
                {txt.detalhes}<span className={styles.sr}> — {proj.titulo}</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Estudos() {
  const { t } = useLang()
  const e = t.estudos
  const [aberto, setAberto] = useState(false)
  const trilhas = [...new Set(ESTUDOS.map(p => p.trilha))]

  return (
    <div className={styles.estudos}>
      <div className={styles.estudosTopo}>
        <div>
          <p className={styles.estudosLabel}>{e.label}</p>
          <h3 className={styles.estudosTitulo}>{e.heading}</h3>
          <p className={styles.estudosIntro}>{e.intro}</p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => setAberto(v => !v)}
          aria-expanded={aberto} aria-controls="lista-estudos">
          {aberto ? <IcoMenos /> : <IcoMais />}
          {aberto ? e.ocultar : e.mostrar.replace('{n}', ESTUDOS.length)}
        </button>
      </div>

      <div id="lista-estudos" hidden={!aberto} className={styles.trilhas}>
        {trilhas.map(tr => (
          <div key={tr} className={styles.trilha}>
            <p className={styles.trilhaNome}>{tr}</p>
            <ul>
              {ESTUDOS.filter(p => p.trilha === tr).map(p => (
                <li key={p.titulo}>
                  <span>{p.titulo}</span>
                  <span className={styles.estudoLinks}>
                    <a href={p.demo} target="_blank" rel="noopener noreferrer">{e.demo}<span className={styles.sr}> {p.titulo}</span></a>
                    <a href={p.repo} target="_blank" rel="noopener noreferrer">{e.codigo}<span className={styles.sr}> {p.titulo}</span></a>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Projetos() {
  const { t, lang } = useLang()
  const p = t.projetos
  const [modal, setModal] = useState(null)
  const topoRef = useReveal()

  const lista = DESTAQUES.map(proj => ({ ...proj, ...t.projetos_data[proj.id] }))
  const todos = [...lista, ...OUTROS.map(proj => ({ ...proj, ...t.projetos_data[proj.id] }))]
  const aberto = modal ? todos.find(x => x.id === modal.id) : null

  return (
    <section id="projetos" className="sec" aria-labelledby="projetos-titulo">
      <div className="inner">
        <div ref={topoRef} className="reveal">
          <p className="sec-label">{p.label}</p>
          <h2 id="projetos-titulo" className="sec-heading">{p.heading[0]} <span>{p.heading[1]}</span></h2>
          <p className="sec-intro">{p.intro}</p>
        </div>

        <div className={styles.grid}>
          {lista.map(proj => (
            <Destaque key={proj.id} projeto={proj} txt={p} abrir={setModal} lang={lang} />
          ))}
        </div>

        <Outros txt={p} abrir={setModal} />
        <Estudos />
      </div>
      <Modal projeto={aberto} txt={p} onClose={() => setModal(null)} />
    </section>
  )
}
