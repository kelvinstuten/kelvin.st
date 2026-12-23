// The Worker behind the contact form, with a fake mail service. Run with `npm test`.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import worker from './worker.js'
import { MAX, MIN_SECONDS, TRAP } from '../../src/data/contact.ts'

type Address = { name: string; email: string }
type Sent = { to: string; from: Address; replyTo?: Address; subject: string; text: string; html: string }
const good = { name: 'Ada', email: 'ada@example.com', message: 'Hello!\nHow are you?', seconds: 12, [TRAP]: '' }

function setup({ failures = 0 } = {}) {
  const sent: Sent[] = []
  let left = failures
  const env = {
    CONTACT_TO: 'me@example.org',
    EMAIL: {
      async send(mail: Sent) {
        if (left-- > 0) throw Object.assign(new Error('no'), { code: 'E_TEST' })
        sent.push(mail)
      },
    },
  }
  const post = async (body: unknown, headers: Record<string, string> = {}, method = 'POST') => {
    const request = new Request('https://kelvin.st/api/contact', {
      method,
      headers: { Origin: 'https://kelvin.st', 'Content-Type': 'application/json', ...headers },
      body: method === 'GET' ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
    })
    const response = await worker.fetch(request, env)
    return { status: response.status, ...((await response.json()) as { ok: boolean; error?: string }) }
  }
  return { sent, post }
}

describe('contact Worker', () => {
  it('sends the whole message to me, with the visitor as reply address', async () => {
    const { sent, post } = setup()
    assert.deepEqual(await post(good), { status: 200, ok: true })
    assert.equal(sent.length, 1)
    assert.equal(sent[0].to, 'me@example.org')
    assert.equal(sent[0].from.email, 'hello@kelvin.st')
    assert.deepEqual(sent[0].replyTo, { name: 'Ada', email: 'ada@example.com' })
    for (const part of [good.message, good.name, good.email]) assert.ok(sent[0].text.includes(part))
    assert.ok(sent[0].html.includes('Hello!<br>How are you?'))
    assert.ok(sent[0].html.includes('href="mailto:ada%40example.com"'))
  })

  it('never sends to an address from the request', async () => {
    const { sent, post } = setup()
    await post({ ...good, to: 'victim@example.com', from: 'x@example.com', cc: 'y@example.com' })
    assert.equal(sent[0].to, 'me@example.org')
    assert.ok(!JSON.stringify(sent[0]).includes('victim'))
  })

  it('keeps line breaks out of the subject and the reply address', async () => {
    const { sent, post } = setup()
    await post({ ...good, name: 'Ada\r\nBcc: victim@example.com\u202Eevil' })
    assert.doesNotMatch(sent[0].subject + sent[0].replyTo?.name, /[\r\n\u202E]/)
    assert.equal((await post({ ...good, email: 'a@example.com\r\nBcc:b@example.com' })).error, 'email')
    assert.equal((await post({ ...good, email: 'a@example.com,b@example.com' })).error, 'email')
  })

  it('shows code in a message as text, and never loads anything', async () => {
    const { sent, post } = setup()
    const attack = `</p><script>alert(1)</script><img src=x onerror=alert(1)><a href="https://evil.example">'"&amp;`
    await post({ ...good, name: attack.slice(0, MAX.name), message: attack, email: "o'neil+a&b@example.com" })
    const { html } = sent[0]
    assert.doesNotMatch(html, /<(script|img|link|style|iframe)|onerror=alert\(1\)>/)
    const own = 'https://kelvin.st/contact'
    assert.deepEqual([...html.matchAll(/href="([^"]*)"/g)].map(([, href]) => href), [own, 'mailto:o&#39;neil%2Ba%26b%40example.com', own, 'https://evil.example'])
    // A link in a message always shows its real address
    assert.match(html, /<a href="https:\/\/evil\.example" style="[^"]*">https:\/\/evil\.example<\/a>/)
    assert.ok(html.includes('&#60;script&#62;alert(1)&#60;/script&#62;'))
    assert.ok(html.includes('&#38;amp;'))
  })

  it('tries again without the reply address, and only says sent when it is', async () => {
    const once = setup({ failures: 1 })
    assert.equal((await once.post(good)).ok, true)
    assert.equal(once.sent[0].replyTo, undefined)
    assert.ok(once.sent[0].text.includes(good.email))

    const twice = setup({ failures: 2 })
    assert.deepEqual(await twice.post(good), { status: 502, ok: false, error: 'send' })
    assert.equal(twice.sent.length, 0)
  })

  it('stops bots and other sites, always with an error', async () => {
    const { sent, post } = setup()
    const cases: [unknown, Record<string, string>, string][] = [
      [{ ...good, [TRAP]: 'cheap pills' }, {}, 'bot'],
      [{ ...good, seconds: MIN_SECONDS - 0.1 }, {}, 'bot'],
      [{ ...good, seconds: undefined }, {}, 'bot'],
      [good, { Origin: 'https://evil.example' }, 'origin'],
      [good, { 'Content-Type': 'application/x-www-form-urlencoded' }, 'type'],
      ['not json', {}, 'body'],
      ['null', {}, 'body'],
      ['x'.repeat(50_000), {}, 'body'],
    ]
    for (const [body, headers, error] of cases) {
      const result = await post(body, headers)
      assert.equal(result.ok, false)
      assert.equal(result.error, error)
    }
    assert.equal((await post(good, {}, 'GET')).status, 405)
    assert.equal(sent.length, 0)
  })

  it('checks every field, up to and including the longest allowed', async () => {
    const { sent, post } = setup()
    const wrong = { name: ['', '  ', 5, 'x'.repeat(MAX.name + 1)], email: ['', 'ada', 'ada@example', '@example.com', null], message: ['', '\n ', {}, 'x'.repeat(MAX.message + 1)] }
    for (const [field, values] of Object.entries(wrong)) for (const value of values) assert.equal((await post({ ...good, [field]: value })).error, field)
    assert.equal(sent.length, 0)
    assert.equal((await post({ ...good, name: 'é'.repeat(MAX.name), message: '🙂'.repeat(MAX.message / 2) })).ok, true)
    assert.equal((await post({ ...good, name: "Zoë O'Neil-李", email: "o'neil+tag@mail.example.co.uk" })).ok, true)
  })

  it('cleans the message, but keeps its lines, tabs and emoji', async () => {
    const { sent, post } = setup()
    await post({ ...good, message: 'One\r\n\tTwo\u0000\u202E 👨‍👩‍👧' })
    assert.ok(sent[0].text.startsWith('One\n\tTwo 👨‍👩‍👧\n'))
  })

  it('stops reading a body that never ends, and survives one that breaks off', async () => {
    const env = { CONTACT_TO: 'me@example.org', EMAIL: { send: async () => assert.fail('sent') } }
    const send = async (body: ReadableStream) => {
      const headers = { Origin: 'https://kelvin.st', 'Content-Type': 'application/json' }
      const init: RequestInit & { duplex: 'half' } = { method: 'POST', headers, body, duplex: 'half' }
      return (await worker.fetch(new Request('https://kelvin.st/api/contact', init), env)).status
    }
    let pulled = 0
    assert.equal(await send(new ReadableStream({ pull: (c) => (pulled++, c.enqueue(new Uint8Array(10_000)))})), 400)
    assert.ok(pulled < 10)
    assert.equal(await send(new ReadableStream({ pull: (c) => c.error(new Error('gone')) })), 400)
  })

  it('accepts a message as soon as the form sends it', async () => {
    assert.equal((await setup().post({ ...good, seconds: MIN_SECONDS })).ok, true)
  })
})
