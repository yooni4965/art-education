export interface SampleArticle {
  title: string
  summary: string
  source: string
}

export interface NewsletterSection {
  type: 'insight' | 'summary' | 'curation' | 'analysis'
  title?: string
  content: string
}

export interface NewsletterContent {
  intro: string
  sections: NewsletterSection[]
  outro: string
}

export interface FeedPost {
  id: string
  userName: string
  createdAt: string
  personaType: '요약형' | '인사이트형' | '플레이션형'
  title: string
  description: string
  topics: string[]
  frequency: string
  readingTime: string
  subscriberCount: number
  featured: boolean
  sampleArticles: SampleArticle[]
  color: string
  image: string
  newsletterContent: NewsletterContent
  summary: string
}

export const feedPosts: FeedPost[] = [
  {
    id: '1',
    userName: '김도현',
    createdAt: '2026-03-17',
    personaType: '인사이트형',
    title: 'AI 트렌드 깊이 읽기',
    description: '매주 AI 산업의 핵심 변화를 전문가 시각으로 분석합니다. EU AI Act, 빅테크 전략, 스타트업 생태계까지.',
    topics: ['AI', '테크', '규제'],
    frequency: '주 2회',
    readingTime: '8분',
    subscriberCount: 1247,
    featured: true,
    color: 'from-blue-600 to-indigo-900',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    sampleArticles: [
      { title: 'EU AI Act 시행 3개월, 기업들의 대응 현황', summary: '주요 빅테크 기업들의 컴플라이언스 전략과 실제 적용 사례를 분석합니다.', source: 'Reuters' },
      { title: 'OpenAI vs Anthropic: 안전성 경쟁의 진짜 의미', summary: 'AI 안전성 연구가 비즈니스 전략이 된 배경과 향후 영향을 살펴봅니다.', source: 'MIT Technology Review' }
    ],
    summary: '이번 주 AI 업계에서는 EU AI Act 시행 이후 기업들의 대응이 본격화되고 있으며, 오픈소스 AI 모델의 성능이 상용 모델에 근접하는 변곡점이 관측되고 있습니다.',
    newsletterContent: {
      intro: '이번 주 AI 업계의 가장 큰 화두는 EU AI Act 시행 3개월을 맞아 본격화되는 기업들의 대응 전략입니다. 동시에 오픈소스 진영의 약진이 업계 지형을 바꾸고 있습니다.',
      sections: [
        { type: 'insight', title: 'EU AI Act, 실무에서 무엇이 달라졌나', content: 'EU AI Act가 시행된 지 3개월. 초기 혼란기를 지나 기업들의 대응 패턴이 명확해지고 있습니다.\n\n**핵심 변화 3가지:**\n\n1. **리스크 분류 체계 도입** — 고위험 AI 시스템을 운영하는 기업들은 자체 감사 프로세스를 구축하기 시작했습니다. [특히 채용·신용평가·의료 분야에서 변화가 두드러집니다.](https://example.com/eu-ai-act) ((EU AI Act는 AI 시스템을 위험도에 따라 4단계로 분류합니다))\n\n2. **투명성 보고서 의무화** — 범용 AI 모델(GPAI) 제공자들은 학습 데이터와 에너지 소비에 대한 보고가 의무화되었습니다.\n\n3. **벌금 규모의 현실화** — 최대 3,500만 유로 또는 전 세계 매출의 7%까지 부과 가능한 벌금 체계가 실질적 억제력으로 작용하고 있습니다.' },
        { type: 'analysis', title: 'OpenAI vs Anthropic: 안전성이 비즈니스가 되다', content: 'AI 안전성(Safety)이 더 이상 연구실의 화두가 아닌, 핵심 비즈니스 전략이 되었습니다.\n\n> "안전한 AI를 만드는 것이 곧 더 나은 AI를 만드는 것이다"\n> — Dario Amodei, Anthropic CEO\n\nAnthropic의 Constitutional AI 접근법과 OpenAI의 Superalignment 팀의 방향성 차이는 단순한 기술 선택이 아닌 **시장 포지셔닝 전략**입니다.' }
      ],
      outro: '다음 호에서는 아시아 시장의 AI 규제 동향과 한국 기업들의 대응 전략을 다룰 예정입니다. 궁금한 주제가 있다면 언제든 피드백 보내주세요.'
    }
  },
  {
    id: '2',
    userName: '이서진',
    createdAt: '2026-03-18',
    personaType: '플레이션형',
    title: '테크 & 커리어 데일리',
    description: '개발자와 PM을 위한 매일 아침 기술 트렌드와 커리어 인사이트를 큐레이션합니다.',
    topics: ['테크', '커리어', '개발'],
    frequency: '매일',
    readingTime: '5분',
    subscriberCount: 892,
    featured: false,
    color: 'from-emerald-600 to-teal-900',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
    sampleArticles: [
      { title: 'Next.js 17 주요 변경사항 정리', summary: 'Server Actions 개선, 빌드 성능 40% 향상 등 핵심 업데이트.', source: 'Vercel Blog' },
      { title: '시니어 개발자가 되기 위한 5가지 마인드셋', summary: '기술 역량 너머 필요한 소프트 스킬과 사고방식.', source: 'First Round Review' }
    ],
    summary: '오늘의 기술 트렌드와 커리어 인사이트를 빠르게 확인하세요.',
    newsletterContent: {
      intro: '좋은 아침이에요! 오늘도 개발자와 PM에게 필요한 소식들을 모았습니다.',
      sections: [
        { type: 'curation', title: '오늘의 기술 트렌드', content: '**Next.js 17 릴리스** — Server Actions가 대폭 개선되었습니다. 빌드 성능 40% 향상과 함께 새로운 캐싱 전략이 도입되었어요.\n\n**Rust 2026 에디션 발표** — 비동기 클로저와 새로운 메모리 관리 모델이 추가됩니다.\n\n**GitHub Copilot 업데이트** — 멀티파일 편집과 테스트 자동 생성 기능이 정식 출시되었습니다.' },
        { type: 'curation', title: '커리어 인사이트', content: '**[시니어 개발자가 되기 위한 5가지 마인드셋](https://example.com)** — 코딩 실력만으로는 부족합니다. 기술 리더십, 커뮤니케이션, 비즈니스 이해가 핵심입니다.\n\n**[원격근무 3년차, 번아웃 극복기](https://example.com)** — 실제 경험에서 우러나온 실천 가능한 조언들.' }
      ],
      outro: '내일도 유용한 소식으로 찾아올게요. 좋은 하루 되세요! 🚀'
    }
  },
  {
    id: '3',
    userName: '박지원',
    createdAt: '2026-03-16',
    personaType: '요약형',
    title: '핀테크 핵심 브리프',
    description: '바쁜 금융 전문가를 위해 핀테크·투자 시장의 핵심만 3분 안에 전달합니다.',
    topics: ['핀테크', '투자', '금융'],
    frequency: '주 5회',
    readingTime: '3분',
    subscriberCount: 634,
    featured: false,
    color: 'from-slate-600 to-slate-900',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop',
    sampleArticles: [
      { title: '토스뱅크, 기업금융 진출 본격화', summary: '중소기업 대출 상품 출시로 수익 다변화 시도.', source: '한국경제' },
      { title: 'DeFi 시장 TVL, 전고점 돌파', summary: 'RWA 토큰화가 새로운 성장 동력으로 부상.', source: 'The Block' }
    ],
    summary: '토스뱅크의 기업금융 진출과 DeFi 시장의 전고점 돌파가 이번 주 핵심입니다.',
    newsletterContent: {
      intro: '금융 시장의 핵심 3가지, 빠르게 확인하세요.',
      sections: [
        { type: 'summary', title: '국내 핀테크', content: '• **토스뱅크** — 기업금융 진출 본격화. 중소기업 대출 상품 출시, 수익 다변화 시도 [한국경제]\n• **카카오페이** — 보험 비교 서비스 MAU 300만 돌파. 금융 슈퍼앱 전략 가속\n• **네이버파이낸셜** — MYDATA 기반 자산관리 서비스 정식 출시' },
        { type: 'summary', title: '글로벌 & 크립토', content: '• **DeFi TVL** — $200B 돌파, RWA(실물자산) 토큰화가 새 성장 동력\n• **Stripe** — 스테이블코인 결제 인프라 확대. USDC 기반 B2B 정산 지원\n• **JP모건** — AI 트레이딩 봇 도입 확대, 거래량의 30% AI가 처리' }
      ],
      outro: '내일도 핵심만 빠르게 전달하겠습니다.'
    }
  },
  {
    id: '4',
    userName: '최민수',
    createdAt: '2026-03-15',
    personaType: '인사이트형',
    title: '스타트업 생존 전략',
    description: '스타트업 창업자와 투자자를 위한 시장 분석, 펀딩 동향, 성장 전략을 심층 분석합니다.',
    topics: ['스타트업', '투자', '비즈니스'],
    frequency: '주 2회',
    readingTime: '7분',
    subscriberCount: 456,
    featured: false,
    color: 'from-violet-600 to-purple-900',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop',
    sampleArticles: [
      { title: '2026 한국 VC 시장 전망', summary: 'AI 스타트업 집중 투자 지속, 시리즈 B 이상 대형 라운드 증가 추세.', source: 'Platum' },
      { title: 'PMF를 찾기 전에 하지 말아야 할 3가지', summary: '조기 스케일링의 함정과 린 검증의 중요성.', source: 'Y Combinator Blog' }
    ],
    summary: '2026년 한국 VC 시장은 AI 중심으로 재편되고 있으며, 시리즈 B 이상 대형 라운드가 증가하는 추세입니다.',
    newsletterContent: {
      intro: '스타트업 생태계의 변화를 읽는 시간입니다. 이번 주는 한국 VC 시장의 구조적 변화와 PMF 검증 전략을 다룹니다.',
      sections: [
        { type: 'insight', title: '2026 한국 VC 시장, 무엇이 달라졌나', content: '한국 벤처투자 시장은 2025년 하반기부터 뚜렷한 회복세를 보이고 있습니다.\n\n**투자 트렌드 핵심:**\n\n- AI/ML 스타트업이 전체 투자의 **42%** 차지 (전년 대비 +15%p)\n- 시리즈 B 이상 대형 라운드 **전년 대비 60% 증가**\n- 반면 시드/프리시드 투자는 **20% 감소** — 초기 스타트업의 자금 조달 난이도 상승\n\n이는 투자자들이 "검증된 AI 스타트업"에 집중하는 경향을 보여줍니다.' },
        { type: 'insight', title: 'PMF 전에 하지 말아야 할 것들', content: '> "스케일링은 PMF 이후에 하는 것이다. 그 전에는 학습만 하라."\n\nY Combinator의 최신 조언을 정리하면:\n\n1. **팀 확장 금지** — PMF 전 5명 이상은 위험\n2. **마케팅 예산 금지** — 유료 광고보다 직접 대화\n3. **완벽한 코드 금지** — 버릴 각오로 빠르게 검증' }
      ],
      outro: '다음 호에서는 최근 주목받는 한국 AI 스타트업 5곳의 성장 전략을 분석합니다.'
    }
  },
  {
    id: '5',
    userName: '정하은',
    createdAt: '2026-03-14',
    personaType: '플레이션형',
    title: '마케팅 트렌드 위클리',
    description: '디지털 마케팅, 그로스, 브랜딩 분야의 최신 트렌드와 실전 사례를 큐레이션합니다.',
    topics: ['마케팅', '그로스', '브랜딩'],
    frequency: '주 1회',
    readingTime: '6분',
    subscriberCount: 378,
    featured: false,
    color: 'from-orange-500 to-red-800',
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&h=400&fit=crop',
    sampleArticles: [
      { title: '숏폼 콘텐츠 마케팅 ROI 측정법', summary: '틱톡·릴스·쇼츠 성과를 정확히 측정하는 프레임워크.', source: 'HubSpot Blog' },
      { title: '2026 SEO 트렌드: AI 시대의 검색 최적화', summary: 'AI Overview 시대, 콘텐츠 전략은 어떻게 바뀌어야 하는가.', source: 'Search Engine Journal' }
    ],
    summary: '이번 주 마케팅 업계의 핵심 트렌드를 큐레이션했습니다.',
    newsletterContent: {
      intro: '마케터의 한 주를 정리하는 시간입니다. 이번 주는 숏폼 ROI와 AI 시대 SEO 전략을 다룹니다.',
      sections: [
        { type: 'curation', title: '이번 주 필독 콘텐츠', content: '**[숏폼 콘텐츠 마케팅 ROI 측정법](https://example.com)** — 조회수가 아닌 실제 전환을 추적하는 방법. 어트리뷰션 모델 설정부터 대시보드 구성까지.\n\n**[AI 시대의 SEO: 새로운 규칙](https://example.com)** — Google AI Overview가 보편화되면서 기존 SEO 전략의 효과가 달라지고 있습니다.\n\n**[브랜드 스토리텔링의 과학](https://example.com)** — 뉴로사이언스 기반으로 분석한 효과적인 브랜드 내러티브 구조.' },
        { type: 'curation', title: '실전 케이스 스터디', content: '**당근마켓의 하이퍼로컬 마케팅 전략** — 동네 기반 커뮤니티 활성화로 MAU 2,500만 달성한 비결.\n\n**무신사의 Z세대 브랜딩** — 콘텐츠 커머스와 커뮤니티의 결합.' }
      ],
      outro: '다음 주에는 AI 마케팅 자동화 도구 비교 리뷰를 준비하고 있습니다.'
    }
  },
  {
    id: '6',
    userName: '김태영',
    createdAt: '2026-03-13',
    personaType: '요약형',
    title: '테크 뉴스 60초',
    description: '1분 안에 오늘의 테크 뉴스 핵심을 파악하세요. 바쁜 당신을 위한 초압축 브리핑.',
    topics: ['테크', 'AI', '비즈니스'],
    frequency: '매일',
    readingTime: '1분',
    subscriberCount: 2103,
    featured: true,
    color: 'from-zinc-700 to-zinc-950',
    image: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=600&h=400&fit=crop',
    sampleArticles: [
      { title: 'Apple, AI 칩 자체 개발 가속', summary: 'TSMC 독점 의존 탈피 시도.', source: 'Bloomberg' },
      { title: 'Anthropic, $5B 라운드 클로즈', summary: '포스트머니 밸류에이션 $60B.', source: 'The Information' }
    ],
    summary: 'Apple AI 칩 자체 개발, Anthropic $5B 라운드, 한국 AI 규제 초안 발표.',
    newsletterContent: {
      intro: '60초 테크 브리핑, 시작합니다.',
      sections: [
        { type: 'summary', content: '🍎 **Apple** — AI 전용 칩 자체 개발 가속. TSMC 독점 의존 탈피 시도\n\n🤖 **Anthropic** — $5B 라운드 클로즈. 밸류에이션 $60B 돌파\n\n🇰🇷 **한국** — AI 기본법 시행령 초안 발표. 고위험 AI 분류 기준 확정\n\n📱 **삼성** — Galaxy AI 2.0 발표. 온디바이스 AI 성능 2배 향상\n\n💰 **VC** — 글로벌 AI 투자 Q1 $25B 돌파. 전년 동기 대비 +80%' }
      ],
      outro: '내일도 60초에 핵심만 전달합니다.'
    }
  },
  {
    id: '7',
    userName: '이준호',
    createdAt: '2026-03-12',
    personaType: '인사이트형',
    title: '글로벌 경제 인사이트',
    description: '세계 경제의 흐름을 읽는 깊이 있는 분석. 거시경제, 통화정책, 산업 구조 변화를 다룹니다.',
    topics: ['경제', '글로벌', '금융'],
    frequency: '주 2회',
    readingTime: '10분',
    subscriberCount: 521,
    featured: false,
    color: 'from-amber-600 to-yellow-900',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&h=400&fit=crop',
    sampleArticles: [
      { title: '연준 금리 인하의 진짜 의미', summary: '금리 인하가 자산 시장과 실물 경제에 미치는 영향 분석.', source: 'Financial Times' },
      { title: '중국 경기부양 패키지의 구조', summary: '부동산·소비·수출 3축 전략의 실효성 평가.', source: 'The Economist' }
    ],
    summary: '연준의 금리 인하 시그널과 중국의 경기부양 패키지가 글로벌 시장의 변수입니다.',
    newsletterContent: {
      intro: '글로벌 경제의 두 축인 미국과 중국에서 동시에 중요한 변화가 감지되고 있습니다.',
      sections: [
        { type: 'analysis', title: '연준 금리 인하, 이번엔 진짜인가', content: '연준이 6월 금리 인하를 시사한 이후, 시장은 빠르게 반응하고 있습니다.\n\n**핵심 지표:**\n- CME FedWatch 도구 기준 6월 인하 확률: **78%**\n- 10년물 국채 수익률: 3.85% (2주 전 대비 -25bp)\n- S&P 500: 사상 최고치 경신\n\n하지만 주의할 점이 있습니다. 인플레이션의 마지막 1마일이 가장 어렵다는 것이 역사적 교훈입니다.' },
        { type: 'analysis', title: '중국 경기부양의 실체', content: '중국 국무원이 발표한 경기부양 패키지의 규모는 약 3조 위안(약 550조 원)입니다.\n\n**3축 전략:**\n1. 부동산 — 모기지 금리 인하 + 재고 매입\n2. 소비 — 가전·자동차 보조금 확대\n3. 수출 — 첨단 제조업 세제 혜택' }
      ],
      outro: '다음 호에서는 한국 경제에 미치는 영향과 투자 전략을 다룹니다.'
    }
  },
  {
    id: '8',
    userName: '한소영',
    createdAt: '2026-03-11',
    personaType: '플레이션형',
    title: '디자인 & 프로덕트 위클리',
    description: 'UI/UX 디자인, 프로덕트 매니지먼트의 최신 트렌드와 영감을 모아 전달합니다.',
    topics: ['디자인', 'UX', '프로덕트'],
    frequency: '주 1회',
    readingTime: '5분',
    subscriberCount: 289,
    featured: false,
    color: 'from-pink-500 to-rose-900',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
    sampleArticles: [
      { title: 'Apple Liquid Glass가 UX에 미친 영향', summary: '글래스모피즘의 진화와 디자인 시스템의 변화.', source: 'UX Collective' },
      { title: '프로덕트 매니저의 AI 활용법', summary: 'PM 업무에서 AI를 효과적으로 활용하는 실전 가이드.', source: 'Lenny\'s Newsletter' }
    ],
    summary: '이번 주 디자인과 프로덕트 분야의 주목할 만한 콘텐츠를 모았습니다.',
    newsletterContent: {
      intro: '디자이너와 PM을 위한 주간 큐레이션입니다. 이번 주는 Apple의 새로운 디자인 언어와 AI 시대의 PM 역할을 살펴봅니다.',
      sections: [
        { type: 'curation', title: '디자인 트렌드', content: '**[Apple Liquid Glass 분석](https://example.com)** — Apple이 WWDC 2025에서 선보인 Liquid Glass 디자인 시스템이 업계에 미친 영향을 분석합니다.\n\n**[2026 컬러 트렌드](https://example.com)** — Pantone 올해의 색상과 디지털 프로덕트에서의 적용 사례.\n\n**[마이크로 인터랙션 베스트 프랙티스](https://example.com)** — 사용자 경험을 결정짓는 작은 디테일들.' },
        { type: 'curation', title: '프로덕트 인사이트', content: '**[PM의 AI 활용 실전 가이드](https://example.com)** — PRD 작성, 사용자 리서치, 데이터 분석에 AI를 통합하는 방법.\n\n**[B2B SaaS의 온보딩 혁신](https://example.com)** — Notion, Linear, Figma가 도입한 새로운 온보딩 패턴 비교.' }
      ],
      outro: '영감이 되는 한 주를 보내세요. 추천하고 싶은 콘텐츠가 있다면 공유해주세요!'
    }
  }
]
