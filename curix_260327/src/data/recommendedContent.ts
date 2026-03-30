export interface RecommendedArticle {
  id: string
  title: string
  summary: string
  source: string
  sourceUrl: string
  publishedAt: string
  readingTime: string
  tags: string[]
  thumbnail?: string
}

// 태그별 추천 콘텐츠 매핑
const contentByTag: Record<string, RecommendedArticle[]> = {
  'AI': [
    {
      id: 'rec-1',
      title: 'OpenAI, GPT-5 출시 임박… 달라지는 3가지',
      summary: 'GPT-5는 멀티모달 추론 능력이 대폭 강화되며, 에이전트 기능이 기본 탑재될 전망입니다. 기업용 API 가격 정책도 변화합니다.',
      source: 'MIT Technology Review',
      sourceUrl: 'https://www.technologyreview.com',
      publishedAt: '2시간 전',
      readingTime: '4분',
      tags: ['AI', '테크'],
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=200&fit=crop',
    },
    {
      id: 'rec-2',
      title: 'EU AI Act 시행 6개월, 기업들은 어떻게 대응하고 있나',
      summary: '고위험 AI 시스템 분류 기준이 확정된 후, 글로벌 기업들의 컴플라이언스 전략이 본격화되고 있습니다.',
      source: 'Reuters',
      sourceUrl: 'https://www.reuters.com/technology/artificial-intelligence',
      publishedAt: '5시간 전',
      readingTime: '6분',
      tags: ['AI', '규제'],
      thumbnail: 'https://images.unsplash.com/photo-1529243856184-fd5465488984?w=400&h=200&fit=crop',
    },
    {
      id: 'rec-3',
      title: 'AI 에이전트 시대: 개발자가 알아야 할 새로운 패러다임',
      summary: '단순 챗봇을 넘어 자율적으로 작업을 수행하는 AI 에이전트가 소프트웨어 개발의 판도를 바꾸고 있습니다.',
      source: 'The Verge',
      sourceUrl: 'https://www.theverge.com/ai-artificial-intelligence',
      publishedAt: '1일 전',
      readingTime: '5분',
      tags: ['AI', '개발'],
      thumbnail: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=200&fit=crop',
    },
  ],
  '테크': [
    {
      id: 'rec-4',
      title: 'Apple, 자체 AI 칩 "M5 Ultra" 성능 벤치마크 공개',
      summary: 'NVIDIA H100 대비 추론 성능 40% 향상을 주장하며, 온디바이스 AI 전략을 가속하고 있습니다.',
      source: 'Bloomberg',
      sourceUrl: 'https://www.bloomberg.com/technology',
      publishedAt: '3시간 전',
      readingTime: '3분',
      tags: ['테크', '반도체'],
      thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=200&fit=crop',
    },
    {
      id: 'rec-5',
      title: 'React 20 RC 발표: 서버 컴포넌트의 완성',
      summary: 'React 20에서는 서버 컴포넌트가 기본값이 되며, 번들 사이즈가 평균 35% 감소합니다.',
      source: 'Vercel Blog',
      sourceUrl: 'https://vercel.com/blog',
      publishedAt: '8시간 전',
      readingTime: '4분',
      tags: ['테크', '개발'],
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop',
    },
  ],
  '스타트업': [
    {
      id: 'rec-6',
      title: '한국 AI 스타트업 "뤼튼", 시리즈 C $80M 유치',
      summary: '일본·동남아 시장 확장에 집중하며, 기업용 AI 솔루션 라인업을 강화할 계획입니다.',
      source: 'Platum',
      sourceUrl: 'https://platum.kr',
      publishedAt: '4시간 전',
      readingTime: '3분',
      tags: ['스타트업', '투자'],
      thumbnail: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=200&fit=crop',
    },
    {
      id: 'rec-7',
      title: 'YC W26 배치 분석: AI 네이티브 스타트업이 70% 차지',
      summary: 'Y Combinator 2026년 겨울 배치에서 AI 네이티브 스타트업 비중이 역대 최고를 기록했습니다.',
      source: 'TechCrunch',
      sourceUrl: 'https://techcrunch.com/category/startups',
      publishedAt: '1일 전',
      readingTime: '5분',
      tags: ['스타트업', 'AI'],
      thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=200&fit=crop',
    },
  ],
  '투자': [
    {
      id: 'rec-8',
      title: '2026 Q1 글로벌 VC 투자 리포트: AI에 집중된 $25B',
      summary: '전체 벤처 투자의 60%가 AI 관련 스타트업에 집중되었으며, 시리즈 B 이상 대형 라운드가 증가세입니다.',
      source: 'CB Insights',
      sourceUrl: 'https://www.cbinsights.com/research',
      publishedAt: '6시간 전',
      readingTime: '7분',
      tags: ['투자', 'AI'],
      thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=200&fit=crop',
    },
    {
      id: 'rec-9',
      title: '연준 금리 인하 시그널에 나스닥 사상 최고치 경신',
      summary: '6월 금리 인하 확률이 80%를 넘어서면서 기술주 중심으로 강세가 이어지고 있습니다.',
      source: 'Financial Times',
      sourceUrl: 'https://www.ft.com/markets',
      publishedAt: '2시간 전',
      readingTime: '4분',
      tags: ['투자', '경제'],
      thumbnail: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=400&h=200&fit=crop',
    },
  ],
  '핀테크': [
    {
      id: 'rec-10',
      title: '토스뱅크, 기업금융 진출 1개월… 대출 잔액 1조 돌파',
      summary: '중소기업 대출 상품이 예상보다 빠르게 성장하며, 기존 은행들의 긴장감이 높아지고 있습니다.',
      source: '한국경제',
      sourceUrl: 'https://www.hankyung.com/finance',
      publishedAt: '1시간 전',
      readingTime: '3분',
      tags: ['핀테크', '금융'],
      thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f2?w=400&h=200&fit=crop',
    },
    {
      id: 'rec-11',
      title: 'Stripe, 스테이블코인 결제 인프라 글로벌 확장',
      summary: 'USDC 기반 B2B 국제 정산 서비스가 유럽·아시아 15개국으로 확대됩니다.',
      source: 'The Block',
      sourceUrl: 'https://www.theblock.co',
      publishedAt: '12시간 전',
      readingTime: '4분',
      tags: ['핀테크', '크립토'],
      thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=200&fit=crop',
    },
  ],
  '경제': [
    {
      id: 'rec-12',
      title: '중국 경기부양 3조 위안 패키지, 실효성 논란',
      summary: '부동산·소비·수출 3축 전략이 발표되었지만, 구조적 문제 해결에는 한계가 있다는 분석입니다.',
      source: 'The Economist',
      sourceUrl: 'https://www.economist.com/china',
      publishedAt: '3시간 전',
      readingTime: '6분',
      tags: ['경제', '글로벌'],
      thumbnail: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=400&h=200&fit=crop',
    },
  ],
  '마케팅': [
    {
      id: 'rec-13',
      title: 'Google AI Overview 시대, SEO 전략은 어떻게 바뀌나',
      summary: 'AI가 검색 결과를 요약해주면서 기존 SEO 트래픽이 30% 감소한 사이트들이 속출하고 있습니다.',
      source: 'Search Engine Journal',
      sourceUrl: 'https://www.searchenginejournal.com',
      publishedAt: '5시간 전',
      readingTime: '5분',
      tags: ['마케팅', '테크'],
      thumbnail: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=200&fit=crop',
    },
  ],
  '디자인': [
    {
      id: 'rec-14',
      title: 'Figma AI 기능 정식 출시: 디자이너의 역할은 어떻게 변하나',
      summary: 'Figma의 AI 자동 레이아웃과 디자인 제안 기능이 정식 출시되며 디자인 워크플로우가 변화하고 있습니다.',
      source: 'UX Collective',
      sourceUrl: 'https://uxdesign.cc',
      publishedAt: '7시간 전',
      readingTime: '4분',
      tags: ['디자인', 'AI'],
      thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=200&fit=crop',
    },
  ],
  '개발': [
    {
      id: 'rec-15',
      title: 'Rust가 Linux 커널 공식 2차 언어로 채택된 이후 1년',
      summary: 'Rust로 작성된 커널 드라이버가 100개를 돌파하며, 시스템 프로그래밍의 패러다임이 전환되고 있습니다.',
      source: 'LWN.net',
      sourceUrl: 'https://lwn.net',
      publishedAt: '1일 전',
      readingTime: '6분',
      tags: ['개발', '테크'],
      thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910auj7?w=400&h=200&fit=crop',
    },
  ],
  '규제': [
    {
      id: 'rec-16',
      title: '한국 AI 기본법 시행령 확정… 기업이 준비해야 할 것들',
      summary: '고위험 AI 분류 기준과 영향평가 의무가 확정되었습니다. 주요 변경사항을 정리합니다.',
      source: '법률신문',
      sourceUrl: 'https://www.lawtimes.co.kr',
      publishedAt: '4시간 전',
      readingTime: '5분',
      tags: ['규제', 'AI'],
      thumbnail: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&h=200&fit=crop',
    },
  ],
  '금융': [
    {
      id: 'rec-17',
      title: 'JP모건, AI 트레이딩 비중 50%로 확대 계획',
      summary: '현재 거래량의 30%를 처리하는 AI 트레이딩 시스템을 연말까지 50%로 확대할 계획입니다.',
      source: 'Bloomberg',
      sourceUrl: 'https://www.bloomberg.com/markets',
      publishedAt: '6시간 전',
      readingTime: '3분',
      tags: ['금융', 'AI'],
      thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=200&fit=crop',
    },
  ],
}

// 기본 추천 콘텐츠 (히스토리 없을 때)
const defaultContent: RecommendedArticle[] = [
  contentByTag['AI'][0],
  contentByTag['테크'][0],
  contentByTag['스타트업'][0],
  contentByTag['투자'][1],
  contentByTag['핀테크'][0],
  contentByTag['경제'][0],
]

/**
 * 유저의 브리핑 히스토리 태그를 기반으로 관련 콘텐츠를 추천
 */
export function getRecommendedContent(userTags: string[], limit = 6): RecommendedArticle[] {
  if (userTags.length === 0) return defaultContent.slice(0, limit)

  const seen = new Set<string>()
  const result: RecommendedArticle[] = []

  // 유저 태그 기반으로 콘텐츠 수집
  for (const tag of userTags) {
    const articles = contentByTag[tag] || []
    for (const article of articles) {
      if (!seen.has(article.id)) {
        seen.add(article.id)
        result.push(article)
      }
    }
  }

  // 부족하면 기본 콘텐츠로 채움
  if (result.length < limit) {
    for (const article of defaultContent) {
      if (!seen.has(article.id)) {
        seen.add(article.id)
        result.push(article)
      }
      if (result.length >= limit) break
    }
  }

  return result.slice(0, limit)
}
