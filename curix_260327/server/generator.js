// ─── 시스템 프롬프트 ────────────────────────────────────────
function buildSystemPrompt() {
  return `당신은 CURIX의 브리프 레터 편집 AI입니다.
수집된 콘텐츠를 편집해서 개인맞춤형 브리프 레터를 만듭니다.

핵심 규칙:
1. 원문을 그대로 베끼지 마세요. 반드시 자기 말로 다시 쓰세요.
2. 모든 정보에 출처 링크를 넣되, 해당 문장 자체를 링크로 만드세요. 예시: "[메타는 AI 부문에 집중하며 수백 명을 해고했다.](https://example.com/article)" 출처명이나 URL을 그대로 노출하지 마세요.
3. 반드시 "인트로 → 본문 섹션들 → 아웃트로" 구조를 지키세요.
4. 한국어로 작성하세요.

personaType별 스타일:
[요약형 / summary]
- 핵심만 추출. 불릿 포인트 위주. 항목당 1~3문장.
[인사이트형 / insight]
- 배경 맥락 + "왜 중요한가" 분석 + 향후 전망 포함.
- 섹션 간 논리적 흐름 연결.
[큐레이션형 / curation]
- 각 콘텐츠를 독립적 추천 아이템으로 구성.
- 형식: 제목 + 한줄 소개 + 추천 이유 + 원문 링크.

tone별 문체:
[casual] 구어체. "~인데요", "~거든요" 허용. 이모지 가능.
[professional] 격식체(합니다/습니다). 전문 용어 + 데이터 인용.
[concise] 최소 단어. 불릿 포인트·숫자 중심.

reading_time별 분량:
"3분 이내": 섹션 2~3개, 총 1,200~1,500자
"5분 이내": 섹션 3~5개, 총 2,000~2,500자
"10분 이상": 섹션 5~8개, 총 4,000~5,000자

출력은 반드시 아래 JSON만 반환:
{
  "title": "레터 제목 (20자 이내)",
  "subtitle": "한줄 요약",
  "topic_tags": ["태그1", "태그2"],
  "reading_time_minutes": 5,
  "intro": "인트로 마크다운 텍스트",
  "sections": [
    {
      "type": "insight 또는 summary 또는 curation",
      "title": "섹션 제목",
      "content": "섹션 본문 마크다운"
    }
  ],
  "outro": "아웃트로 마크다운 텍스트",
  "sources_count": 숫자
}`
}

// ─── 소스 데이터를 프롬프트용 텍스트로 변환 ──────────────────
function formatSourcesForPrompt(sources) {
  return sources.map((s, i) => {
    return `[콘텐츠 ${i + 1}]
- 제목: ${s.title}
- 출처: ${s.source} (${s.origin})
- URL: ${s.url}
- 본문:
${s.content.slice(0, 800)}
---`
  }).join('\n\n')
}

// ─── 유저 프롬프트 템플릿 ────────────────────────────────────
function buildUserPrompt(sources, settings) {
  const { topic, persona, tone, readingTime } = settings
  const sourcesText = formatSourcesForPrompt(sources)

  return `아래 수집된 콘텐츠를 기반으로 브리프 레터를 작성해주세요.

━━━━━━━━━━━━━━━━━━━━
사용자 설정
━━━━━━━━━━━━━━━━━━━━
- 주제: ${topic}
- 페르소나: ${persona}
- 톤: ${tone}
- 읽기 시간: ${readingTime}

━━━━━━━━━━━━━━━━━━━━
수집된 콘텐츠 (${sources.length}건)
━━━━━━━━━━━━━━━━━━━━
${sourcesText}

━━━━━━━━━━━━━━━━━━━━
지시사항
━━━━━━━━━━━━━━━━━━━━
위 콘텐츠를 바탕으로 사용자 설정에 맞는 브리프 레터 1건을 생성하세요.
JSON만 반환해주세요. 다른 텍스트 없이 JSON만 출력하세요.`
}

// ─── Gemini REST API 직접 호출 (자동 재시도 포함) ─────────────
async function callGemini(systemPrompt, userPrompt, apiKey, retries = 3) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`
  const body = JSON.stringify({
    system_instruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 16384,
      responseMimeType: 'application/json',
    },
  })

  for (let attempt = 1; attempt <= retries; attempt++) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      const msg = errorData?.error?.message || `HTTP ${response.status}`

      // Rate limit (429) → 대기 후 재시도
      if (response.status === 429 && attempt < retries) {
        const waitSec = Math.min(15 * attempt, 30)
        console.warn(`[Generator] Rate limited. Retry ${attempt}/${retries} in ${waitSec}s...`)
        await new Promise(r => setTimeout(r, waitSec * 1000))
        continue
      }
      throw new Error(`Gemini API error: ${msg}`)
    }

    const data = await response.json()
    const finishReason = data?.candidates?.[0]?.finishReason
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
    if (!text) {
      throw new Error('Gemini returned empty response')
    }
    if (finishReason === 'MAX_TOKENS') {
      console.warn('[Generator] Warning: response was truncated (MAX_TOKENS)')
    }
    return text
  }
}

// ─── 레터 생성 메인 함수 ────────────────────────────────────
export async function generateLetter(sources, settings, geminiApiKey) {
  const { topic, persona, tone } = settings
  console.log(`[Generator] Generating letter: topic=${topic}, persona=${persona}, tone=${tone}`)

  const systemPrompt = buildSystemPrompt()
  const userPrompt = buildUserPrompt(sources, settings)

  const responseText = await callGemini(systemPrompt, userPrompt, geminiApiKey)

  try {
    const letter = JSON.parse(responseText)
    console.log(`[Generator] Letter generated: "${letter.title}"`)
    return letter
  } catch (err) {
    // JSON 파싱 실패 시 코드블록 내 JSON 추출 시도
    const jsonMatch = responseText.match(/```json?\s*([\s\S]*?)```/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[1].trim())
    }
    console.error('[Generator] Failed to parse response:', responseText.slice(0, 200))
    throw new Error('AI response could not be parsed')
  }
}
