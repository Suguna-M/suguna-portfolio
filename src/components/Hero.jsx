import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { profile } from '../data/portfolio'
import { ease } from '../lib/motion'
import { ArrowIcon } from './Primitives'
import sugunaImg from '../assets/suguna.jpg'

// Pre-compute a running word index so the stagger flows across lines.
const lines = profile.heroLine.reduce((acc, line) => {
  const start = acc.length ? acc[acc.length - 1].end : 0
  const words = line.split(' ')
  acc.push({ line, words, start, end: start + words.length })
  return acc
}, [])

const BASE_DELAY = 0.3

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0])
  const photoFrameY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const photoImgY = useTransform(scrollYProgress, [0, 1], ['-5%', '8%'])
  const orbA = useTransform(scrollYProgress, [0, 1], ['0%', '55%'])
  const orbB = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  const footY = useTransform(scrollYProgress, [0, 1], ['0%', '45%'])

  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero__backdrop" aria-hidden="true">
        <motion.div className="hero__orb hero__orb--sage" style={{ y: orbA }} />
        <motion.div className="hero__orb hero__orb--clay" style={{ y: orbB }} />
        <div className="hero__guides">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="hero__inner">
        <motion.div
          className="hero__top"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.12 }}
        >
          <span className="eyebrow">
            {profile.name} {profile.surname} — {profile.role}
          </span>
          <span className="eyebrow eyebrow--muted tabular">{profile.coords}</span>
        </motion.div>

        <div className="hero__stage">
          <motion.h1 className="hero__title" style={{ y: titleY, opacity: titleOpacity }} aria-label={profile.heroLine.join(' ')}>
            {lines.map(({ line, words, start }) => (
              <span className="hero__line" key={line} aria-hidden="true">
                {words.map((word, wi) => (
                  <span className="word-mask" key={`${word}-${wi}`}>
                    <motion.span
                      className={word === profile.heroItalic ? 'word is-italic' : 'word'}
                      initial={{ y: '115%', rotate: 6 }}
                      animate={{ y: '0%', rotate: 0 }}
                      transition={{ duration: 1.2, ease, delay: BASE_DELAY + (start + wi) * 0.07 }}
                    >
                      {word}
                    </motion.span>
                    {wi < words.length - 1 ? ' ' : ''}
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.figure
            className="hero__portrait"
            style={{ y: photoFrameY }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.45 }}
          >
            <motion.div
              className="hero__portrait-frame"
              initial={{ clipPath: 'inset(100% 0% 0% 0% round 22px)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0% round 22px)' }}
              transition={{ duration: 1.25, ease, delay: 0.45 }}
            >
              <motion.img
                src={sugunaImg}
                alt={`${profile.name} ${profile.surname} — ${profile.role}`}
                className="hero__portrait-img"
                style={{ y: photoImgY }}
                initial={{ scale: 1.14 }}
                animate={{ scale: 1.04 }}
                transition={{ duration: 1.45, ease, delay: 0.45 }}
                loading="eager"
                decoding="async"
              />
              <div className="hero__portrait-vignette" aria-hidden="true" />
              <figcaption className="hero__portrait-caption">
                <span>
                  {profile.name} {profile.surname}
                </span>
                <span className="hero__portrait-loc">{profile.city}, IN</span>
              </figcaption>
            </motion.div>
          </motion.figure>
        </div>

        <motion.div className="hero__foot" style={{ y: footY }}>
          <motion.p
            className="hero__intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.15 }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 1.3 }}
          >
            <a href="#work" className="btn btn--solid">
              View selected work <ArrowIcon />
            </a>
            <a href="#contact" className="btn btn--ghost">
              Get in touch
            </a>
          </motion.div>

          <motion.div
            className="hero__status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease, delay: 1.45 }}
          >
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span>Scroll</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </motion.a>
    </section>
  )
}
