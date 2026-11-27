import { useRef, useState } from 'react'
import data from '../data/portfolioData.json'
import { parseRichText } from '../data/parseRichText'
import { useReveal } from '../hooks/useReveal'
import { composeMessage, buildMailto, buildGmail, buildOutlook } from '../data/mailto'

const MAX_MESSAGE_LEN = 500

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export default function Contact({ lang }) {
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'fallback'
  const [draft, setDraft] = useState(null)
  const [messageLen, setMessageLen] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedMsg, setCopiedMsg] = useState(false)
  const formRef = useRef(null)
  const contentRef = useRef(null)
  const visible = useReveal(contentRef)

  const c = data.contact[lang]
  const to = data.contact.email
  const personal = data.personal
  const web3Key = (import.meta.env.VITE_WEB3FORMS_KEY || data.contact.web3formsKey || '').trim()

  const openMailtoFallback = (payload) => {
    setDraft(payload)
    setStatus('fallback')
    const a = document.createElement('a')
    a.href = buildMailto(to, payload)
    a.rel = 'noopener'
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const subjectInput = String(form.get('subject') || '').trim()
    const messageText = String(form.get('message') || '').trim()

    const payload = composeMessage({ name, email, message: messageText, lang })
    if (subjectInput) {
      payload.subject = `[Portfolio] ${subjectInput}`
    }

    if (!web3Key) {
      openMailtoFallback(payload)
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          name,
          email,
          subject: payload.subject,
          message: messageText,
          from_name: 'Portfolio Contact Form',
        }),
      })
      const json = await res.json()
      if (res.ok && json.success) {
        setStatus('sent')
        setDraft(null)
        formRef.current?.reset()
        setMessageLen(0)
        setTimeout(() => setStatus('idle'), 4500)
      } else {
        openMailtoFallback(payload)
      }
    } catch {
      openMailtoFallback(payload)
    }
  }

  const handleCopyEmail = async () => {
    if (await copyText(to)) {
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    }
  }

  const handleCopyMessage = async () => {
    if (!draft) return
    if (await copyText(`${draft.subject}\n\n${draft.body}`)) {
      setCopiedMsg(true)
      setTimeout(() => setCopiedMsg(false), 2000)
    }
  }

  const btnText = status === 'sending'
    ? c.sendingButton
    : status === 'sent'
      ? c.sentWebButton
      : status === 'fallback'
        ? c.sentButton
        : c.sendButton

  return (
    <section id="contact" className="section section-last">
      <div className="section-header">
        <span className="section-tag">{lang === 'en' ? 'Contact' : 'Contacto'}</span>
        <div className="section-line" />
      </div>

      <div ref={contentRef} className={`reveal${visible ? ' visible' : ''}`}>
        <p className="contact-intro">{parseRichText(c.intro)}</p>

        <form className="contact-form" ref={formRef} onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contact-name">{lang === 'en' ? 'Name' : 'Nome'}</label>
              <input type="text" id="contact-name" name="name" placeholder={c.namePlaceholder} autoComplete="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input type="email" id="contact-email" name="email" placeholder={c.emailPlaceholder} autoComplete="email" required />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="contact-subject">{c.subjectLabel}</label>
            <input type="text" id="contact-subject" name="subject" placeholder={c.subjectPlaceholder} />
          </div>
          <div className="form-group">
            <div className="label-row">
              <label htmlFor="contact-message">{lang === 'en' ? 'Message' : 'Mensagem'}</label>
              <span className="char-counter">{messageLen} / {MAX_MESSAGE_LEN}</span>
            </div>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              maxLength={MAX_MESSAGE_LEN}
              placeholder={c.messagePlaceholder}
              onChange={(e) => setMessageLen(e.target.value.length)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className={`btn-send${status === 'sent' || status === 'fallback' ? ' sent' : ''}`}
          >
            <span>{btnText}</span>
            <i className={`fas ${status === 'sending' ? 'fa-spinner fa-spin' : status === 'sent' || status === 'fallback' ? 'fa-check' : 'fa-arrow-right'}`} />
          </button>
        </form>

        {status === 'fallback' && draft && (
          <div className="mail-fallback" role="status">
            <p>{c.fallbackText}</p>
            <div className="mail-fallback-actions">
              <a href={buildGmail(to, draft)} target="_blank" rel="noopener noreferrer" className="chip">
                <i className="fab fa-google" /> Gmail
              </a>
              <a href={buildOutlook(to, draft)} target="_blank" rel="noopener noreferrer" className="chip">
                <i className="fab fa-microsoft" /> Outlook
              </a>
              <button type="button" onClick={handleCopyMessage} className="chip">
                <i className={`fas ${copiedMsg ? 'fa-check' : 'fa-copy'}`} />
                {copiedMsg ? c.copiedMessageLabel : c.copyMessageLabel}
              </button>
            </div>
          </div>
        )}

        <div className="contact-alternatives">
          <a href={`mailto:${to}`} className="contact-alt-link">
            <i className="far fa-envelope" />
            <span>{to}</span>
          </a>
          <button type="button" onClick={handleCopyEmail} className="contact-alt-link" aria-label={c.copyLabel}>
            <i className={`fas ${copiedEmail ? 'fa-check' : 'fa-copy'}`} />
            <span>{copiedEmail ? c.copiedLabel : c.copyLabel}</span>
          </button>
          <a href={personal.socials.github} target="_blank" rel="noopener noreferrer" className="contact-alt-link">
            <i className="fab fa-github" />
            <span>GitHub</span>
          </a>
          <a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer" className="contact-alt-link">
            <i className="fab fa-linkedin-in" />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  )
}
