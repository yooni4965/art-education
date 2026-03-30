import { useState, useCallback } from 'react'
import type { GeneratedLetter } from '../api/curix'

export interface SearchHistoryItem {
  id: string
  query: string
  topics: string[]
  tone: string
  readingTime: string
  letter: GeneratedLetter
  createdAt: string
}

const STORAGE_KEY = 'curix_search_history'

function loadHistory(): SearchHistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveHistory(items: SearchHistoryItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export function useSearchHistory() {
  const [history, setHistory] = useState<SearchHistoryItem[]>(loadHistory)

  const addToHistory = useCallback((item: Omit<SearchHistoryItem, 'id' | 'createdAt'>) => {
    const newItem: SearchHistoryItem = {
      ...item,
      id: `gen_${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    setHistory(prev => {
      const updated = [newItem, ...prev].slice(0, 50)
      saveHistory(updated)
      return updated
    })
    return newItem
  }, [])

  const removeFromHistory = useCallback((id: string) => {
    setHistory(prev => {
      const updated = prev.filter(item => item.id !== id)
      saveHistory(updated)
      return updated
    })
  }, [])

  const clearHistory = useCallback(() => {
    setHistory([])
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return { history, addToHistory, removeFromHistory, clearHistory }
}
