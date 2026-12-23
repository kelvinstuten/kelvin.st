import { CONTACT_TITLE, contactMetadata } from '@/data/pageMetadata'
import { EMAIL } from '@/data/site'
import { contactJsonLd } from '@/data/structuredData'
import ContactForm from '@/components/ContactForm'
import JsonLd from '@/components/JsonLd'
import PageTransition from '@/components/PageTransition'
import { PageHeader } from '@/components/ui'

export const metadata = contactMetadata

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="grid w-full max-w-2xl gap-8">
        <JsonLd data={contactJsonLd()} />
        <PageHeader title={CONTACT_TITLE}>
          <p>Got a question, an idea or want to work together? Or just want to say hi? Your message goes straight to my inbox.</p>
        </PageHeader>
        <ContactForm />
        <p className="text-sm text-white/70">
          Rather use your own mail app? Write to{' '}
          <a href={`mailto:${EMAIL}`} className="rounded font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
            {EMAIL}
          </a>
          . I only use your address to write back.
        </p>
      </div>
    </PageTransition>
  )
}
