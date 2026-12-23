'use client'

import { useSyncExternalStore } from 'react'

const MAX = 60
const never = () => () => {}

// The address of the page that does not exist, for the terminal on the 404 page: /lab/foo becomes lab/foo.
// That page is made at build time, so the address is only known in the browser. Shown as it is in the address bar (encoded).
const missingPath = () => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '')
  return path.length > MAX ? `${path.slice(0, MAX)}…` : path || 'this-one'
}

export default function MissingPath() {
  return useSyncExternalStore(never, missingPath, () => 'this-one')
}
