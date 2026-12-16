import { motion } from 'motion/react'
import { skills } from '../data/portfolio'
import { ease } from '../lib/motion'
import { Reveal, SectionLabel, SplitHeading } from './Primitives'

export default function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <SectionLabel index="03" label="Skills & stack" />
        <div className="section-head">
          <SplitHeading className="section-title" text="Tools I reach for, and the craft behind them." italic={['craft']} />
          <Reveal as="p" className="section-head__aside" delay={0.2}>
            I pick boring, proven tools for the foundation so the interesting energy can go into the experience.
          </Reveal>
        </div>

        <div className="skills__grid">
          {skills.map((g, gi) => (
            <motion.div
              key={g.group}
              className="skill-group"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ staggerChildren: 0.06, delayChildren: gi * 0.1 }}
            >
              <motion.div
                className="skill-group__head"
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}
              >
                <span className="skill-group__index tabular">0{gi + 1}</span>
                <h3 className="skill-group__title">{g.group}</h3>
                <span className="skill-group__note">{g.note}</span>
              </motion.div>
              <ul className="skill-group__list">
                {g.items.map((item) => (
                  <motion.li
                    key={item}
                    variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease } } }}
                  >
                    <span className="skill-group__dot" aria-hidden="true" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
