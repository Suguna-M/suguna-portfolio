import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { certificates, projects } from '../data/portfolio'
import { ease } from '../lib/motion'
import { ArrowIcon, Reveal, SectionLabel, SplitHeading } from './Primitives'
import ProjectArt from './ProjectArt'
import CaseStudy from './CaseStudy'

function ProjectCard({ project, isOpen, onOpen, onHover, cursor }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const artY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    ref.current.style.setProperty('--my', `${e.clientY - rect.top}px`)
    cursor.x.set(e.clientX)
    cursor.y.set(e.clientY)
  }

  return (
    <motion.article
      ref={ref}
      className="project"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease }}
      onPointerMove={handleMove}
      onPointerEnter={() => onHover(true)}
      onPointerLeave={() => onHover(false)}
    >
      {isOpen ? (
        <div className={`art art--${project.tone} art--placeholder`} />
      ) : (
        <motion.div layoutId={`art-${project.id}`} className={`art art--${project.tone}`} style={{ borderRadius: 18 }}>
          <motion.div className="art__parallax" style={{ y: artY }}>
            <ProjectArt id={project.id} />
          </motion.div>
          <span className="art__index tabular">{project.index}</span>
        </motion.div>
      )}

      <div className="project__meta">
        <div className="project__row">
          <span className="project__badge">{project.badge}</span>
          <span className="project__year tabular">{project.index}</span>
        </div>
        <h3 className="project__title">{project.title}</h3>
        <p className="project__kind">{project.kind}</p>
        <p className="project__summary">{project.summary}</p>
        <ul className="project__highlights">
          {project.outcome.map((item) => (
            <li key={item.value}>
              <span className="project__hl-val">{item.value}</span>
              <span className="project__hl-lbl">{item.label}</span>
            </li>
          ))}
        </ul>
        <ul className="tags">
          {project.stack.map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>
        <span className="project__cta">
          Read case study <ArrowIcon />
        </span>
      </div>

      <button type="button" className="project__hit" onClick={() => onOpen(project)} aria-label={`Open case study: ${project.title}, ${project.kind}`} />
    </motion.article>
  )
}

function Certificate({ cert, i }) {
  return (
    <Reveal className="cert" delay={i * 0.1}>
      <div className="cert__seal" aria-hidden="true">
        <svg viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="27" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="2 4" />
          <circle cx="32" cy="32" r="19" fill="none" stroke="currentColor" />
          <path d="M24.5 32.5l5 5 10-11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="cert__body">
        <span className="eyebrow eyebrow--muted">Certification · {cert.issuer}</span>
        <h3 className="cert__title">{cert.title}</h3>
        <p className="cert__detail">{cert.detail}</p>
      </div>
      <ul className="tags cert__tags">
        {cert.topics.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 350, damping: 32, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 350, damping: 32, mass: 0.6 })

  const close = useCallback(() => setSelected(null), [])
  const open = useCallback((p) => {
    setHovering(false)
    setSelected(p)
  }, [])

  return (
    <section className="section work" id="work">
      <div className="container">
        <SectionLabel index="02" label="Selected work" />
        <div className="section-head">
          <SplitHeading className="section-title" text="Built end to end, from API to interface." italic={['interface']} />
          <Reveal as="p" className="section-head__aside" delay={0.2}>
            Projects where I owned the whole stack — database, secure APIs and the React front end. Click the project to read the full case study.
          </Reveal>
        </div>

        <div className="projects">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} isOpen={selected?.id === p.id} onOpen={open} onHover={setHovering} cursor={{ x, y }} />
          ))}
        </div>

        <div className="certs">
          {certificates.map((c, i) => (
            <Certificate key={c.title} cert={c} i={i} />
          ))}
        </div>
      </div>

      <motion.div
        className="cursor-pill"
        style={{ x: sx, y: sy }}
        animate={{ scale: hovering && !selected ? 1 : 0, opacity: hovering && !selected ? 1 : 0 }}
        transition={{ duration: 0.3, ease }}
        aria-hidden="true"
      >
        View
        <ArrowIcon size={12} />
      </motion.div>

      <AnimatePresence>{selected && <CaseStudy key={selected.id} project={selected} onClose={close} />}</AnimatePresence>
    </section>
  )
}
