// Cloudflare Worker behind the contact form: turns a message into a mail to my own inbox.
// One file without imports, so it can be pasted into the Cloudflare dashboard. How to: README.md
// Rule: a message never disappears silently. The visitor only sees "sent" after Cloudflare accepted the mail;
// everything else, a blocked bot too, gets an error, and the form then shows the mail address.

// The same as in src/data/contact.ts, the tests check that
const MAX = { name: 100, email: 254, message: 5000 }
const MIN_SECONDS = 3
const TRAP = 'topic'

const FROM = { name: 'Contact form kelvin.st', email: 'hello@kelvin.st' }
const MAX_BODY = 40_000 // bytes, enough for the longest message in any script

const EMAIL = /^[^\s@<>,;:"()[\]\\]+@[^\s@<>,;:"()[\]\\]+\.[^\s@<>,;:"()[\]\\.]{2,}$/
// Control characters (line breaks could add mail headers) and characters that turn the text direction around
const UNSAFE = /[\p{Cc}\p{Zl}\p{Zp}\p{Bidi_Control}]+/gu
// The same for the message, but that may have tabs and line breaks
const UNSAFE_TEXT = /(?![\t\n])[\p{Cc}\p{Bidi_Control}]/gu

const reply = (status, error, headers) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers } })

const oneLine = (value) => (typeof value === 'string' ? value.replace(UNSAFE, ' ').trim() : '')
const manyLines = (value) => (typeof value === 'string' ? value.replace(/\r\n?/g, '\n').replace(UNSAFE_TEXT, '').trim() : '')

// What a visitor typed is only ever text: nothing in it can become a tag or an image
const escape = (value) => value.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`)

const link = (href, color, text) => `<a href="${escape(href)}" style="color:${color};text-decoration:none">${escape(text)}</a>`
const mailto = (email, color) => link(`mailto:${encodeURIComponent(email)}`, color, email)

// Mail apps turn addresses into dark blue links, unreadable on black. So they get a light colour here, and always show where they go
const ADDRESS = /(https?:\/\/[^\s<>"']*[^\s<>"'.,;:!?)]|[^\s<>"'@:]{1,64}@[^\s<>"'@]{1,190}\.[a-z]{2,24})/i
const withLinks = (text) =>
  text
    .split(ADDRESS)
    .map((part, index) => (index % 2 === 0 ? escape(part) : /^https?:/i.test(part) ? link(part, '#7dd3fc', part) : mailto(part, '#7dd3fc')))
    .join('')

const prompt = (command) => `${link('https://kelvin.st/contact', '#34d399', 'visitor@kelvin.st')}:<span style="color:#38bdf8">~</span>$ ${command}`
const dot = (color) => `<span style="color:${color}">&#9679;</span>`

// The mail as you see it in the inbox, and as the quote below a reply. Mail apps only understand tables and inline styles.
// No images or fonts from elsewhere, so nothing has to load and nothing can follow who opens it
const layout = ({ name, email, message }) => `<!doctype html>
<html lang="en"><body style="margin:0;padding:0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#020d14" style="max-width:600px;border-collapse:separate;border-radius:12px;overflow:hidden;background-color:#020d14;font-family:Menlo,Consolas,monospace">
<tr><td bgcolor="#0b1a23" style="padding:10px 16px;background-color:#0b1a23;font-size:12px;line-height:1.4">${dot('#f87171')} ${dot('#fbbf24')} ${dot('#34d399')}</td></tr>
<tr><td style="padding:20px 16px 24px;font-size:12px;line-height:1.7;color:#ffffff">
${prompt('whoami')}
<div style="font-size:14px;color:#fcd34d;word-break:break-word">${escape(name)}</div>
<div style="font-size:14px;word-break:break-word">${mailto(email, '#c3d0d7')}</div>
<div style="padding-top:20px">${prompt('cat message')}</div>
<div style="font-size:14px;color:#e6edf1;word-break:break-word">${withLinks(message).replaceAll('\n', '<br>')}</div>
</td></tr>
</table>
</body></html>`

// Stops reading as soon as it is too much, so nobody can fill the memory. Null when it is not what the form sends
async function readBody(request) {
  try {
    const chunks = []
    let size = 0
    for await (const chunk of request.body ?? []) {
      size += chunk.byteLength
      if (size > MAX_BODY) return null
      chunks.push(chunk)
    }
    const body = JSON.parse(await new Blob(chunks).text())
    return body && typeof body === 'object' ? body : null
  } catch {
    return null
  }
}

// Only the kind of error: no names, addresses or messages in the logs. A TypeError means a setting is missing
const logFailure = (error) => console.error('Contact mail not accepted:', error?.code ?? error?.name ?? 'unknown')

const worker = {
  // env.EMAIL is the mail binding, env.CONTACT_TO my own address: a secret, because this repository is public
  async fetch(request, env) {
    if (request.method !== 'POST') return reply(405, 'method', { Allow: 'POST' })
    // Only from the form itself. JSON, because a form on another site cannot send that
    if (request.headers.get('Origin') !== new URL(request.url).origin) return reply(403, 'origin')
    if (!request.headers.get('Content-Type')?.startsWith('application/json')) return reply(415, 'type')

    const body = await readBody(request)
    if (!body) return reply(400, 'body')
    if (body[TRAP] || !(typeof body.seconds === 'number' && body.seconds >= MIN_SECONDS)) return reply(400, 'bot')

    const name = oneLine(body.name)
    const email = oneLine(body.email)
    const message = manyLines(body.message)
    if (!name || name.length > MAX.name) return reply(400, 'name')
    if (email.length > MAX.email || !EMAIL.test(email)) return reply(400, 'email')
    if (!message || message.length > MAX.message) return reply(400, 'message')

    const mail = {
      to: env.CONTACT_TO,
      from: FROM,
      subject: `Message from ${name} via kelvin.st`,
      html: layout({ name, email, message }),
      // The same for mail apps that only show text
      text: `${message}\n\n--\n${name}\n${email}\nSent with the form on https://kelvin.st/contact`,
    }
    try {
      await env.EMAIL.send({ ...mail, replyTo: { name, email } })
    } catch (error) {
      logFailure(error)
      try {
        // Once more, without the reply address in case that was refused; it is in the text too
        await env.EMAIL.send(mail)
      } catch (again) {
        logFailure(again)
        return reply(502, 'send')
      }
    }
    return reply(200)
  },
}

export default worker
