import { ViewTransition, type ReactNode } from 'react'

// Soft change between pages: the old content fades out, the new content fades in and rises a little.
// Only wraps the page content, so the sidebar stays still. The motion itself is in globals.css (page-in / page-out).
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  )
}
