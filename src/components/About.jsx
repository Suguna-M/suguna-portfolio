import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useScroll, useTransform } from 'motion/react'
import { education, profile } from '../data/portfolio'
import { Reveal, SectionLabel } from './Primitives'

function ScrollWord({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1])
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
  const portraitRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: portraitRef, offset: ['start end', 'end start'] })
  const letterY = useTransform(scrollYProgress, [0, 1], ['-18%', '18%'])
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-30, 60])

  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionLabel index="01" label="About" />

        <div className="about__grid">
          <Reveal className="about__portrait" y={40}>
            <div className="portrait" ref={portraitRef}>
              <motion.svg className="portrait__ring" viewBox="0 0 200 200" style={{ rotate: ringRotate }} aria-hidden="true">
                <defs>
                  <path id="ring-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text>
                  <textPath href="#ring-path">{profile.ring}</textPath>
                </text>
              </motion.svg>
              <motion.span className="portrait__letter" style={{ y: letterY }} aria-hidden="true">
                S
              </motion.span>
              <div className="portrait__caption">
                <span>Based in {profile.location}</span>
                <span>Working worldwide</span>
              </div>
            </div>
          </Reveal>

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
