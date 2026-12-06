import { useEffect } from 'react'

const SITE = 'Gift Shop'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} · Personalized celebration gifts`
  }, [title])
}

export default function PageMeta({ title }) {
  usePageTitle(title)
  return null
}
