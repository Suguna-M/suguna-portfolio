import { motion } from 'motion/react'
import { ease } from '../lib/motion'

/** Fades + lifts children into view once. */
export function Reveal({ children, delay = 0, y = 28, as = 'div', className, ...rest }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/** Small "(01) — About" style section marker. */
export function SectionLabel({ index, label }) {
  return (
    <Reveal className="section-label" y={12}>
      <span className="section-label__index">({index})</span>
      <span className="section-label__rule" aria-hidden="true" />
      <span>{label}</span>
    </Reveal>
  )
}

/** Masked, word-by-word rising headline. */
export function SplitHeading({ text, italic = [], as = 'h2', className, delay = 0 }) {
  const Tag = motion[as]
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <span className="word-mask" key={`${word}-${i}`} aria-hidden="true">
          <motion.span
            className={italic.includes(word.replace(/[.,]/g, '')) ? 'word is-italic' : 'word'}
            variants={{
              hidden: { y: '110%', rotate: 5 },
              show: { y: '0%', rotate: 0, transition: { duration: 1, ease } },
            }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}

export function ArrowIcon({ className, size = 14 }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
