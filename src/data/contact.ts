// The rules of the contact form, used by the form (ContactForm.tsx). The Worker that sends the mail has a copy: change workers/contact/worker.js too
export const CONTACT_PATH = '/api/contact'
export const MAX = { name: 100, email: 254, message: 5000 }

/** Nobody reads the page and writes a message faster than this. The form waits until it has passed, the Worker checks it */
export const MIN_SECONDS = 3

/** A field that people never see or fill in, but bots do. Not a name that browsers fill in by themselves */
export const TRAP = 'topic'
