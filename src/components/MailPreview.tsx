import TerminalBar, { Prompt } from './TerminalBar'

export type Draft = { name: string; email: string; message: string }

// The mail as it lands in the inbox (see workers/contact), growing along while someone types.
// Hidden from screen readers: it only repeats what is in the form next to it
export default function MailPreview({ name, email, message, className }: Draft & { className: string }) {
  return (
    <div aria-hidden className={`flex-col overflow-hidden rounded-xl bg-black/40 font-mono text-sm leading-relaxed ring-1 ring-white/10 ${className}`}>
      <TerminalBar title="What lands in my inbox" />
      <div className="relative grow">
        {/* As high as the form. Reversed, so a long message keeps its last line in sight */}
        <div className="absolute inset-0 flex flex-col-reverse overflow-hidden p-4">
          <div className="mb-auto whitespace-pre-wrap wrap-anywhere text-white/90">
            <p>
              <Prompt />
              whoami
            </p>
            <p className={name ? 'text-amber-300' : 'text-white/50'}>{name || 'Your name'}</p>
            <p className={email ? 'text-white/75' : 'text-white/50'}>{email || 'you@example.com'}</p>
            <p className="mt-5">
              <Prompt />
              cat message
            </p>
            <p>
              {message || <span className="text-white/50">Start typing, your message shows up here. </span>}
              <span className="text-emerald-400 motion-safe:animate-pulse">▍</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
