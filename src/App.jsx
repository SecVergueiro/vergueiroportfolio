import Nav         from './components/Nav'
import Hero        from './components/Hero'
import Projetos    from './components/Projetos'
import Experiencia from './components/Experiencia'
import Stack       from './components/Stack'
import Formacao    from './components/Formacao'
import Contato     from './components/Contato'
import Footer      from './components/Footer'

// Ordem pensada para quem recruta: quem é (topo), onde trabalhou e o que
// entregou (experiência), o que construiu sozinho (projetos), com o quê
// (stack), formação e como falar com ele.
export default function App() {
  return (
    <>
      <div className="fundo" aria-hidden="true" />
      <a href="#experiencia" className="pular">Pular para o conteúdo</a>
      <Nav />
      <main>
        <Hero />
        <Experiencia />
        <Projetos />
        <Stack />
        <Formacao />
        <Contato />
      </main>
      <Footer />
    </>
  )
}
