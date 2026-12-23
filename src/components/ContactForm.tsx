'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons'
import { CONTACT_PATH, MAX, MIN_SECONDS, TRAP } from '@/data/contact'
import { EMAIL } from '@/data/site'
import Icon from './Icon'
import MailPreview, { type Draft } from './MailPreview'
import TerminalBar, { Prompt } from './TerminalBar'
import { textLink } from './ui'

type State = { step: 'writing' | 'sending' } | { step: 'sent'; email: string } | { step: 'failed'; error?: string; mailto: string }

const reasons: Record<string, string> = {
  limit: 'Those were a lot of messages in a short time. Wait a minute and try again.',
  email: 'That e-mail address does not look right. Can you check it?',
}

const field =
  'w-full rounded-lg bg-black/40 px-4 py-3 text-base font-normal text-white ring-1 ring-white/25 transition-shadow placeholder:text-white/50 hover:ring-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-400'

// The answer in the terminal style of the site. The form is out of sight by then, so take keyboard and screen reader users along
function Sent({ email, onAgain }: { email: string; onAgain: () => void }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => box.current?.focus(), [])

  return (
    <div ref={box} tabIndex={-1} role="status" className="overflow-hidden rounded-xl bg-black/40 font-mono text-[13px] leading-relaxed ring-1 ring-white/10 focus:outline-none md:text-sm">
      <TerminalBar />
      <div className="grid gap-1 p-4 text-white/80">
        <p aria-hidden>
          <Prompt />
          <span className="text-white">mail kelvin &lt; message.txt</span>
        </p>
        <p className="text-emerald-400">Thanks, your message is on its way!</p>
        <p className="text-pretty">
          I will write back to <strong className="break-all text-white">{email}</strong>.
        </p>
        <p className="text-pretty">
          Not your address? Then{' '}
          <button type="button" onClick={onAgain} className={`cursor-pointer ${textLink}`}>
            send it again
          </button>
          .
        </p>
        <p aria-hidden>
          <Prompt />
          <span className="motion-safe:animate-pulse">▍</span>
        </p>
      </div>
    </div>
  )
}

// Sends the message to the Worker in workers/contact. Only says "sent" when the Worker says so;
// when anything goes wrong the message stays in the form and can go out by mail instead.
export default function ContactForm() {
  const [state, setState] = useState<State>({ step: 'writing' })
  const [draft, setDraft] = useState<Draft>({ name: '', email: '', message: '' })
  const openedAt = useRef(0)

  useEffect(() => {
    openedAt.current = performance.now()
  }, [])

  function onChange(event: FormEvent<HTMLFormElement>) {
    const { name, email, message } = Object.fromEntries(new FormData(event.currentTarget)) as Draft
    setDraft({ name, email, message })
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (state.step === 'sending') return
    const { name, email, message, [TRAP]: trap } = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>
    setState({ step: 'sending' })

    let error: string | undefined
    try {
      // Someone who pastes a message can be faster than a bot check allows: wait for them, instead of refusing
      const wait = MIN_SECONDS * 1000 - (performance.now() - openedAt.current)
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait + 50))
      const response = await fetch(CONTACT_PATH, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, [TRAP]: trap, seconds: (performance.now() - openedAt.current) / 1000 }),
        signal: AbortSignal.timeout(20_000),
      })
      if (response.status === 429) error = 'limit' // from the rate limiting rule at Cloudflare
      const answer: { ok?: boolean; error?: string } = await response.json()
      if (response.ok && answer.ok === true) return setState({ step: 'sent', email })
      error ??= answer.error
    } catch {
      // No connection, no answer in time, or an answer that is not from the Worker
    }
    setState({
      step: 'failed',
      error,
      mailto: `mailto:${EMAIL}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(message)}`,
    })
  }

  const sending = state.step === 'sending'
  return (
    <div className="@container">
      {state.step === 'sent' && <Sent email={state.email} onAgain={() => setState({ step: 'writing' })} />}
      {/* Only hidden after sending, so "send it again" still has the text.
          method="post" matters without JavaScript: otherwise the message would end up in the address bar */}
      <div className={state.step === 'sent' ? 'hidden' : 'grid gap-7 @2xl:grid-cols-2'}>
        <form method="post" action={CONTACT_PATH} onSubmit={onSubmit} onChange={onChange} className="grid gap-5">
          <noscript>
            <p className="rounded-lg bg-black/40 p-4 ring-1 ring-white/25">The form needs JavaScript. You can always write to {EMAIL}.</p>
          </noscript>
          <div className="grid gap-5 sm:grid-cols-2 @2xl:grid-cols-1">
            <label className="grid gap-2 font-semibold">
              Your name
              <input className={field} name="name" autoComplete="name" required maxLength={MAX.name} pattern=".*\S.*" title="Your name" />
            </label>
            <label className="grid gap-2 font-semibold">
              Your e-mail
              <input className={field} name="email" type="email" autoComplete="email" required maxLength={MAX.email} />
            </label>
          </div>
          <label className="grid gap-2 font-semibold">
            Your message
            <textarea className={`${field} min-h-40 resize-y`} name="message" rows={6} required maxLength={MAX.message} />
          </label>
          {/* Trap for bots: out of sight, skipped by the Tab key, screen readers and password managers */}
          <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
            <label>
              Leave this empty
              <input name={TRAP} tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-bwignore />
            </label>
          </div>
          <div role="alert" className="empty:-mt-5">
            {state.step === 'failed' && (
              <p className="text-pretty rounded-lg bg-black/40 p-4 ring-1 ring-amber-300/60">
                {(state.error && reasons[state.error]) ?? 'Sorry, that did not work. Your message is still here, so you can try again.'} Or{' '}
                <a href={state.mailto} className={textLink}>
                  send it with your own mail app
                </a>
                .
              </p>
            )}
          </div>
          <button
            type="submit"
            aria-disabled={sending}
            className="inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-2.5 font-semibold text-[#012030] transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white aria-disabled:cursor-default aria-disabled:opacity-60"
          >
            <Icon icon={faPaperPlane} />
            {sending ? 'Sending…' : 'Send message'}
          </button>
        </form>
        {/* Only with enough room next to the form, so not on phones */}
        <MailPreview {...draft} className="hidden @2xl:flex" />
      </div>
    </div>
  )
}
