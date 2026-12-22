import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'motion/react'
import { education, profile } from '../data/portfolio'
import { Reveal, SectionLabel } from './Primitives'

function ScrollWord({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <span className="scroll-word">
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </span>
  )
}

/** Paragraph that "ink-fills" word by word as you scroll. */
function ScrollStatement({ text }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  const words = text.split(' ')
  return (
    <p className="about__statement" ref={ref} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <ScrollWord key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
          </ScrollWord>
        ))}
      </span>
    </p>
  )
}

function Counter({ value, suffix, decimals = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })

  useEffect(() => {
    if (!inView || !ref.current) return
    const node = ref.current
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = `${v.toFixed(decimals)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, value, suffix, decimals])

  return (
    <span ref={ref} className="stat__value tabular">
      {(0).toFixed(decimals)}
      {suffix}
    </span>
  )
}

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionLabel index="01" label="About" />

        <div className="about__grid">
          {/* Open, unboxed studio landing floor where the roaming 3D companion pauses on desktop */}
          <div className="about__open-floor" aria-hidden="true">
            <div className="about__floor-glow" />
            <div className="about__floor-mark">
              <span className="about__floor-ring" />
              <span className="about__floor-caption">3D Guide · Scroll to roam · Click to greet</span>
            </div>
          </div>

          <div className="about__body">
            <ScrollStatement text={profile.statement} />

            <div className="about__copy">
              {profile.about.map((p, i) => (
                <Reveal as="p" key={i} delay={i * 0.1}>
                  {p}
                </Reveal>
              ))}
            </div>

            <dl className="stats">
              {profile.stats.map((s, i) => (
                <Reveal className="stat" key={s.label} delay={i * 0.12}>
                  <dt className="stat__label">{s.label}</dt>
                  <dd>
                    <Counter value={s.value} suffix={s.suffix} decimals={s.decimals} />
                  </dd>
                </Reveal>
              ))}
            </dl>

            <div className="journey">
              <Reveal as="h3" className="journey__title" y={12}>
                Education
              </Reveal>
              <ol className="journey__list">
                {education.map((e, i) => (
                  <Reveal as="li" className="journey__item" key={e.title} delay={i * 0.08}>
                    <span className="journey__years tabular">{e.years}</span>
                    <div className="journey__main">
                      <span className="journey__degree">{e.title}</span>
                      <span className="journey__place">{e.place}</span>
                    </div>
                    <span className="journey__score tabular">{e.score}</span>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
