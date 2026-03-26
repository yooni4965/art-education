const API_BASE = import.meta.env.VITE_API_URL || ''

export interface GenerateRequest {
  topic: string
  persona: 'summary' | 'insight' | 'curation'
  tone: string
  readingTime: string
  keywords?: string[]
}

export interface LetterSection {
  type: string
  title?: string
  content: string
}

export interface GeneratedLetter {
  title: string
  subtitle: string
  topic_tags: string[]
  reading_time_minutes: number
  intro: string
  sections: LetterSection[]
  outro: string
  sources_count: number
}

export interface GenerateResponse {
  success: boolean
  letter: GeneratedLetter
  meta: {
    sources_collected: number
    generation_time_seconds: number
  }
}

export async function generateLetter(req: GenerateRequest): Promise<GenerateResponse> {
  const toneMap: Record<string, string> = {
    '친근하고 편안한': 'casual',
    '전문적이고 깊이 있는': 'professional',
    '간결하고 실용적인': 'concise',
  }

  const readingTimeMap: Record<string, string> = {
    '3분 이내': '3분',
    '5분 이내': '5분',
    '10분 이상': '10분',
  }

  const response = await fetch(`${API_BASE}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      topic: req.topic,
      persona: req.persona,
      tone: toneMap[req.tone] || 'professional',
      readingTime: readingTimeMap[req.readingTime] || '5분',
      keywords: req.keywords || [],
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({ error: '서버 오류' }))
    throw new Error(err.error || `HTTP ${response.status}`)
  }

  return response.json()
}

export interface RelatedSuggestion {
  topic: string
  title: string
  subtitle: string
  tags: string[]
}

export async function suggestRelated(topic: string, tags: string[]): Promise<RelatedSuggestion[]> {
  try {
    const response = await fetch(`${API_BASE}/api/suggest-related`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, tags }),
    })
    if (!response.ok) return []
    const data = await response.json()
    return data.suggestions || []
  } catch {
    return []
  }
}

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/api/health`)
    return res.ok
  } catch {
    return false
  }
}
