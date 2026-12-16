import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile, socials } from '../data/portfolio'
import { ease, useLocalTime } from '../lib/motion'
import { ArrowIcon, Reveal, SectionLabel, SplitHeading } from './Primitives'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please share your name.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'That email doesn’t look quite right.'
  if (values.message.trim().length < 20) errors.message = 'A little more detail helps — at least 20 characters.'
  return errors
}

function Field({ id, label, error, touched, children, hint }) {
  const showError = touched && error
  return (
    <div className={`field ${showError ? 'has-error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {hint && <span className="field__hint">{hint}</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {showError && (
          <motion.p
            id={`${id}-error`}
            className="field__error"
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)
  const time = useLocalTime(profile.timezone)
  const errors = validate(values)

  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const notify = (message) => {
    clearTimeout(toastTimer.current)
    setToast({ message, id: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 3200)
  }

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }))

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      notify('Email copied to clipboard')
    } catch {
      notify(`Couldn’t copy — it’s ${profile.email}`)
    }
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })
    if (Object.keys(errors).length) {
      const first = ['name', 'email', 'message'].find((k) => errors[k])
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    setStatus('sending')
    setTimeout(() => {
      const subject = encodeURIComponent(`Hello from ${values.name.trim()}`)
      const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('sent')
      notify('Draft opened in your mail app — thank you!')
      setValues({ name: '', email: '', message: '' })
      setTouched({})
      setTimeout(() => setStatus('idle'), 2400)
    }, 700)
  }

  const inputProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange,
    onBlur,
    'aria-invalid': touched[name] && errors[name] ? 'true' : undefined,
    'aria-describedby': touched[name] && errors[name] ? `contact-${name}-error` : undefined,
  })

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <SectionLabel index="04" label="Contact" />

        <SplitHeading as="h2" className="contact__title" text="Let’s build something useful." italic={['useful']} />

        <div className="contact__grid">
          <div className="contact__info">
            <Reveal>
              <p className="contact__lead">
                Looking for an intern or full-stack developer, or have a project you’d like to build together? I’d love to hear from you — drop a message or reach me directly.
              </p>
            </Reveal>

            <Reveal className="contact__email-row" delay={0.1}>
              <a href={`mailto:${profile.email}`} className="contact__email">
                {profile.email}
              </a>
              <button type="button" className="btn btn--ghost btn--small" onClick={copyEmail}>
                Copy
              </button>
            </Reveal>

            <Reveal as="ul" className="socials" delay={0.2}>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="social">
                    <span className="social__label">{s.label}</span>
                    <span className="social__handle">{s.handle}</span>
                    <ArrowIcon className="social__arrow" />
                  </a>
                </li>
              ))}
            </Reveal>

            <Reveal className="contact__local" delay={0.3}>
              <span className="status-dot" aria-hidden="true" />
              It’s <span className="tabular">{time}</span> {profile.tzLabel} in {profile.location}.
            </Reveal>
          </div>

          <Reveal className="contact__form-wrap" delay={0.15}>
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__row">
                <Field id="contact-name" label="Your name" error={errors.name} touched={touched.name}>
                  <input {...inputProps('name')} type="text" autoComplete="name" placeholder="Ananya Iyer" />
                </Field>
                <Field id="contact-email" label="Email" error={errors.email} touched={touched.email}>
                  <input {...inputProps('email')} type="email" autoComplete="email" placeholder="ananya@studio.in" />
                </Field>
              </div>
              <Field
                id="contact-message"
                label="Your message"
                hint={<span className="tabular">{values.message.trim().length}/20+</span>}
                error={errors.message}
                touched={touched.message}
              >
                <textarea {...inputProps('message')} rows={5} placeholder="Hi Suguna, we have an internship opening for…" />
              </Field>
              <button type="submit" className="btn btn--solid btn--block" disabled={status === 'sending'}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={status}
                    className="btn__label"
                    initial={{ y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -12, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {status === 'sending' ? (
                      <>
                        <span className="spinner" aria-hidden="true" /> Preparing…
                      </>
                    ) : status === 'sent' ? (
                      'Sent — talk soon'
                    ) : (
                      <>
                        Send message <ArrowIcon />
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </form>
          </Reveal>
        </div>
      </div>

      <div className="toast-region" aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              className="toast"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease }}
            >
              <span className="status-dot" aria-hidden="true" />
              {toast.message}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
