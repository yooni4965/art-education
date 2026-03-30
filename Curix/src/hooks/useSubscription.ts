import { useState, useCallback } from 'react'

const STORAGE_KEY = 'curix_subscriptions'

function load(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function save(ids: string[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
}

export function useSubscription() {
  const [subscribed, setSubscribed] = useState<string[]>(load)

  const toggle = useCallback((creatorName: string) => {
    setSubscribed(prev => {
      const next = prev.includes(creatorName)
        ? prev.filter(n => n !== creatorName)
        : [...prev, creatorName]
      save(next)
      return next
    })
  }, [])

  const isSubscribed = useCallback((creatorName: string) => {
    return subscribed.includes(creatorName)
  }, [subscribed])

  return { subscribed, toggle, isSubscribed }
}
