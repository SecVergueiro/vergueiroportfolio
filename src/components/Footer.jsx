import { useLang } from '../context/LangContext'
import styles from './Footer.module.css'

export default function Footer() {
  const { t } = useLang()
  const f = t.footer
  return (
    <footer className={styles.footer}>
      <span className={styles.marca} aria-hidden="true">I<b>V</b></span>
      <p>© {new Date().getFullYear()} <span className={styles.nome}>Isaque Vergueiro</span>. {f.direitos}</p>
    </footer>
  )
}
