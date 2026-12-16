import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { ease } from '../lib/motion'
import { ArrowIcon } from './Primitives'
import ProjectArt from './ProjectArt'

export default function CaseStudy({ project, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const focusables = panelRef.current.querySelectorAll('a[href], button:not([disabled])')
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previous?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  return (
    <motion.div
      className="case"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, delay: 0.1 } }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        className="case__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`case-${project.id}-title`}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        <div className="case__head">
          <span className="eyebrow eyebrow--muted">
            {project.index} / {project.kind}
          </span>
          <button ref={closeRef} type="button" className="case__close" onClick={onClose} aria-label="Close case study">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <motion.div layoutId={`art-${project.id}`} className={`art art--${project.tone} case__art`} style={{ borderRadius: 18 }}>
          <ProjectArt id={project.id} />
        </motion.div>

        <div className="case__body">
          <div className="case__title-row">
            <h3 id={`case-${project.id}-title`} className="case__title">
              {project.title}
            </h3>
            <dl className="case__facts">
              {project.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="case__summary">{project.summary}</p>

          <div className="case__cols">
            <div>
              <h4 className="case__h">The challenge</h4>
              <p>{project.challenge}</p>
            </div>
            <div>
              <h4 className="case__h">The approach</h4>
              <p>{project.approach}</p>
            </div>
          </div>

          <h4 className="case__h">Outcome</h4>
          <ul className="case__outcomes">
            {project.outcome.map((o, i) => (
              <motion.li
                key={o.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease, delay: 0.35 + i * 0.08 }}
              >
                <span className="case__metric tabular">{o.value}</span>
                <span className="case__metric-label">{o.label}</span>
              </motion.li>
            ))}
          </ul>

          <div className="case__foot">
            <ul className="tags">
              {project.stack.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>
            <a className="btn btn--solid" href={project.link} target="_blank" rel="noreferrer">
              {project.linkLabel} <ArrowIcon />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
