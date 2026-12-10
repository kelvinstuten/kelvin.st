import { llmsTxt } from '@/data/llms'

// Generated once at build time, served as a static file
export const dynamic = 'force-static'

export function GET() {
  return new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
