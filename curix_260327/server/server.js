import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { collectContent } from './collector.js'
import { generateLetter } from './generator.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// ─── 상태 체크 ──────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// ─── 레터 생성 API ──────────────────────────────────────────
// POST /api/generate
// Body: { topic, persona, tone, readingTime, keywords? }
app.post('/api/generate', async (req, res) => {
  const startTime = Date.now()

  try {
    const { topic, persona = 'insight', tone = 'professional', readingTime = '5분', keywords = [] } = req.body

    if (!topic) {
      return res.status(400).json({ error: '주제(topic)를 입력해주세요.' })
    }

    const geminiApiKey = process.env.GEMINI_API_KEY
    const tavilyApiKey = process.env.TAVILY_API_KEY

    if (!geminiApiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY가 설정되지 않았습니다.' })
    }

    // Step 1: 콘텐츠 수집 (Tavily + RSS 병렬)
    console.log(`\n${'='.repeat(50)}`)
    console.log(`[API] Letter generation started: "${topic}"`)
    console.log(`[API] Settings: persona=${persona}, tone=${tone}, readingTime=${readingTime}`)

    const sources = await collectContent(topic, keywords, tavilyApiKey)

    if (sources.length === 0) {
      return res.status(404).json({ error: '해당 주제에 대한 콘텐츠를 찾을 수 없습니다.' })
    }

    // Step 2: AI 레터 생성
    const letter = await generateLetter(sources, { topic, persona, tone, readingTime }, geminiApiKey)

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1)
    console.log(`[API] Completed in ${elapsed}s`)

    res.json({
      success: true,
      letter,
      meta: {
        sources_collected: sources.length,
        generation_time_seconds: parseFloat(elapsed),
      },
    })
  } catch (err) {
    console.error('[API] Error:', err.message)
    res.status(500).json({ error: '레터 생성 중 오류가 발생했습니다.', detail: err.message })
  }
})

// ─── 관련 토픽 추천 API ──────────────────────────────────────
app.post('/api/suggest-related', async (req, res) => {
  try {
    const { topic, tags = [] } = req.body
    const geminiApiKey = process.env.GEMINI_API_KEY

    if (!geminiApiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY가 설정되지 않았습니다.' })
    }

    const prompt = `사용자가 "${topic}" 주제로 브리핑을 생성했습니다. 관련 태그: ${tags.join(', ')}

이 주제와 관련되지만 다른 관점의 브리핑 주제 4개를 추천해주세요.
각 주제는 구체적이고 검색 가능해야 합니다.

JSON만 반환:
[
  { "topic": "추천 주제", "title": "브리핑 제목 (15자 이내)", "subtitle": "한줄 설명", "tags": ["태그1", "태그2"] }
]`

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiApiKey}`
    const body = JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.9, maxOutputTokens: 1024, responseMimeType: 'application/json' },
    })

    // 최대 3회 재시도 (rate limit 대응)
    let lastError = ''
    for (let attempt = 1; attempt <= 3; attempt++) {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      })

      if (response.status === 429 && attempt < 3) {
        console.warn(`[API] Suggest rate limited, retry ${attempt}/3 in 15s...`)
        await new Promise(r => setTimeout(r, 15000))
        continue
      }

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}))
        lastError = errData?.error?.message || `HTTP ${response.status}`
        console.error('[API] Suggest Gemini error:', lastError)
        if (attempt < 3) {
          await new Promise(r => setTimeout(r, 5000))
          continue
        }
        throw new Error(lastError)
      }

      const data = await response.json()
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
      const suggestions = JSON.parse(text)
      return res.json({ success: true, suggestions })
    }

    throw new Error(lastError || 'Max retries exceeded')
  } catch (err) {
    console.error('[API] Suggest error:', err.message)
    res.status(500).json({ error: '추천 생성 실패', detail: err.message, suggestions: [] })
  }
})

// ─── 수집만 테스트 ──────────────────────────────────────────
app.post('/api/collect', async (req, res) => {
  try {
    const { topic, keywords = [] } = req.body

    if (!topic) {
      return res.status(400).json({ error: '주제(topic)를 입력해주세요.' })
    }

    const tavilyApiKey = process.env.TAVILY_API_KEY
    const sources = await collectContent(topic, keywords, tavilyApiKey)

    res.json({ success: true, count: sources.length, sources })
  } catch (err) {
    console.error('[API] Collect error:', err.message)
    res.status(500).json({ error: '콘텐츠 수집 중 오류가 발생했습니다.', detail: err.message })
  }
})

// ─── 서버 시작 ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 CURIX Server running on http://localhost:${PORT}`)
  console.log(`   POST /api/generate  - 레터 생성`)
  console.log(`   POST /api/collect   - 수집 테스트`)
  console.log(`   GET  /api/health    - 상태 체크\n`)

  // API 키 확인
  if (!process.env.GEMINI_API_KEY) console.warn('⚠️  GEMINI_API_KEY not set')
  if (!process.env.TAVILY_API_KEY) console.warn('⚠️  TAVILY_API_KEY not set (RSS only mode)')
})
