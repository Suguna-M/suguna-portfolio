import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { profile } from '../data/portfolio'

export default function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['45%', '0%'])
  const year = new Date().getFullYear()

  return (
    <footer className="footer" ref={ref}>
      <div className="container footer__top">
        <span>
          © {year} {profile.name} {profile.surname}
        </span>
        <span className="footer__made">Designed &amp; built in {profile.city} with React &amp; Motion</span>
        <a href="#top" className="footer__top-link">
          Back to top ↑
        </a>
      </div>
      <div className="footer__mark-wrap" aria-hidden="true">
        <motion.div className="footer__mark" style={{ y }}>
          Suguna<span className="is-italic">.</span>
        </motion.div>
      </div>
    </footer>
  )
}
