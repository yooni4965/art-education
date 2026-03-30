import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, ArrowRight, Sparkles, Search, Check, Loader2, Mail, Hash, Clock, FileText } from 'lucide-react'
import { SUGGESTIONS, ALL_TOPIC_OPTIONS, READING_TIME_OPTIONS, FREQUENCY_OPTIONS, TONE_OPTIONS } from '../data/suggestions'
import { generateLetter, type GeneratedLetter } from '../api/curix'
import { useSearchHistory } from '../hooks/useSearchHistory'
import ReactMarkdown from 'react-markdown'

const markdownComponents = {
  a: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 underline underline-offset-2" {...props}>
      {children}
    </a>
  ),
}

type Step = 'input' | 'analysis' | 'generating' | 'preview' | 'subscribe'

interface AnalysisResult {
  topics: string[]
  subtopics: string[]
  readingTime: string
  frequency: string
  tone: string
  depth: string
  reasoning: string
}

// ─── 단어 경계 매칭 (오탐 방지) ────────────────────────────
function matchWord(text: string, keyword: string): boolean {
  // 한글 키워드: 해당 단어가 독립적으로 존재하는지 확인
  // 영어 키워드: 단어 경계(\b) 또는 공백/특수문자로 구분
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const isEnglish = /^[a-zA-Z\s]+$/.test(keyword)
  if (isEnglish) {
    return new RegExp(`(?:^|\\s|[^a-zA-Z])${escaped}(?:$|\\s|[^a-zA-Z])`, 'i').test(text)
  }
  return text.includes(keyword)
}

// ─── 토픽 정의 (키워드 + 표시용 서브토픽 라벨) ──────────────
interface TopicDef {
  keywords: string[]
  subtopicLabels: Record<string, string> // keyword → 자연어 라벨
}

const TOPIC_DEFS: Record<string, TopicDef> = {
  'AI': {
    keywords: ['ai', '인공지능', 'llm', 'gpt', '머신러닝', '딥러닝', '생성형', '챗봇', 'claude', 'gemini', 'openai', 'anthropic', 'ai 규제', 'ai act'],
    subtopicLabels: {
      'ai 규제': 'AI 규제/정책', 'ai act': 'EU AI Act', 'llm': '대규모 언어모델',
      'gpt': 'GPT 시리즈', '머신러닝': '머신러닝', '딥러닝': '딥러닝',
      '생성형': '생성형 AI', 'openai': 'OpenAI', 'anthropic': 'Anthropic', 'claude': 'Claude', 'gemini': 'Gemini',
    }
  },
  '테크': {
    keywords: ['테크', '기술', '개발', '프로그래밍', '코딩', '소프트웨어', '클라우드', 'saas', '서버', '프론트엔드', '백엔드', '앱 개발', '웹 개발', 'react', 'next.js', 'typescript'],
    subtopicLabels: {
      '프론트엔드': '프론트엔드', '백엔드': '백엔드', '클라우드': '클라우드',
      'saas': 'SaaS', '앱 개발': '앱 개발', '웹 개발': '웹 개발',
      'react': 'React', 'next.js': 'Next.js', 'typescript': 'TypeScript',
    }
  },
  '커리어': {
    keywords: ['커리어', '이직', '면접', '취업', '연봉', '채용', '이력서', '포트폴리오', '직장', '성장', '역량'],
    subtopicLabels: {
      '이직': '이직 전략', '면접': '면접 준비', '취업': '취업 시장', '연봉': '연봉/보상', '채용': '채용 트렌드',
    }
  },
  '핀테크': {
    keywords: ['핀테크', '금융', '주식', '투자', '가상자산', '블록체인', '크립토', 'defi', '은행', '보험', '결제', '자산관리', '펀드'],
    subtopicLabels: {
      '가상자산': '가상자산/크립토', '블록체인': '블록체인', 'defi': 'DeFi',
      '주식': '주식 시장', '자산관리': '자산관리', '보험': '보험테크',
    }
  },
  '스타트업': {
    keywords: ['스타트업', '창업', '펀딩', '투자유치', '시리즈', '엑셀러레이터', '유니콘', '벤처', '린스타트업'],
    subtopicLabels: {
      '펀딩': '펀딩/투자유치', '창업': '창업 전략', '벤처': '벤처 생태계', '유니콘': '유니콘 기업',
    }
  },
  '디자인': {
    keywords: ['디자인', '프로덕트', 'figma', '인터페이스', '사용자경험', '브랜드 디자인', '그래픽'],
    subtopicLabels: {
      'figma': 'Figma', '프로덕트': '프로덕트 디자인', '사용자경험': 'UX 디자인',
    }
  },
  'UX': {
    keywords: ['ux', 'ui', '사용성', 'ux 리서치', 'ui 디자인', '유저 리서치'],
    subtopicLabels: { 'ux 리서치': 'UX 리서치', 'ui 디자인': 'UI 디자인' }
  },
  '마케팅': {
    keywords: ['마케팅', '그로스', '광고', 'seo', '브랜딩', '퍼포먼스', '콘텐츠 마케팅', '소셜미디어', 'sns'],
    subtopicLabels: {
      'seo': 'SEO', '그로스': '그로스해킹', '브랜딩': '브랜드 전략', '퍼포먼스': '퍼포먼스 마케팅', 'sns': 'SNS 마케팅',
    }
  },
  '비즈니스': {
    keywords: ['비즈니스', '경영', '전략', '매출', '수익', '사업', '시장 분석', '컨설팅', 'b2b', 'b2c'],
    subtopicLabels: { '시장 분석': '시장 분석', 'b2b': 'B2B', 'b2c': 'B2C' }
  },
  '글로벌': {
    keywords: ['글로벌', '해외', '미국', '중국', '유럽', '아시아', '실리콘밸리', '일본', '동남아'],
    subtopicLabels: {
      '미국': '미국 시장', '중국': '중국 시장', '유럽': '유럽 시장', '실리콘밸리': '실리콘밸리', '동남아': '동남아 시장',
    }
  },
  '경제': {
    keywords: ['경제', '거시경제', '금리', '인플레이션', '환율', '통화정책', '연준', '경기', '불황', '성장률'],
    subtopicLabels: {
      '금리': '금리 동향', '인플레이션': '인플레이션', '환율': '환율', '연준': '연준/Fed', '거시경제': '거시경제',
    }
  },
  '헬스케어': {
    keywords: ['헬스케어', '의료', '바이오', '제약', '디지털헬스', '원격의료', '건강', '웰니스'],
    subtopicLabels: { '바이오': '바이오테크', '디지털헬스': '디지털 헬스', '원격의료': '원격의료' }
  },
}

// ─── 분석 메인 함수 ───────────────────────────────────────
function analyzeInput(text: string): AnalysisResult {
  const lower = text.toLowerCase().replace(/\s+/g, ' ').trim()
  const topics: string[] = []
  const subtopics: string[] = []
  const matchedKeywords: string[] = []

  // ═══ 1. 토픽 + 서브토픽 추출 ═══
  for (const [topic, def] of Object.entries(TOPIC_DEFS)) {
    const hits = def.keywords.filter(kw => matchWord(lower, kw))
    if (hits.length > 0) {
      topics.push(topic)
      matchedKeywords.push(...hits)
      // 서브토픽: 자연어 라벨로 변환
      for (const hit of hits) {
        const label = def.subtopicLabels[hit]
        if (label && !subtopics.includes(label)) {
          subtopics.push(label)
        }
      }
    }
  }

  // "투자" → 핀테크 + 스타트업 동시 매칭 방지: 맥락으로 판별
  if (topics.includes('핀테크') && topics.includes('스타트업')) {
    const finKeywords = ['주식', '금융', '가상자산', '블록체인', '은행', '보험', '결제']
    const startupKeywords = ['창업', '펀딩', '투자유치', '시리즈', '엑셀러레이터', '벤처']
    const finScore = finKeywords.filter(k => lower.includes(k)).length
    const startupScore = startupKeywords.filter(k => lower.includes(k)).length
    if (finScore > startupScore) topics.splice(topics.indexOf('스타트업'), 1)
    else if (startupScore > finScore) topics.splice(topics.indexOf('핀테크'), 1)
  }

  // 디자인 + UX 겹치면 하나로 병합
  if (topics.includes('디자인') && topics.includes('UX')) {
    topics.splice(topics.indexOf('UX'), 1)
    if (!subtopics.includes('UX 디자인')) subtopics.push('UX 디자인')
  }

  // 토픽 없으면 입력 내용에서 명사 추출 시도
  if (!topics.length) {
    // 일반적인 키워드 감지 못했을 때 — 입력을 토픽으로 직접 사용
    const words = text.replace(/[을를이가에서으로의은는도만]/g, '').split(/\s+/).filter(w => w.length >= 2)
    if (words.length > 0) {
      topics.push(words[0])
      if (words.length > 1) subtopics.push(words.slice(1, 3).join(' '))
    } else {
      topics.push('테크')
    }
  }

  // ═══ 2. 깊이(depth) 추론 — 점수 기반 ═══
  let deepScore = 0
  let summaryScore = 0
  let curationScore = 0

  // 깊이 시그널
  const deepWords = ['깊이', '분석', '심층', '상세', '전문적', '리서치', '논문', '인사이트', '왜', '배경', '원인', '구조적', '전망', '동향']
  const summaryWords = ['간결', '빠르게', '요약', '핵심만', '간단히', '짧게', '한눈에', '60초', '1분', '3분', '간략']
  const curationWords = ['모아서', '큐레이션', '추천', '모음', '목록', '읽을거리', '아티클', '링크']

  for (const w of deepWords) { if (lower.includes(w)) deepScore += 2 }
  for (const w of summaryWords) { if (lower.includes(w)) summaryScore += 2 }
  for (const w of curationWords) { if (lower.includes(w)) curationScore += 2 }

  // 문장 길이 보너스 (깊이 시그널과 결합할 때만)
  if (text.length > 80 && deepScore > 0) deepScore += 1
  if (text.length > 100) deepScore += 1

  // 구체적 질문 패턴 감지 → deep
  if (/어떻게|왜|무엇이|차이|비교|영향|전략/.test(lower)) deepScore += 1

  // 명시적 빈도/간결 표현 → summary
  if (/매일\s*(아침|저녁|출근)/.test(lower)) summaryScore += 1

  let depth: string
  const maxScore = Math.max(deepScore, summaryScore, curationScore)
  if (maxScore === 0) {
    // 시그널 없으면 입력의 구체성으로 판단
    depth = subtopics.length >= 2 ? 'deep' : text.length > 50 ? 'deep' : 'summary'
  } else if (deepScore === maxScore) depth = 'deep'
  else if (summaryScore === maxScore) depth = 'summary'
  else depth = 'curation'

  // ═══ 3. 톤 추론 ═══
  let tone: string
  const casualWords = ['쉽게', '편하게', '재밌', '가볍게', '친근', '알기 쉽']
  const proWords = ['전문적', '심층적', '학술', '데이터 기반', '리포트', '기술적']
  const conciseWords = ['간결', '짧게', '핵심만', '불릿', '요점']

  let casualTone = 0, proTone = 0, conciseTone = 0
  for (const w of casualWords) { if (lower.includes(w)) casualTone++ }
  for (const w of proWords) { if (lower.includes(w)) proTone++ }
  for (const w of conciseWords) { if (lower.includes(w)) conciseTone++ }

  // 문체 분석: 반말/존댓말
  if (/해줘|알려줘|보여줘|정리해줘/.test(lower)) casualTone += 1
  if (/부탁드립니다|분석해주세요|제공해주세요/.test(lower)) proTone += 1

  const toneMax = Math.max(casualTone, proTone, conciseTone)
  if (toneMax === 0) {
    tone = depth === 'deep' ? '전문적이고 깊이 있는' : depth === 'summary' ? '간결하고 실용적인' : '친근하고 편안한'
  } else if (proTone === toneMax) tone = '전문적이고 깊이 있는'
  else if (conciseTone === toneMax) tone = '간결하고 실용적인'
  else tone = '친근하고 편안한'

  // ═══ 4. 빈도 추론 ═══
  let frequency: string
  if (/매일|데일리|daily|매일매일|아침마다|출근/.test(lower)) frequency = '매일'
  else if (/주간|위클리|weekly|매주|일주일에? ?한/.test(lower)) frequency = '주 1회'
  else if (/격주|2주|이주/.test(lower)) frequency = '주 1회'
  else {
    // 시그널 없으면 depth 기반
    frequency = depth === 'summary' ? '주 5회' : depth === 'deep' ? '주 2-3회' : '주 2-3회'
  }

  // ═══ 5. 읽기 시간 ═══
  let readingTime: string
  if (/1분|60초/.test(lower)) readingTime = '3분 이내'
  else if (/3분/.test(lower)) readingTime = '3분 이내'
  else if (/5분/.test(lower)) readingTime = '5분 이내'
  else if (/10분/.test(lower)) readingTime = '10분 이상'
  else readingTime = depth === 'summary' ? '3분 이내' : depth === 'deep' ? '10분 이상' : '5분 이내'

  // ═══ 6. 추론 근거 생성 (입력 맥락 반영) ═══
  const topicStr = topics.slice(0, 3).join(', ')
  const parts: string[] = []

  // 토픽 언급
  parts.push(`"${text.length > 40 ? text.slice(0, 40) + '...' : text}"에서 ${topicStr} 분야에 대한 관심을 파악했습니다.`)

  // 서브토픽이 있으면 구체적 언급
  if (subtopics.length > 0) {
    parts.push(`특히 ${subtopics.slice(0, 3).map(s => `'${s}'`).join(', ')} 영역에 구체적인 관심이 감지되었습니다.`)
  }

  // 깊이 판단 근거
  if (depth === 'deep') {
    if (deepScore > 0) parts.push('분석/심층 키워드가 포함되어 있어 깊이 있는 인사이트형으로 구성했습니다.')
    else parts.push('구체적인 주제를 언급하셔서 심층 분석이 적합할 것으로 판단했습니다.')
  } else if (depth === 'summary') {
    if (summaryScore > 0) parts.push('간결함을 원하시는 것 같아 핵심 요약형으로 구성했습니다.')
    else parts.push('빠른 파악이 중요해 보여 요약형으로 구성했습니다.')
  } else {
    parts.push('다양한 소스를 모아보는 큐레이션 형태가 적합할 것으로 판단했습니다.')
  }

  // 톤 판단 근거
  if (tone === '친근하고 편안한') parts.push('편안한 문체를 사용하셔서 친근한 톤으로 설정했습니다.')
  else if (tone === '전문적이고 깊이 있는') parts.push('전문적인 내용 전달에 맞는 톤을 설정했습니다.')

  return {
    topics: topics.slice(0, 5),
    subtopics: subtopics.slice(0, 5),
    readingTime, frequency, tone, depth,
    reasoning: parts.join(' ')
  }
}


// ─── 메인 컴포넌트 ───────────────────────────────────
export default function CreateFlow() {
  const [searchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''

  const [step, setStep] = useState<Step>(initialQuery ? 'input' : 'input')
  const [prompt, setPrompt] = useState(initialQuery)
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])
  const [readingTime, setReadingTime] = useState('')
  const [frequency, setFrequency] = useState('')
  const [tone, setTone] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [subscribed, setSubscribed] = useState(false)
  const [generatedLetter, setGeneratedLetter] = useState<GeneratedLetter | null>(null)
  const [generateError, setGenerateError] = useState<string | null>(null)
  const [generatingStep, setGeneratingStep] = useState(0)

  const pipelineSteps = [
    { label: '검색 쿼리 생성', desc: '주제를 분석하고 검색 전략을 수립합니다' },
    { label: '멀티소스 수집', desc: 'Tavily 웹 검색 + RSS 피드에서 콘텐츠를 수집합니다' },
    { label: '데이터 정제', desc: '중복 제거, 날짜 정렬, 품질 필터링을 수행합니다' },
    { label: 'AI 레터 생성', desc: 'Gemini가 수집된 콘텐츠를 편집하고 브리핑을 작성합니다' },
    { label: '결과 렌더링', desc: '마크다운 변환 및 출처 링크를 삽입합니다' },
  ]

  // 검색 이력 저장용
  const { addToHistory } = useSearchHistory()

  // 홈에서 검색어를 가져왔으면 자동으로 분석 시작
  useEffect(() => {
    if (initialQuery.trim()) {
      handleAnalyze(initialQuery)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const steps: { key: Step; label: string }[] = [
    { key: 'input', label: '주제 설정' },
    { key: 'generating', label: 'AI 분석' },
    { key: 'preview', label: '레터 생성' },
  ]
  const stepIndex = (() => {
    if (step === 'input' || step === 'analysis') return 0
    if (step === 'generating') return 1
    return 2 // preview, subscribe
  })()

  const handleAnalyze = (text?: string) => {
    const input = text || prompt
    if (!input.trim()) return
    setPrompt(input)
    setLoading(true)

    // 1.5초 분석 후 바로 생성 단계로 진입
    setTimeout(async () => {
      const analysisResult = analyzeInput(input)
      setAnalysis(analysisResult)
      setSelectedTopics(analysisResult.topics)
      if (!readingTime) setReadingTime(analysisResult.readingTime)
      if (!frequency) setFrequency(analysisResult.frequency)
      if (!tone) setTone(analysisResult.tone)

      // 바로 generating 단계로
      setGenerateError(null)
      setGeneratingStep(0)
      setStep('generating')

      const timers = [
        setTimeout(() => setGeneratingStep(1), 3000),
        setTimeout(() => setGeneratingStep(2), 10000),
        setTimeout(() => setGeneratingStep(3), 15000),
        setTimeout(() => setGeneratingStep(4), 50000),
      ]

      try {
        const depthToPersona: Record<string, 'insight' | 'summary' | 'curation'> = {
          deep: 'insight', summary: 'summary', curation: 'curation',
        }
        const result = await generateLetter({
          topic: analysisResult.topics.join(', '),
          persona: depthToPersona[analysisResult.depth || 'deep'] || 'insight',
          tone: tone || analysisResult.tone,
          readingTime: readingTime || analysisResult.readingTime,
          keywords: analysisResult.topics,
        })
        setGeneratedLetter(result.letter)

        addToHistory({
          query: input,
          topics: result.letter.topic_tags,
          tone: tone || analysisResult.tone,
          readingTime: readingTime || analysisResult.readingTime,
          letter: result.letter,
        })

        setStep('preview')
      } catch (err) {
        setGenerateError(err instanceof Error ? err.message : '레터 생성에 실패했습니다. 백엔드 서버(localhost:3001)가 실행 중인지 확인해주세요.')
        // generating 단계에 머물며 에러 표시
      } finally {
        timers.forEach(clearTimeout)
        setLoading(false)
        setGeneratingStep(0)
      }
    }, 1500)
  }

  const handlePreview = async () => {
    setLoading(true)
    setGenerateError(null)
    setGeneratingStep(0)
    setStep('generating')

    const timers = [
      setTimeout(() => setGeneratingStep(1), 3000),
      setTimeout(() => setGeneratingStep(2), 10000),
      setTimeout(() => setGeneratingStep(3), 15000),
      setTimeout(() => setGeneratingStep(4), 50000),
    ]

    try {
      const depthToPersona: Record<string, 'insight' | 'summary' | 'curation'> = {
        deep: 'insight',
        summary: 'summary',
        curation: 'curation',
      }
      const result = await generateLetter({
        topic: selectedTopics.join(', '),
        persona: depthToPersona[analysis?.depth || 'deep'] || 'insight',
        tone,
        readingTime,
        keywords: selectedTopics,
      })
      setGeneratedLetter(result.letter)

      addToHistory({
        query: prompt,
        topics: result.letter.topic_tags,
        tone,
        readingTime,
        letter: result.letter,
      })

      setStep('preview')
    } catch (err) {
      setGenerateError(err instanceof Error ? err.message : '레터 생성에 실패했습니다.')
      setStep('analysis')
    } finally {
      timers.forEach(clearTimeout)
      setLoading(false)
      setGeneratingStep(0)
    }
  }

  const handleSubscribe = () => {
    if (!email.includes('@')) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubscribed(true)
    }, 1000)
  }

  const toggleTopic = (t: string) => {
    setSelectedTopics(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t])
  }

  return (
    <div className="min-h-screen pt-16 pb-28 sm:pb-12 bg-white">
      <div className="max-w-5xl mx-auto">
      {/* ── Step Indicator ── */}
      <div className="sticky top-12 sm:top-14 z-30 bg-white/80 backdrop-blur-xl border-b border-zinc-100">
        <div className="max-w-md mx-auto px-6 py-3">
          <div className="flex items-center">
            {steps.map((s, i) => {
              const isDone = i < stepIndex
              const isCurrent = i === stepIndex
              return (
                <div key={s.key} className="flex items-center flex-1 last:flex-none">
                  {/* Step circle + label */}
                  <div className="flex flex-col items-center gap-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold transition-all duration-300 ${
                      isDone
                        ? 'bg-emerald-100 text-emerald-600'
                        : isCurrent
                          ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/25'
                          : 'bg-zinc-100 text-zinc-400'
                    }`}>
                      {isDone
                        ? <Check className="w-4 h-4" strokeWidth={3} />
                        : i + 1
                      }
                    </div>
                    <span className={`text-[11px] sm:text-[12px] whitespace-nowrap transition-colors ${
                      isDone
                        ? 'text-emerald-600 font-semibold'
                        : isCurrent
                          ? 'text-indigo-600 font-semibold'
                          : 'text-zinc-400'
                    }`}>{s.label}</span>
                  </div>
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className={`flex-1 h-[2px] mx-2 mt-[-18px] rounded-full transition-colors duration-300 ${
                      i < stepIndex ? 'bg-emerald-300' : 'bg-zinc-200'
                    }`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* ═══════════ STEP 1: INPUT ═══════════ */}
        {step === 'input' && !loading && (
          <motion.div key="input" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}
            className="max-w-[520px] mx-auto px-5 sm:px-6 flex flex-col"
            style={{ minHeight: 'calc(100dvh - 120px)', paddingBottom: '100px' }}>

            {/* 상단 여백 + 타이틀 */}
            <div className="pt-8 sm:pt-16 md:pt-24 mb-5 sm:mb-8">
              <h1 className="text-[22px] sm:text-[30px] font-bold tracking-tight text-zinc-900 leading-[1.15]">
                어떤 브리핑을<br className="sm:hidden" /> 원하세요?
              </h1>
              <p className="text-[13px] sm:text-[14px] text-zinc-400 mt-1.5">주제를 입력하면 AI가 맞춤 브리핑을 만듭니다</p>
            </div>

            {/* 검색 입력 — 미니멀 */}
            <div className="relative mb-3">
              <textarea
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleAnalyze() } }}
                placeholder="매주 AI 트렌드와 창업 이야기를 깊이 있게..."
                rows={2}
                className="w-full bg-zinc-50 rounded-xl px-4 py-3.5 text-[15px] placeholder:text-zinc-400 outline-none resize-none leading-relaxed border border-transparent focus:border-zinc-200 focus:bg-white transition-all"
              />
            </div>

            {/* 제안 칩 — 입력 없을 때 */}
            <AnimatePresence>
              {!prompt && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-wrap gap-1.5 mb-4">
                  {SUGGESTIONS.map((s, i) => (
                    <button key={i} onClick={() => setPrompt(s)}
                      className="px-3 py-1.5 rounded-lg text-[12px] text-zinc-500 bg-zinc-50 hover:bg-zinc-100 transition-colors leading-snug text-left">
                      {s}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* 옵션 — 입력 있을 때 */}
            {prompt.trim() && (
              <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 mb-6">
                {/* 읽기 시간 — 세그먼트 컨트롤 */}
                <div>
                  <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">분량</span>
                  <div className="flex mt-1.5 bg-zinc-100 rounded-lg p-0.5">
                    {READING_TIME_OPTIONS.map(o => (
                      <button key={o} onClick={() => setReadingTime(o)}
                        className={`flex-1 py-2 rounded-md text-[12px] sm:text-[13px] font-medium text-center transition-all ${
                          readingTime === o
                            ? 'bg-white text-zinc-900 shadow-sm'
                            : 'text-zinc-500 hover:text-zinc-700'
                        }`}>
                        {o}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 콘텐츠 톤 — 세그먼트 컨트롤 */}
                <div>
                  <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">톤</span>
                  <div className="flex mt-1.5 bg-zinc-100 rounded-lg p-0.5">
                    {TONE_OPTIONS.map(o => {
                      const icons: Record<string, string> = { '친근하고': '💬', '전문적이고': '📊', '간결하고': '⚡' }
                      const firstWord = o.label.split(' ')[0]
                      return (
                        <button key={o.label} onClick={() => setTone(o.label)}
                          className={`flex-1 py-2 rounded-md text-center transition-all ${
                            tone === o.label
                              ? 'bg-white text-zinc-900 shadow-sm'
                              : 'text-zinc-500 hover:text-zinc-700'
                          }`}>
                          <span className="text-[12px] sm:text-[13px] font-medium">{icons[firstWord] || ''} {firstWord}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 하단 고정 버튼 — flex-1로 밀어냄 */}
            <div className="flex-1" />
            {prompt.trim() && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="pb-24 sm:pb-12">
                <button
                  onClick={() => handleAnalyze()}
                  disabled={!prompt.trim()}
                  className="w-full h-12 rounded-xl bg-zinc-900 text-white text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-zinc-800 active:scale-[0.98] transition-all"
                >
                  브리핑 생성 <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ═══════════ LOADING (input → analysis 전환) ═══════════ */}
        {step === 'input' && loading && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="max-w-[400px] mx-auto px-6 py-32 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-zinc-400 mx-auto mb-4" />
            <p className="text-[15px] text-zinc-500">입력 내용을 분석하고 있습니다...</p>
            <p className="text-[13px] text-zinc-400 mt-1">주제, 톤, 깊이를 파악 중</p>
          </motion.div>
        )}

        {/* ═══════════ STEP 2: ANALYSIS ═══════════ */}
        {step === 'analysis' && analysis && (
          <motion.div key="analysis" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="max-w-[560px] mx-auto px-6 py-12 md:py-20">
            <button onClick={() => { setStep('input'); setLoading(false) }} className="flex items-center gap-1.5 text-[13px] text-zinc-500 hover:text-zinc-900 mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" /> 다시 입력하기
            </button>

            <div className="text-center mb-10">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6 text-emerald-600" />
              </div>
              <h2 className="text-[24px] font-semibold tracking-tight mb-2">분석이 완료되었습니다</h2>
              <p className="text-[14px] text-zinc-500">조정이 필요하면 자유롭게 수정하세요.</p>
            </div>

            <div className="bg-zinc-50 rounded-2xl p-4 mb-8 text-[14px] text-zinc-600 leading-relaxed">
              <span className="text-zinc-400 text-[12px] font-medium block mb-1">입력 내용</span>
              "{prompt}"
            </div>

            {/* Topics */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-3">
                <Hash className="w-4 h-4 text-zinc-400" />
                <span className="text-[13px] font-semibold">추출된 관심 키워드</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedTopics.map(t => (
                  <button key={t} onClick={() => toggleTopic(t)}
                    className="px-3 py-1.5 rounded-full bg-zinc-900 text-white text-[13px] font-medium flex items-center gap-1.5 hover:bg-zinc-700 transition-colors">
                    {t} <span className="text-zinc-400">&times;</span>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ALL_TOPIC_OPTIONS.filter(t => !selectedTopics.includes(t)).slice(0, 5).map(t => (
                  <button key={t} onClick={() => toggleTopic(t)}
                    className="px-3 py-1.5 rounded-full bg-white border border-zinc-200 text-[12px] text-zinc-500 hover:border-zinc-300 hover:text-zinc-700 transition-colors">
                    + {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Settings */}
            <div className="space-y-6 mb-8">
              <div>
                <div className="text-[13px] font-semibold mb-2.5 flex items-center gap-2"><Clock className="w-4 h-4 text-zinc-400" /> 발송 빈도</div>
                <div className="flex flex-wrap gap-2">
                  {FREQUENCY_OPTIONS.map(o => (
                    <button key={o} onClick={() => setFrequency(o)}
                      className={`px-4 py-2 rounded-xl text-[13px] font-medium transition-all ${frequency === o ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300'}`}>
                      {o}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[13px] font-semibold mb-2.5 flex items-center gap-2"><FileText className="w-4 h-4 text-zinc-400" /> 읽기 시간</div>
                <div className="flex flex-wrap gap-2">
                  {READING_TIME_OPTIONS.map(o => (
                    <button key={o} onClick={() => setReadingTime(o)}
                      className={`px-4 py-2 rounded-xl text-[13px] font-medium transition-all ${readingTime === o ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300'}`}>
                      {o}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-[13px] font-semibold mb-2.5">콘텐츠 톤</div>
                <div className="space-y-2">
                  {TONE_OPTIONS.map(o => (
                    <button key={o.label} onClick={() => setTone(o.label)}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${tone === o.label ? 'border-zinc-900 bg-zinc-50 ring-1 ring-zinc-900' : 'border-zinc-200 bg-white hover:border-zinc-300'}`}>
                      <div className="text-[14px] font-medium">{o.label}</div>
                      <div className="text-[12px] text-zinc-500 mt-0.5">{o.desc}</div>
                      <div className={`text-[12px] mt-2 pt-2 border-t leading-relaxed italic ${tone === o.label ? 'border-zinc-200 text-zinc-600' : 'border-zinc-100 text-zinc-400'}`}>
                        "{o.preview}"
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Reasoning */}
            <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-4 mb-8">
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" />
                <p className="text-[13px] text-indigo-700 leading-relaxed">{analysis.reasoning}</p>
              </div>
            </div>

            {generateError && (
              <div className="mb-4 p-4 rounded-2xl bg-red-50 border border-red-100 text-[13px] text-red-600">
                {generateError}
              </div>
            )}

            <button onClick={handlePreview} disabled={loading}
              className="w-full h-12 bg-zinc-900 text-white rounded-2xl text-[15px] font-semibold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all disabled:opacity-60">
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> 생성 중...</> : <>브리핑 생성하기 <ArrowRight className="w-4 h-4" /></>}
            </button>
          </motion.div>
        )}

        {/* ═══════════ STEP 3: GENERATING (파이프라인 진행) ═══════════ */}
        {step === 'generating' && (
          <motion.div key="generating" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="max-w-[480px] mx-auto px-6 py-16 md:py-24">
            <div className="text-center mb-10">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center mx-auto mb-5">
                <Loader2 className="w-7 h-7 text-indigo-600 animate-spin" />
              </div>
              <h2 className="text-[24px] font-semibold tracking-tight mb-2">브리핑을 생성하고 있습니다</h2>
              <p className="text-[14px] text-zinc-500">잠시만 기다려주세요. 보통 40~60초 정도 소요됩니다.</p>
            </div>

            {/* 설정 요약 */}
            <div className="bg-zinc-50 rounded-2xl p-4 mb-8 text-[13px] space-y-1.5">
              <div className="flex justify-between"><span className="text-zinc-400">주제</span><span className="font-medium text-zinc-700">{selectedTopics.join(', ')}</span></div>
              <div className="flex justify-between"><span className="text-zinc-400">스타일</span><span className="font-medium text-zinc-700">{analysis?.depth === 'summary' ? '요약형' : analysis?.depth === 'curation' ? '큐레이션형' : '인사이트형'}</span></div>
              <div className="flex justify-between"><span className="text-zinc-400">톤</span><span className="font-medium text-zinc-700">{tone}</span></div>
              <div className="flex justify-between"><span className="text-zinc-400">분량</span><span className="font-medium text-zinc-700">{readingTime}</span></div>
            </div>

            {/* 파이프라인 스텝퍼 */}
            <div className="bg-white rounded-2xl border border-zinc-200 p-6 space-y-4">
              {pipelineSteps.map((s, i) => {
                const isDone = i < generatingStep
                const isActive = i === generatingStep
                return (
                  <motion.div key={i} className="flex items-start gap-4"
                    initial={{ opacity: 0.5 }} animate={{ opacity: isDone || isActive ? 1 : 0.5 }}>
                    <div className={`mt-0.5 w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${
                      isDone ? 'bg-indigo-600' : isActive ? 'bg-indigo-100 border-2 border-indigo-400' : 'bg-zinc-100'
                    }`}>
                      {isDone ? (
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : isActive ? (
                        <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse" />
                      ) : (
                        <span className="text-[11px] font-bold text-zinc-400">{i + 1}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-[14px] font-semibold transition-colors ${isDone ? 'text-indigo-600' : isActive ? 'text-zinc-900' : 'text-zinc-400'}`}>
                        {s.label}
                      </p>
                      {isActive && (
                        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                          className="text-[12px] text-zinc-500 mt-1">{s.desc}</motion.p>
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>

            {generateError && (
              <div className="mt-6 p-4 rounded-2xl bg-red-50 border border-red-100 text-[13px] text-red-600 text-center">
                <p className="mb-3">{generateError}</p>
                <button
                  onClick={() => { setStep('input'); setLoading(false); setGenerateError(null) }}
                  className="px-4 py-2 bg-red-100 text-red-700 rounded-xl text-[13px] font-medium hover:bg-red-200 transition-colors"
                >
                  다시 시도하기
                </button>
              </div>
            )}
          </motion.div>
        )}

        {/* ═══════════ STEP 4: PREVIEW (실제 생성된 레터) ═══════════ */}
        {step === 'preview' && generatedLetter && (
          <motion.div key="preview" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="max-w-[700px] mx-auto px-6 py-12 md:py-20">
            <button onClick={() => setStep('analysis')} className="flex items-center gap-1.5 text-[13px] text-zinc-500 hover:text-zinc-900 mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" /> 설정 다시 조정하기
            </button>

            {/* Letter Header */}
            <div className="mb-8">
              <div className="flex flex-wrap gap-1.5 mb-3">
                {generatedLetter.topic_tags.map(tag => (
                  <span key={tag} className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-[11px] font-medium text-indigo-600">{tag}</span>
                ))}
                <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-[11px] font-medium text-zinc-500">
                  {generatedLetter.reading_time_minutes}분 읽기
                </span>
              </div>
              <h2 className="text-[28px] md:text-[34px] font-bold tracking-tight text-zinc-900 mb-2">{generatedLetter.title}</h2>
              <p className="text-[15px] text-zinc-500">{generatedLetter.subtitle}</p>
            </div>

            {/* Letter Body */}
            <div className="rounded-2xl border border-zinc-200 overflow-hidden bg-white">
              {/* Intro */}
              <div className="p-6 border-b border-zinc-100 bg-zinc-50/50">
                <div className="prose prose-sm max-w-none text-[14px] text-zinc-600 leading-relaxed">
                  <ReactMarkdown components={markdownComponents}>{generatedLetter.intro}</ReactMarkdown>
                </div>
              </div>

              {/* Sections */}
              {generatedLetter.sections.map((section, i) => (
                <div key={i} className={`p-6 ${i < generatedLetter.sections.length - 1 ? 'border-b border-zinc-100' : ''}`}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded bg-zinc-100 text-[10px] font-bold text-zinc-400 uppercase">{section.type}</span>
                    {section.title && <h3 className="text-[16px] font-bold text-zinc-900">{section.title}</h3>}
                  </div>
                  <div className="prose prose-sm max-w-none text-[14px] text-zinc-600 leading-relaxed">
                    <ReactMarkdown components={markdownComponents}>{section.content}</ReactMarkdown>
                  </div>
                </div>
              ))}

              {/* Outro */}
              <div className="p-6 border-t border-zinc-100 bg-zinc-50/50">
                <div className="prose prose-sm max-w-none text-[14px] text-zinc-500 leading-relaxed">
                  <ReactMarkdown components={markdownComponents}>{generatedLetter.outro}</ReactMarkdown>
                </div>
              </div>

              {/* Meta */}
              <div className="px-6 py-3 border-t border-zinc-100 bg-zinc-50 text-[11px] text-zinc-400 flex items-center justify-between">
                <span>{generatedLetter.sources_count}개 소스에서 수집</span>
                <span>CURIX AI 생성</span>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex gap-3">
              <button onClick={() => { setStep('subscribe') }}
                className="flex-1 h-12 bg-zinc-900 text-white rounded-2xl text-[15px] font-semibold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all">
                이 브리핑 구독하기 <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => { setGeneratedLetter(null); setStep('analysis') }}
                className="h-12 px-6 rounded-2xl border border-zinc-200 text-[14px] font-medium text-zinc-600 hover:bg-zinc-50 transition-all">
                다시 생성
              </button>
            </div>
          </motion.div>
        )}

        {/* ═══════════ STEP 4: SUBSCRIBE ═══════════ */}
        {step === 'subscribe' && !subscribed && (
          <motion.div key="subscribe" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="max-w-[480px] mx-auto px-6 py-12 md:py-20">
            <button onClick={() => setStep('preview')} className="flex items-center gap-1.5 text-[13px] text-zinc-500 hover:text-zinc-900 mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" /> 다른 옵션 보기
            </button>

            <div className="text-center mb-10">
              <div className="w-12 h-12 rounded-2xl bg-zinc-100 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-zinc-600" />
              </div>
              <h2 className="text-[24px] font-semibold tracking-tight mb-2">구독을 시작할까요?</h2>
              <p className="text-[14px] text-zinc-500">브리핑을 받을 이메일 주소를 입력해 주세요.</p>
            </div>

            {generatedLetter && (
              <div className="rounded-2xl border border-zinc-200 overflow-hidden mb-8 bg-white">
                <div className="p-5 border-b border-zinc-100 bg-zinc-50">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-600">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-medium text-zinc-400">AI 브리핑</div>
                      <h3 className="text-[16px] font-bold text-zinc-900">{generatedLetter.title}</h3>
                    </div>
                  </div>
                </div>
                <div className="p-5 space-y-2 text-[13px]">
                  <div className="flex justify-between"><span className="text-zinc-500">관심 분야</span><span className="font-medium">{selectedTopics.join(', ')}</span></div>
                  <div className="flex justify-between"><span className="text-zinc-500">발송 빈도</span><span className="font-medium">{frequency}</span></div>
                  <div className="flex justify-between"><span className="text-zinc-500">읽기 시간</span><span className="font-medium">{readingTime}</span></div>
                  <div className="flex justify-between"><span className="text-zinc-500">콘텐츠 톤</span><span className="font-medium">{tone}</span></div>
                </div>
              </div>
            )}

            <div className="relative mb-4">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') handleSubscribe() }}
                placeholder="your@email.com"
                className="w-full h-12 pl-12 pr-4 rounded-2xl border border-zinc-200 text-[15px] outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100 transition-all" />
            </div>

            <button onClick={handleSubscribe} disabled={!email.includes('@') || loading}
              className={`w-full h-12 rounded-2xl text-[15px] font-semibold flex items-center justify-center gap-2 transition-all ${
                email.includes('@') ? 'bg-zinc-900 text-white hover:bg-zinc-800' : 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
              }`}>
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>구독 시작하기 <ArrowRight className="w-4 h-4" /></>}
            </button>

            <p className="text-center text-[12px] text-zinc-400 mt-4 leading-relaxed">
              구독을 시작하면 <span className="underline">이용약관</span> 및 <span className="underline">개인정보처리방침</span>에 동의하게 됩니다.
            </p>
          </motion.div>
        )}

        {/* ═══════════ SUCCESS ═══════════ */}
        {step === 'subscribe' && subscribed && (
          <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="max-w-[480px] mx-auto px-6 py-24 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-emerald-600" />
            </motion.div>
            <h2 className="text-[26px] font-semibold tracking-tight mb-3">구독이 시작되었습니다</h2>
            <p className="text-[15px] text-zinc-500 leading-relaxed">
              <strong className="text-zinc-900">{email}</strong>으로<br />첫 번째 브리핑이 곧 도착합니다.
            </p>
            <p className="text-[13px] text-zinc-400 mt-6">
              언제든지 이메일 하단 링크를 통해 구독 설정을 변경하거나 취소할 수 있습니다.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      </div>{/* max-w-5xl */}
    </div>
  )
}
