import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { wrap } from '../lib/motion'

const COPIES = 4

/** Infinite marquee whose speed and direction react to scroll velocity. */
export default function Marquee({ items, baseVelocity = -2, variant = 'serif' }) {
  const reduce = useReducedMotion()
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false })
  const skew = useTransform(smoothVelocity, [-2500, 0, 2500], [4, 0, -4])
  const x = useTransform(baseX, (v) => `${wrap(-100 / COPIES, 0, v)}%`)
  const direction = useRef(1)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    let moveBy = direction.current * baseVelocity * (delta / 1000)
    const vf = velocityFactor.get()
    if (vf < 0) direction.current = -1
    else if (vf > 0) direction.current = 1
    moveBy += direction.current * moveBy * vf
    baseX.set(baseX.get() + moveBy)
  })

  return (
    <div className={`marquee marquee--${variant}`} aria-label={`Technologies: ${items.join(', ')}`} role="img">
      <motion.div className="marquee__track" style={{ x, skewX: skew }} aria-hidden="true">
        {Array.from({ length: COPIES }).map((_, c) => (
          <div className="marquee__group" key={c}>
            {items.map((item) => (
              <span className="marquee__item" key={`${c}-${item}`}>
                {item}
                <svg className="marquee__mark" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M10 1v18M1 10h18M3.6 3.6l12.8 12.8M16.4 3.6L3.6 16.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
