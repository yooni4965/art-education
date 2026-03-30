// CURIX AI 브리핑 콘텐츠 — AI 에디토리얼 팀이 작성한 자체 브리핑 아티클

export type Category = '테크 & 과학' | '비즈니스' | '예술 & 문화' | '스포츠' | '엔터테인먼트'

export interface CurixArticle {
  id: string
  title: string
  summary: string
  content: string
  category: Category
  tags: string[]
  readingTime: string
  publishedAt: string
  publishedDate: string
  popularity: number
  viewCount: number
  saveCount: number
  thumbnail: string
  personalizationSignals: {
    level1_tags: string[]
    level2_clickPattern: string[]
    level3_behaviorType: 'deep-read' | 'quick-scan' | 'save-for-later'
    level4_intent: string
    level4_context: 'morning' | 'lunch' | 'evening' | 'weekend'
  }
}

export interface PersonalizedArticle extends CurixArticle {
  recommendationReason: {
    primaryLevel: 1 | 2 | 3 | 4
    explanation: string
    score: number
  }
}

// ---------------------------------------------------------------------------
// Articles
// ---------------------------------------------------------------------------

export const curixArticles: CurixArticle[] = [
  // =========================================================================
  // 테크 & 과학
  // =========================================================================
  {
    id: 'tech-001',
    title: 'GPT-5가 바꿀 5가지 산업, 그리고 사라질 직업들',
    summary: 'OpenAI의 차세대 모델 GPT-5가 공개를 앞두고 있다. 의료, 법률, 교육, 금융, 창작 등 5개 산업에서 예상되는 변화와 그 이면의 고용 충격을 분석했다.',
    content: `## 범용 AI의 시대가 열린다

OpenAI가 2026년 상반기 출시를 예고한 GPT-5는 단순한 버전 업그레이드가 아니다. 멀티모달 추론 능력이 비약적으로 향상되면서, 기존에 '인간만 할 수 있다'고 여겨지던 영역까지 침투할 전망이다. 특히 의료 영상 판독과 법률 문서 분석에서는 이미 전문가 수준을 넘어선 벤치마크가 공개됐다.

## 5대 산업별 임팩트

**의료**: 영상의학과 전문의 업무의 60%를 자동화할 수 있다는 연구 결과가 나왔다. 다만 최종 판단은 여전히 인간 의사의 몫이다. **법률**: 계약서 검토와 판례 분석은 이미 AI가 더 빠르고 정확하다. 로펌들은 주니어 변호사 채용을 줄이는 대신 AI 운영 전문가를 뽑기 시작했다. **교육**: 개인 맞춤형 튜터링이 현실화되면서 사교육 시장의 판도가 바뀔 수 있다.

## 사라지는 직업, 새로 생기는 직업

McKinsey의 최신 보고서에 따르면 2028년까지 전 세계적으로 약 3억 개의 일자리가 영향을 받는다. 하지만 동시에 AI 트레이너, 프롬프트 엔지니어, AI 윤리 감사관 등 새로운 직군이 빠르게 성장하고 있다. 핵심은 '대체'가 아니라 '재배치'다.

## CURIX의 시각

기술 자체보다 중요한 건 제도적 준비다. 한국은 AI 규제 프레임워크가 아직 초기 단계에 머물러 있어, 산업 변화 속도를 제도가 따라가지 못할 위험이 크다.`,
    category: '테크 & 과학',
    tags: ['AI', 'GPT-5', 'OpenAI', '일자리', '자동화', '미래직업'],
    readingTime: '7분',
    publishedAt: '2시간 전',
    publishedDate: '2026-03-26T06:00:00Z',
    popularity: 95,
    viewCount: 14200,
    saveCount: 1890,
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['AI', '테크', '미래직업', '자동화'],
      level2_clickPattern: ['테크 & 과학', '비즈니스'],
      level3_behaviorType: 'deep-read',
      level4_intent: '기술 트렌드 파악 및 커리어 전략 수립',
      level4_context: 'morning',
    },
  },
  {
    id: 'tech-002',
    title: '양자컴퓨터, 드디어 실용화 단계에 접어들다',
    summary: 'Google의 Willow 칩 이후 IBM과 Microsoft가 잇따라 상용 양자 클라우드를 발표했다. 양자 우위가 실험실을 넘어 산업 현장으로 옮겨가고 있다.',
    content: `## 실험실에서 데이터센터로

2025년 말 Google이 공개한 Willow 칩은 양자 오류 보정에서 획기적인 성과를 보여줬다. 이를 계기로 2026년 초 IBM은 1,121큐비트 프로세서 'Condor'를 탑재한 양자 클라우드 서비스를 상용화했고, Microsoft도 Azure Quantum에 토폴로지컬 큐비트 기반 시스템을 추가했다.

## 어디에 쓰이나

현재 가장 빠르게 적용되는 분야는 신약 개발과 물류 최적화다. 제약사 Pfizer는 양자 시뮬레이션으로 후보 물질 탐색 기간을 기존 18개월에서 4개월로 단축했다고 발표했다. 물류 기업 Maersk은 양자 알고리즘으로 글로벌 운항 경로를 최적화해 연간 연료비 12%를 절감했다.

## 한국의 양자 경쟁력

한국은 아직 양자컴퓨터 하드웨어에서 뒤처져 있지만, 양자 암호통신과 양자 소프트웨어 분야에서는 강점을 보이고 있다. SK텔레콤은 세계 최초로 상용 양자암호 네트워크를 구축했고, 카이스트 출신 스타트업들이 양자 알고리즘 최적화 분야에서 주목받고 있다.

## 남은 과제

양자컴퓨터가 기존 암호체계를 무력화할 수 있다는 점은 양날의 검이다. 포스트 양자 암호(PQC)로의 전환이 시급하며, 미국 NIST는 이미 PQC 표준을 확정했다.`,
    category: '테크 & 과학',
    tags: ['양자컴퓨터', 'Google', 'IBM', '신약개발', '양자암호'],
    readingTime: '6분',
    publishedAt: '5시간 전',
    publishedDate: '2026-03-26T03:00:00Z',
    popularity: 82,
    viewCount: 8900,
    saveCount: 1120,
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['양자컴퓨터', '하드웨어', '과학', '보안'],
      level2_clickPattern: ['테크 & 과학'],
      level3_behaviorType: 'deep-read',
      level4_intent: '최신 기술 동향 파악',
      level4_context: 'morning',
    },
  },
  {
    id: 'tech-003',
    title: '한국 반도체, AI 칩 전쟁에서 살아남는 법',
    summary: 'NVIDIA 독주 속에서 삼성과 SK하이닉스가 택한 전략은 다르다. HBM4 경쟁과 AI 반도체 생태계 재편을 짚어본다.',
    content: `## NVIDIA 독주의 그림자

NVIDIA의 AI 가속기 시장 점유율은 85%를 넘어섰다. Blackwell 아키텍처 기반 B200은 출시 전부터 2년치 물량이 선주문으로 소진됐다. 이 독주 체제에서 한국 반도체 기업들은 어떤 카드를 들고 있을까.

## HBM4: 메모리의 반격

SK하이닉스는 HBM4 양산을 2026년 하반기로 앞당겼다. 기존 HBM3E 대비 대역폭이 2배 이상 늘어나면서, AI 모델 학습에서 병목이 되던 메모리 문제를 획기적으로 개선할 전망이다. 삼성전자도 HBM4 개발을 가속화하며 수율 문제를 해결했다는 소식이 전해진다.

## 시스템 반도체로의 전환

메모리에만 의존할 수 없다는 위기감도 커지고 있다. 삼성 파운드리는 2nm GAA 공정에서 TSMC와의 격차를 좁히기 위해 공격적인 투자를 단행했다. 한편 국내 팹리스 스타트업 리벨리온과 사피온은 자체 AI 추론 칩을 개발해 글로벌 시장에 도전장을 내밀었다.

## CURIX 분석

AI 칩 전쟁의 핵심은 단일 칩 성능이 아니라 '생태계'다. NVIDIA의 진짜 해자는 CUDA 생태계이며, 한국 기업이 이를 넘으려면 오픈소스 소프트웨어 스택과 개발자 커뮤니티 구축이 필수적이다.`,
    category: '테크 & 과학',
    tags: ['반도체', 'AI칩', 'HBM', '삼성', 'SK하이닉스', 'NVIDIA'],
    readingTime: '8분',
    publishedAt: '오늘',
    publishedDate: '2026-03-26T00:00:00Z',
    popularity: 91,
    viewCount: 12500,
    saveCount: 1650,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['반도체', 'AI', '삼성', 'SK하이닉스', '투자'],
      level2_clickPattern: ['테크 & 과학', '비즈니스'],
      level3_behaviorType: 'save-for-later',
      level4_intent: '투자 결정을 위한 산업 분석',
      level4_context: 'evening',
    },
  },
  {
    id: 'tech-004',
    title: 'SpaceX Starship 7차 시험비행, 달 궤도 진입 성공',
    summary: 'SpaceX가 Starship 7차 시험비행에서 달 궤도 진입에 성공했다. 2028년 아르테미스 III 임무의 현실성이 한층 높아졌다.',
    content: `## 역사적인 순간

3월 22일, SpaceX의 Starship은 7차 시험비행에서 처음으로 달 궤도에 진입하는 데 성공했다. 약 5일간의 비행 끝에 달 궤도를 2바퀴 돌고 지구로 귀환했으며, Super Heavy 부스터의 회수도 완벽하게 이뤄졌다.

## 아르테미스 프로그램에 미치는 영향

NASA의 아르테미스 III 임무에서 Starship은 달 착륙선으로 사용될 예정이다. 이번 시험비행 성공으로 2028년 유인 달 착륙 일정이 현실적인 목표로 재확인됐다. NASA 국장은 "일정대로 진행할 수 있다는 확신이 생겼다"고 밝혔다.

## 우주 경제의 새 지평

Starship의 화물 적재 능력은 기존 로켓의 10배 이상이며, 발사 비용은 1/50 수준으로 낮출 수 있다. 이는 우주 태양광 발전, 소행성 채굴, 우주 제조업 같은 분야를 경제적으로 실현 가능하게 만든다.

## 한국의 우주 산업

한국도 누리호 고도화와 민간 발사체 개발에 속도를 내고 있다. 이노스페이스, 페리지항공우주 등 스타트업이 소형 위성 발사 시장을 노리고 있지만, SpaceX와의 기술 격차는 여전히 크다.`,
    category: '테크 & 과학',
    tags: ['SpaceX', 'Starship', '우주', '달탐사', '아르테미스'],
    readingTime: '5분',
    publishedAt: '어제',
    publishedDate: '2026-03-25T10:00:00Z',
    popularity: 78,
    viewCount: 7200,
    saveCount: 890,
    thumbnail: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['우주', 'SpaceX', '과학', '탐사'],
      level2_clickPattern: ['테크 & 과학'],
      level3_behaviorType: 'quick-scan',
      level4_intent: '과학 교양 및 호기심 충족',
      level4_context: 'lunch',
    },
  },
  {
    id: 'tech-005',
    title: '뇌-컴퓨터 인터페이스, Neuralink 너머의 세계',
    summary: 'Neuralink만이 BCI의 전부가 아니다. 비침습 BCI 기술이 빠르게 발전하면서 의료와 일상 모두에서 혁신이 일어나고 있다.',
    content: `## 침습에서 비침습으로

Neuralink의 뇌 임플란트가 세간의 주목을 받고 있지만, BCI 기술의 진짜 대중화는 비침습 방식에서 올 가능성이 크다. Synchron의 혈관 내 삽입형 BCI는 수술 위험을 크게 줄이면서도 높은 정밀도를 보여주고 있다.

## 의료 현장의 변화

척수 손상 환자가 생각만으로 로봇 팔을 움직이고, ALS 환자가 분당 60단어를 타이핑하는 일이 현실이 됐다. 스위스 EPFL 연구팀은 BCI와 전기 자극을 결합해 하반신 마비 환자의 보행을 복원하는 데 성공했다.

## 일상으로의 확장

Meta는 손목 밴드 형태의 EMG 센서로 생각만으로 AR 글래스를 조작하는 기술을 시연했다. 아직 '의도'를 읽는 수준이지 '생각'을 읽는 건 아니지만, 입력 장치의 패러다임 전환이 시작되고 있다.

## 윤리적 질문

뇌 데이터는 궁극의 개인정보다. 누가 이 데이터를 소유하고, 어떻게 보호할 것인지에 대한 법적 프레임워크는 아직 존재하지 않는다. 기술이 윤리를 앞지르는 전형적인 사례가 될 수 있다.`,
    category: '테크 & 과학',
    tags: ['BCI', 'Neuralink', '뇌과학', '의료기술', '비침습'],
    readingTime: '6분',
    publishedAt: '어제',
    publishedDate: '2026-03-25T07:00:00Z',
    popularity: 72,
    viewCount: 6100,
    saveCount: 780,
    thumbnail: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['BCI', '뇌과학', '의료', '웨어러블'],
      level2_clickPattern: ['테크 & 과학'],
      level3_behaviorType: 'deep-read',
      level4_intent: '기술의 사회적 영향 이해',
      level4_context: 'evening',
    },
  },

  // =========================================================================
  // 비즈니스
  // =========================================================================
  {
    id: 'biz-001',
    title: '2026 상반기 VC 투자 지형도: 돈은 어디로 흐르나',
    summary: '2026년 상반기 글로벌 VC 투자 데이터를 분석했다. AI 인프라, 기후테크, 디지털 헬스케어가 3강 구도를 형성하고 있다.',
    content: `## 투자 한파 끝, 선별적 회복

2024-2025년의 투자 한파를 지나 2026년 상반기 글로벌 VC 투자가 회복세를 보이고 있다. 다만 이전의 '묻지마 투자'와는 다르다. 투자자들은 명확한 수익 모델과 기술적 해자를 가진 기업에만 집중하고 있다.

## 3대 투자 테마

**AI 인프라**: 모델 학습이 아닌 추론 최적화, 엣지 AI, AI 에이전트 플랫폼에 자금이 몰리고 있다. 이 분야의 상반기 투자 규모는 전년 동기 대비 340% 증가했다. **기후테크**: 탄소 포집, 차세대 배터리, 그린 수소 분야가 주목받고 있다. EU의 탄소국경세 시행이 투자 촉매 역할을 했다. **디지털 헬스케어**: AI 신약 개발과 원격 의료 플랫폼이 여전히 강세다.

## 한국 스타트업 투자 현황

한국 스타트업 투자 시장도 조심스럽게 회복 중이다. 특히 AI SaaS와 로봇공학 분야에서 시리즈 B 이상 대형 투자가 이뤄지고 있다. 다만 시드·시리즈 A 단계는 여전히 어려운 상황으로, 초기 스타트업의 양극화가 심화되고 있다.

## CURIX 전망

하반기에는 AI 에이전트, 합성 생물학, 우주 경제 관련 스타트업에 대한 관심이 커질 것으로 예상된다. 특히 AI 에이전트는 SaaS를 대체할 다음 패러다임으로 주목받고 있다.`,
    category: '비즈니스',
    tags: ['VC', '투자', '스타트업', 'AI', '기후테크'],
    readingTime: '7분',
    publishedAt: '3시간 전',
    publishedDate: '2026-03-26T05:00:00Z',
    popularity: 88,
    viewCount: 11200,
    saveCount: 1560,
    thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['투자', 'VC', '스타트업', '트렌드'],
      level2_clickPattern: ['비즈니스', '테크 & 과학'],
      level3_behaviorType: 'save-for-later',
      level4_intent: '투자 결정을 위한 분석',
      level4_context: 'morning',
    },
  },
  {
    id: 'biz-002',
    title: '토스의 다음 수: 기업금융의 판을 뒤집다',
    summary: '토스가 기업금융(B2B 핀테크) 시장에 본격 진출한다. 급여 관리, 법인카드, 경비 처리를 하나로 묶는 전략을 분석했다.',
    content: `## 소비자에서 기업으로

토스는 개인 금융 슈퍼앱으로 4,000만 사용자를 확보한 뒤, 이제 기업 금융으로 영토를 확장하고 있다. '토스 비즈니스' 플랫폼을 통해 급여 관리, 법인카드, 경비 처리, 세금 신고를 하나의 앱에서 처리할 수 있게 만든다는 전략이다.

## 기존 시장의 문제

한국의 중소기업 금융은 아직도 공인인증서와 팩스가 돌아다니는 세계다. 급여 이체는 은행 방문이 필요하고, 경비 처리는 엑셀 파일로 이뤄진다. 토스는 이 비효율을 공략한다. 이미 50만 개 사업자가 '토스 비즈니스'를 사용 중이며, 연간 거래액은 30조 원을 넘어섰다.

## 경쟁 구도

네이버페이와 카카오페이도 B2B 시장을 노리고 있고, 전통 은행들도 디지털 전환을 가속화하고 있다. 하지만 UX에서 토스의 우위는 압도적이다. 기업 금융의 사용자 경험이 개인 금융만큼 매끄러워지면, 시장 재편은 불가피하다.

## 리스크 요인

수익성이 관건이다. 기업 금융은 개인 금융보다 고객 획득 비용이 높고, 규제도 까다롭다. 또한 대기업 시장은 SAP, Oracle 같은 기존 ERP와의 경쟁이 불가피하다.`,
    category: '비즈니스',
    tags: ['토스', '핀테크', 'B2B', '기업금융', '스타트업'],
    readingTime: '6분',
    publishedAt: '오늘',
    publishedDate: '2026-03-26T01:00:00Z',
    popularity: 85,
    viewCount: 9800,
    saveCount: 1340,
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['핀테크', '토스', '스타트업', 'B2B'],
      level2_clickPattern: ['비즈니스'],
      level3_behaviorType: 'deep-read',
      level4_intent: '비즈니스 전략 인사이트',
      level4_context: 'morning',
    },
  },
  {
    id: 'biz-003',
    title: '일본 엔화 급등, 한국 수출기업에 미치는 영향',
    summary: '일본은행의 기준금리 인상으로 엔화가 급등하고 있다. 한국 수출기업의 가격 경쟁력에 미치는 영향과 수혜 업종을 분석했다.',
    content: `## 엔저 시대의 종말

일본은행(BOJ)이 기준금리를 0.75%로 인상하면서 엔/달러 환율이 125엔대로 급등했다. 2022년부터 이어진 초엔저 시대가 끝나고 있다. 이는 글로벌 금융 시장과 한국 수출기업 모두에 중대한 변화를 의미한다.

## 한국 수출기업 영향

엔화 강세는 한국 수출기업에 양날의 검이다. **수혜 업종**: 자동차, 철강, 조선업은 일본과 직접 경쟁하는 분야로, 가격 경쟁력이 상대적으로 개선된다. 현대차와 기아는 미국·유럽 시장에서 도요타·혼다 대비 가격 우위를 되찾을 수 있다. **타격 업종**: 일본산 부품·소재를 수입하는 전자·기계 업종은 원가 상승 압력을 받는다.

## 환율 전쟁의 새 국면

미국 연준의 금리 인하와 일본의 금리 인상이 동시에 진행되면서 글로벌 자금 흐름이 요동치고 있다. 캐리 트레이드 청산이 가속화될 경우 신흥국 금융 시장에 충격이 올 수 있다.

## 투자 시사점

엔화 강세 수혜주와 엔화 헤지 ETF에 대한 관심이 높아지고 있다. 다만 BOJ의 추가 금리 인상 여부가 불확실하므로, 단기 트레이딩보다는 중장기 포지션이 유리하다.`,
    category: '비즈니스',
    tags: ['환율', '엔화', '수출', '투자', '금리'],
    readingTime: '5분',
    publishedAt: '6시간 전',
    publishedDate: '2026-03-26T02:00:00Z',
    popularity: 76,
    viewCount: 7800,
    saveCount: 920,
    thumbnail: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['환율', '투자', '수출', '경제', '금융'],
      level2_clickPattern: ['비즈니스'],
      level3_behaviorType: 'quick-scan',
      level4_intent: '투자 결정을 위한 분석',
      level4_context: 'morning',
    },
  },
  {
    id: 'biz-004',
    title: '리모트 워크 2.0: 사무실이 사라진 기업들의 3년 후',
    summary: '완전 원격근무를 도입한 기업들의 3년간 성과를 추적했다. 생산성, 이직률, 혁신 지표에서 놀라운 결과가 나왔다.',
    content: `## 실험에서 검증으로

2023년 "사무실 복귀" 열풍 속에서도 완전 원격근무를 고수한 기업들이 있다. GitLab, Zapier, Buffer 같은 글로벌 기업과 한국의 당근, 뱅크샐러드 등이 대표적이다. 3년이 지난 지금, 그 결과가 데이터로 나오고 있다.

## 데이터가 말하는 것

Stanford 연구팀의 종단 연구에 따르면, 완전 원격근무 기업의 직원 생산성은 대면 기업 대비 13% 높았고, 이직률은 35% 낮았다. 반면 '혁신 지표'(특허 출원, 신제품 출시)에서는 대면 기업이 22% 높은 성과를 보였다.

## 하이브리드의 부상

결국 "원격 vs 대면"의 이분법은 의미가 없다. 성공한 기업들은 업무 유형에 따라 유연하게 전환하는 '구조화된 하이브리드' 모델을 채택하고 있다. 집중 업무는 재택, 브레인스토밍은 대면, 일상 협업은 비동기 커뮤니케이션이라는 공식이 정착되고 있다.

## 한국의 현실

한국은 여전히 대면 근무 문화가 강하다. 하지만 MZ세대의 선호와 인재 유치 경쟁이 기업들을 변화시키고 있다. 특히 IT 업계에서는 원격근무 옵션이 없으면 인재 영입 자체가 어려워지는 추세다.`,
    category: '비즈니스',
    tags: ['원격근무', '하이브리드', '생산성', '조직문화', 'HR'],
    readingTime: '6분',
    publishedAt: '어제',
    publishedDate: '2026-03-25T08:00:00Z',
    popularity: 68,
    viewCount: 5400,
    saveCount: 720,
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['원격근무', '조직문화', 'HR', '생산성'],
      level2_clickPattern: ['비즈니스'],
      level3_behaviorType: 'save-for-later',
      level4_intent: '경영 전략 및 조직 운영 인사이트',
      level4_context: 'lunch',
    },
  },
  {
    id: 'biz-005',
    title: '쿠팡의 동남아 전략: 로켓배송은 바다를 건널 수 있을까',
    summary: '쿠팡이 대만에 이어 동남아 시장 진출을 본격화한다. Shopee·Lazada와의 경쟁에서 한국형 풀필먼트가 통할지 분석했다.',
    content: `## 로켓배송의 해외 도전

쿠팡이 대만 시장에서의 성공을 발판으로 동남아 진출을 가속화하고 있다. 올해 초 베트남 호치민에 첫 풀필먼트 센터를 설립했고, 하반기에는 태국과 말레이시아 진출이 예정되어 있다.

## 차별화 전략

동남아 이커머스 시장은 Shopee와 Lazada가 양분하고 있지만, 배송 품질은 열악하다. 평균 배송 기간이 5-7일인 시장에서 쿠팡은 '익일 배송'을 무기로 내세운다. 대만에서 이 전략이 먹혔다. 대만 진출 2년 만에 이커머스 시장점유율 3위를 달성했다.

## 난관과 리스크

동남아는 대만과 다르다. 물류 인프라가 부족하고, 섬이 많은 지리적 특성(인도네시아 1만 7천 개 섬), 복잡한 규제 환경이 변수다. 또한 현지 경쟁자들은 이미 라이브 커머스, 소셜 커머스 등 새로운 형태로 진화하고 있다.

## 투자자 시각

월가는 쿠팡의 해외 확장에 대해 엇갈린 시각을 보이고 있다. 한쪽은 TAM(Total Addressable Market) 확대로 기업가치 재평가를 기대하고, 다른 쪽은 막대한 초기 투자로 인한 수익성 악화를 우려한다.`,
    category: '비즈니스',
    tags: ['쿠팡', '이커머스', '동남아', '물류', '해외진출'],
    readingTime: '5분',
    publishedAt: '어제',
    publishedDate: '2026-03-25T05:00:00Z',
    popularity: 74,
    viewCount: 6600,
    saveCount: 810,
    thumbnail: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['이커머스', '쿠팡', '동남아', '물류'],
      level2_clickPattern: ['비즈니스'],
      level3_behaviorType: 'quick-scan',
      level4_intent: '기업 전략 분석',
      level4_context: 'lunch',
    },
  },

  // =========================================================================
  // 예술 & 문화
  // =========================================================================
  {
    id: 'culture-001',
    title: 'AI 아트의 경계: 저작권 논쟁의 현주소',
    summary: 'AI가 만든 작품은 누구의 것인가. 미국·EU·한국의 판례와 입법 동향을 정리하고, 창작자들의 목소리를 담았다.',
    content: `## 창작의 정의가 흔들린다

2026년 초, 미국 연방법원은 AI가 생성한 이미지에 저작권을 부여할 수 없다는 판결을 재확인했다. 하지만 동시에 "인간이 AI를 도구로 사용해 충분한 창작적 기여를 한 경우"에는 저작권을 인정한다는 단서를 달았다. 이 '충분한 창작적 기여'의 기준이 논쟁의 핵심이다.

## 글로벌 규제 동향

EU는 AI 법(AI Act)을 통해 AI 생성 콘텐츠에 의무적으로 워터마크를 삽입하도록 규정했다. 일본은 가장 개방적인 입장으로, AI 학습을 위한 데이터 사용을 광범위하게 허용하고 있다. 한국은 아직 명확한 법안이 없어 창작자들의 불안이 커지고 있다.

## 창작자들의 목소리

일러스트레이터, 사진작가, 음악가들의 반발은 거세다. "내 작품으로 학습한 AI가 내 스타일을 복제해 나를 대체하고 있다"는 것이 핵심 불만이다. 반면 AI 아트를 적극 활용하는 아티스트들은 "이것은 새로운 매체이며, 붓이 화가를 대체하지 않았듯 AI도 마찬가지"라고 반론한다.

## 어디로 향할 것인가

기술적 해법으로 '학습 데이터 출처 추적' 시스템과 '크리에이터 보상 모델'이 떠오르고 있다. Adobe의 Content Credentials와 Stability AI의 크리에이터 펀드가 대표적이다.`,
    category: '예술 & 문화',
    tags: ['AI아트', '저작권', '창작', '규제', '디지털아트'],
    readingTime: '7분',
    publishedAt: '4시간 전',
    publishedDate: '2026-03-26T04:00:00Z',
    popularity: 83,
    viewCount: 8200,
    saveCount: 1100,
    thumbnail: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['AI', '아트', '저작권', '창작', '디자인'],
      level2_clickPattern: ['예술 & 문화', '테크 & 과학'],
      level3_behaviorType: 'deep-read',
      level4_intent: '문화·기술 교차점 이해',
      level4_context: 'evening',
    },
  },
  {
    id: 'culture-002',
    title: '봉준호 신작 \'Mickey 17\' 전 세계 흥행 폭발',
    summary: '봉준호 감독의 SF 영화 Mickey 17이 전 세계 박스오피스를 석권하고 있다. 기생충 이후 한국 영화의 글로벌 위상을 다시 한번 확인했다.',
    content: `## 기생충 이후, 다시 세계를 놀라게 하다

봉준호 감독의 신작 'Mickey 17'이 개봉 2주 만에 전 세계 박스오피스 5억 달러를 돌파했다. 에드워드 애슈턴의 소설을 원작으로 한 이 SF 블랙코미디는 인간 복제와 노동 착취를 날카롭게 풍자한다.

## 영화의 성취

비평가들은 "봉준호만이 할 수 있는 장르의 혼합"이라고 극찬했다. SF의 껍데기 안에 사회 비판을 담아내는 솜씨는 기생충의 연장선이면서도 더 대담하다. 로버트 패틴슨의 1인 2역 연기도 오스카 후보감이라는 평가가 나온다.

## 한국 영화의 현주소

Mickey 17의 성공은 한국 감독의 역량이 할리우드에서도 통한다는 것을 다시 증명했다. 박찬욱, 황동혁에 이어 한국 감독의 할리우드 진출이 가속화되고 있다. 동시에 국내 영화 산업은 OTT 확대와 극장 관객 감소라는 도전에 직면해 있다.

## CURIX 시선

글로벌 성공과 국내 산업 위기가 공존하는 역설적 상황이다. 한국 영화의 미래는 '글로벌 인재 수출'과 '국내 생태계 건강성' 사이에서 균형을 찾는 데 달려 있다.`,
    category: '예술 & 문화',
    tags: ['봉준호', '영화', 'Mickey17', '한국영화', '할리우드'],
    readingTime: '5분',
    publishedAt: '오늘',
    publishedDate: '2026-03-26T02:00:00Z',
    popularity: 90,
    viewCount: 13400,
    saveCount: 1720,
    thumbnail: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['영화', '한국영화', '문화', '봉준호'],
      level2_clickPattern: ['예술 & 문화', '엔터테인먼트'],
      level3_behaviorType: 'quick-scan',
      level4_intent: '문화 트렌드 파악',
      level4_context: 'lunch',
    },
  },
  {
    id: 'culture-003',
    title: '건축의 미래: 3D 프린팅 하우스가 주거 혁명을 만든다',
    summary: '3D 프린팅으로 24시간 만에 집을 짓는 시대. 건축비를 70% 줄이면서 디자인 자유도는 높이는 기술이 주거 문제의 답이 될 수 있을까.',
    content: `## 24시간 만에 집 한 채

텍사스의 ICON은 3D 프린팅으로 100채 규모의 주거 단지를 건설 중이다. 한 채당 건축 시간은 약 24시간, 비용은 전통 공법의 30% 수준이다. 콘크리트를 층층이 쌓아 올리는 방식으로, 내구성은 기존 건축물과 동등하거나 우수하다.

## 디자인의 혁신

3D 프린팅의 진짜 장점은 자유로운 곡선과 유기적 형태를 추가 비용 없이 구현할 수 있다는 것이다. 건축가 자하 하디드의 미래적 디자인이 대중 주택에서도 가능해진다. 네덜란드 아인트호벤에 들어선 3D 프린팅 주택은 조개 껍데기 형태로, 기존 주택과는 전혀 다른 미학을 보여준다.

## 한국의 가능성

한국의 주택 문제, 특히 청년 주거난에 3D 프린팅 건축이 해법이 될 수 있을까. 한국건설기술연구원은 이미 시제품을 완성했고, 세종시에 시범 단지를 계획 중이다. 다만 건축법 규정 개정이 선행되어야 한다.

## 한계와 전망

다층 건물에의 적용, 배관·전기 통합, 내진 성능 등 해결해야 할 과제가 남아 있다. 하지만 기술 발전 속도를 감안하면 5년 내에 3D 프린팅 주택이 보편화될 수 있다는 전망이 우세하다.`,
    category: '예술 & 문화',
    tags: ['건축', '3D프린팅', '주거', '디자인', '기술혁신'],
    readingTime: '6분',
    publishedAt: '어제',
    publishedDate: '2026-03-25T06:00:00Z',
    popularity: 65,
    viewCount: 4800,
    saveCount: 640,
    thumbnail: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['건축', '디자인', '3D프린팅', '주거'],
      level2_clickPattern: ['예술 & 문화', '테크 & 과학'],
      level3_behaviorType: 'save-for-later',
      level4_intent: '라이프스타일 및 트렌드 탐색',
      level4_context: 'weekend',
    },
  },
  {
    id: 'culture-004',
    title: 'K-클래식의 부상: 임윤찬 이후, 세계가 주목하는 한국 음악가들',
    summary: '임윤찬의 반 클라이번 우승 이후 한국 클래식 음악가들의 글로벌 약진이 이어지고 있다. 그 배경과 의미를 짚어본다.',
    content: `## 임윤찬 효과

2022년 반 클라이번 콩쿠르 우승 이후, 임윤찬은 세계 최정상급 피아니스트로 자리매김했다. 2026년 현재 그의 공연은 카네기홀, 빈 무지크페라인 등에서 매번 매진을 기록하고 있다. 하지만 더 주목할 것은 그 뒤를 잇는 한국 음악가들의 물결이다.

## 새로운 세대

바이올리니스트 양인모, 첼리스트 한재민, 소프라노 황수미 등이 국제 무대에서 두각을 나타내고 있다. 2025-2026 시즌에만 한국 음악가들이 주요 국제 콩쿠르에서 10개 이상의 상을 휩쓸었다. 이는 우연이 아니라 한국 음악 교육 시스템의 결실이다.

## 왜 한국인가

한국의 클래식 교육은 '조기 교육 + 집중 훈련'이라는 공식으로 알려져 있지만, 최근 세대는 다르다. 기술적 완벽성을 넘어 개성 있는 해석과 스토리텔링으로 청중을 사로잡는다. 유럽 평단은 "한국 연주자들이 더 이상 복제자가 아니라 혁신자"라고 평가한다.

## 산업적 함의

K-클래식의 부상은 한국의 소프트파워를 확장하는 동시에, 클래식 음악 시장 자체를 활성화하고 있다. 젊은 한국 연주자들의 SNS 활용과 크로스오버 시도가 클래식의 진입 장벽을 낮추고 있다.`,
    category: '예술 & 문화',
    tags: ['클래식', '음악', '임윤찬', 'K-클래식', '문화'],
    readingTime: '5분',
    publishedAt: '2일 전',
    publishedDate: '2026-03-24T09:00:00Z',
    popularity: 58,
    viewCount: 3900,
    saveCount: 520,
    thumbnail: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['클래식', '음악', '문화', '한국'],
      level2_clickPattern: ['예술 & 문화'],
      level3_behaviorType: 'deep-read',
      level4_intent: '문화 교양 확장',
      level4_context: 'evening',
    },
  },

  // =========================================================================
  // 스포츠
  // =========================================================================
  {
    id: 'sports-001',
    title: '스포츠 데이터 분석이 바꾸는 선수 영입 전략',
    summary: '머니볼 시대를 넘어, AI와 웨어러블 데이터가 선수 가치 평가의 패러다임을 완전히 바꾸고 있다.',
    content: `## 머니볼 2.0

2003년 머니볼이 야구를 바꿨다면, 2026년 AI는 모든 스포츠를 바꾸고 있다. 단순한 통계 분석을 넘어, 컴퓨터 비전이 실시간으로 선수의 움직임을 분석하고, 웨어러블 기기가 생체 데이터를 수집해 부상 위험을 예측한다.

## 축구의 혁명

프리미어리그 클럽들은 선수 영입에 AI 스카우팅 시스템을 필수적으로 사용한다. 브라이턴은 데이터 기반 영입으로 중하위권에서 유럽 대회 진출팀으로 도약했고, 영입한 선수들을 비싸게 되파는 '선수 공장' 모델을 구축했다. 이 모델의 핵심은 '과소평가된 지표'를 찾아내는 AI 알고리즘이다.

## K리그에도 부는 바람

한국 프로축구도 변화하고 있다. 전북 현대는 자체 데이터 분석팀을 꾸렸고, 울산 HD는 Second Spectrum의 AI 분석 플랫폼을 도입했다. 하지만 아직 대부분의 클럽은 감독의 경험과 직감에 의존하는 비율이 높다.

## 데이터의 한계

데이터가 모든 것을 말해주지는 않는다. 리더십, 팀 케미스트리, 멘탈 같은 비정량적 요소는 여전히 인간의 판단이 필요하다. 최고의 팀은 데이터와 직관의 균형을 찾는 팀이다.`,
    category: '스포츠',
    tags: ['스포츠데이터', 'AI', '축구', '영입', '머니볼'],
    readingTime: '6분',
    publishedAt: '오늘',
    publishedDate: '2026-03-26T01:00:00Z',
    popularity: 73,
    viewCount: 6200,
    saveCount: 780,
    thumbnail: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['스포츠', '데이터', 'AI', '축구'],
      level2_clickPattern: ['스포츠', '테크 & 과학'],
      level3_behaviorType: 'deep-read',
      level4_intent: '스포츠와 기술의 교차점 이해',
      level4_context: 'evening',
    },
  },
  {
    id: 'sports-002',
    title: '손흥민의 마지막 시즌? 토트넘에서의 10년을 돌아보다',
    summary: '손흥민의 토트넘 계약이 이번 시즌 종료 후 만료된다. 프리미어리그에서의 10년, 그 여정과 유산을 정리했다.',
    content: `## 아시아 축구의 아이콘

2015년 레버쿠젠에서 토트넘으로 이적한 손흥민은 10년간 프리미어리그 역사에 이름을 새겼다. 통산 115골은 아시아 선수 최다 기록이며, 2022년 득점왕 수상은 비유럽 출신 선수로서는 이례적인 성취였다.

## 이번 시즌의 딜레마

34세가 된 손흥민은 여전히 수준급 활약을 펼치고 있지만, 체력적 한계가 조금씩 드러나고 있다. 토트넘은 세대교체를 진행 중이며, 계약 연장 협상은 교착 상태다. K리그 복귀, MLS 이적, 사우디 리그 등 다양한 시나리오가 거론되고 있다.

## 레거시

손흥민이 한국 축구에 미친 영향은 단순한 기록을 넘어선다. 그는 유럽 무대에서 아시아 선수도 최정상에 설 수 있다는 것을 증명했고, 수많은 한국 선수들의 유럽 진출에 길을 열었다. 이강인, 김민재 세대가 자신감을 갖고 유럽에서 뛸 수 있는 것은 손흥민의 선례 덕분이다.

## 어떤 결정이든

팬들은 손흥민이 어떤 결정을 내리든 지지할 것이다. 다만 한 가지 확실한 것은, 그의 마지막 프리미어리그 경기는 축구 역사의 한 장면이 될 것이라는 점이다.`,
    category: '스포츠',
    tags: ['손흥민', '축구', '프리미어리그', '토트넘', 'K리그'],
    readingTime: '5분',
    publishedAt: '오늘',
    publishedDate: '2026-03-26T00:00:00Z',
    popularity: 98,
    viewCount: 15000,
    saveCount: 2000,
    thumbnail: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['축구', '손흥민', '프리미어리그', '한국축구'],
      level2_clickPattern: ['스포츠'],
      level3_behaviorType: 'quick-scan',
      level4_intent: '관심 스포츠 뉴스 확인',
      level4_context: 'morning',
    },
  },
  {
    id: 'sports-003',
    title: 'e스포츠 올림픽 종목 채택, 2028 LA에서 현실이 되나',
    summary: 'IOC가 2028 LA 올림픽에 e스포츠 시범 종목 포함을 공식 논의 중이다. 게이밍이 올림픽 무대에 서는 날이 다가오고 있다.',
    content: `## 올림픽의 새 지평

IOC(국제올림픽위원회)가 2028년 LA 올림픽에 e스포츠를 시범 종목으로 포함하는 방안을 공식 논의하고 있다. 2025년 사우디아라비아에서 열린 올림픽 e스포츠 위크가 예상을 뛰어넘는 성공을 거둔 것이 결정적 계기가 됐다.

## 어떤 게임이 올림픽에 갈까

IOC는 폭력성이 낮고 스포츠성이 높은 종목을 선호한다. 현재 유력한 후보는 그란 투리스모(레이싱), NBA 2K(농구), 테켄(격투), 리그 오브 레전드(MOBA) 등이다. 한국이 강세인 리그 오브 레전드의 채택 여부가 한국 e스포츠 팬들의 최대 관심사다.

## 산업적 파급력

e스포츠의 올림픽 채택은 게이밍 산업 전체에 지각변동을 일으킬 수 있다. 스폰서십, 방영권, 선수 가치 모두 급등할 전망이다. 이미 e스포츠 관련 투자가 올림픽 논의 이후 40% 증가했다는 보고도 있다.

## 한국의 기회

한국은 e스포츠 인프라와 선수 풀에서 세계 최강이다. 올림픽 채택이 현실화되면 한국은 금메달 유력 후보국이 된다. T1, Gen.G 같은 한국 e스포츠 구단의 글로벌 위상도 한층 높아질 것이다.`,
    category: '스포츠',
    tags: ['e스포츠', '올림픽', '게이밍', 'IOC', 'LA2028'],
    readingTime: '5분',
    publishedAt: '어제',
    publishedDate: '2026-03-25T11:00:00Z',
    popularity: 80,
    viewCount: 8700,
    saveCount: 1050,
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['e스포츠', '올림픽', '게이밍', '리그오브레전드'],
      level2_clickPattern: ['스포츠', '엔터테인먼트'],
      level3_behaviorType: 'quick-scan',
      level4_intent: '관심 분야 뉴스 소비',
      level4_context: 'evening',
    },
  },
  {
    id: 'sports-004',
    title: 'NBA의 AI 코치: 데이터가 전술을 설계하는 시대',
    summary: 'NBA 팀들이 AI 기반 전술 시스템을 속속 도입하고 있다. 실시간 데이터 분석이 코치의 의사결정을 어떻게 바꾸는지 살펴봤다.',
    content: `## 코트 위의 알고리즘

NBA는 데이터 혁명의 최전선이다. 모든 경기장에 설치된 Second Spectrum의 카메라 시스템이 초당 25프레임으로 선수들의 위치와 움직임을 추적한다. 이 데이터를 AI가 분석해 실시간으로 전술 추천을 제공하는 시스템이 이미 절반 이상의 팀에 도입됐다.

## 어떻게 작동하나

경기 중 벤치의 태블릿에는 AI가 분석한 정보가 실시간으로 표시된다. "현재 상대 팀의 수비 약점은 좌측 코너 3점 라인", "4쿼터 피로도 기반으로 6번 선수 교체 권장" 같은 구체적인 제안이 코치에게 전달된다.

## 성과와 논란

보스턴 셀틱스는 AI 전술 시스템 도입 후 공격 효율이 8% 상승했다고 밝혔다. 하지만 일부 코치들은 "AI에 지나치게 의존하면 경기의 인간적 요소가 사라진다"고 우려한다. 특히 선수의 감정 상태나 경기 흐름 같은 비정량적 요소는 AI가 포착하기 어렵다.

## 스포츠 테크의 미래

NBA의 실험은 다른 스포츠 리그에도 확산되고 있다. KBO는 2026 시즌부터 투구 분석 AI를 시범 도입했고, K리그도 전술 분석 시스템 도입을 검토 중이다.`,
    category: '스포츠',
    tags: ['NBA', 'AI', '스포츠테크', '데이터분석', '농구'],
    readingTime: '5분',
    publishedAt: '2일 전',
    publishedDate: '2026-03-24T08:00:00Z',
    popularity: 62,
    viewCount: 4500,
    saveCount: 560,
    thumbnail: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['NBA', 'AI', '데이터', '농구', '스포츠테크'],
      level2_clickPattern: ['스포츠', '테크 & 과학'],
      level3_behaviorType: 'deep-read',
      level4_intent: '스포츠와 기술 융합 트렌드 파악',
      level4_context: 'weekend',
    },
  },

  // =========================================================================
  // 엔터테인먼트
  // =========================================================================
  {
    id: 'ent-001',
    title: '넷플릭스 vs 유튜브: 콘텐츠 전쟁의 승자는?',
    summary: '유튜브가 TV 시청 시간에서 넷플릭스를 앞질렀다. 스트리밍 시장의 판도 변화와 콘텐츠 전략의 차이를 분석했다.',
    content: `## TV 왕좌의 교체

닐슨의 최신 데이터에 따르면, 미국 TV 시청 시간에서 유튜브가 점유율 11.2%로 넷플릭스(8.4%)를 압도하고 있다. 특히 18-34세 연령대에서 유튜브의 우위는 더 극명하다. 넷플릭스가 만든 스트리밍 시대를 유튜브가 지배하는 역설이 벌어지고 있다.

## 전략의 차이

넷플릭스는 대형 IP와 프리미엄 콘텐츠로 승부한다. 오징어 게임, 수요일 같은 글로벌 히트작을 만들어내는 능력은 여전히 독보적이다. 유튜브는 크리에이터 생태계와 알고리즘의 힘으로 무한한 콘텐츠를 제공한다. 사용자가 원하는 것을 정확히 추천하는 알고리즘 기술에서 유튜브를 이길 플랫폼은 없다.

## 광고와 수익 모델

넷플릭스의 광고 요금제 도입은 유튜브의 영역에 들어온 것이다. 하지만 유튜브는 이미 광고 수익과 프리미엄 구독의 이중 모델을 완성했다. 넷플릭스가 라이브 스포츠와 게임으로 영역을 확장하는 것은 유튜브의 잡식성에 대한 대응이다.

## CURIX 전망

5년 후에는 '넷플릭스 vs 유튜브'가 아니라 'AI가 큐레이션한 개인화 콘텐츠 피드 vs 인간이 만든 프리미엄 스토리'의 대결이 될 것이다. 결국 승자는 둘 다가 아닌 새로운 형태의 플랫폼일 수 있다.`,
    category: '엔터테인먼트',
    tags: ['넷플릭스', '유튜브', '스트리밍', '콘텐츠', 'OTT'],
    readingTime: '6분',
    publishedAt: '3시간 전',
    publishedDate: '2026-03-26T05:00:00Z',
    popularity: 87,
    viewCount: 10500,
    saveCount: 1380,
    thumbnail: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['스트리밍', '넷플릭스', '유튜브', 'OTT', '콘텐츠'],
      level2_clickPattern: ['엔터테인먼트'],
      level3_behaviorType: 'quick-scan',
      level4_intent: '미디어 트렌드 파악',
      level4_context: 'lunch',
    },
  },
  {
    id: 'ent-002',
    title: 'GTA 6 출시 카운트다운: 게이밍 역사를 다시 쓸 준비',
    summary: 'Rockstar Games의 GTA 6가 2026년 가을 출시를 앞두고 있다. 역대 가장 비싼 게임이 만들 경제적 파급력을 분석했다.',
    content: `## 10년의 기다림

GTA 5 출시 이후 13년, 게이머들이 가장 기다린 게임 GTA 6가 마침내 2026년 10월 출시를 확정했다. 트레일러만으로 유튜브 역사상 최다 조회수를 기록한 이 게임은 출시 전부터 모든 기록을 갈아치우고 있다.

## 숫자가 말하는 규모

개발비는 약 20억 달러로 역대 최고. 사전 예약은 이미 5,000만 장을 돌파했다. 분석가들은 출시 첫 주 매출이 30억 달러를 넘을 것으로 예상한다. 이는 단일 엔터테인먼트 상품으로 역사상 가장 큰 규모다.

## 게임 산업에 미치는 영향

GTA 6 출시 주변에는 다른 대형 게임들이 출시를 피하는 '블랙홀 효과'가 나타나고 있다. 여러 퍼블리셔가 출시일을 조정했고, 게이밍 하드웨어 판매도 GTA 6 출시에 맞춰 급증할 전망이다. PS5 Pro와 Xbox 시리즈 후속기의 판매를 견인할 킬러 타이틀이다.

## 한국 게임 산업과의 관계

한국 게이머들의 기대감도 뜨겁다. 하지만 한국 게임 산업 입장에서는 GTA 6 출시 시기에 자사 타이틀의 관심도가 급감할 수 있어 전략적 대응이 필요하다.`,
    category: '엔터테인먼트',
    tags: ['GTA6', '게임', 'Rockstar', '콘솔게임', '게이밍'],
    readingTime: '5분',
    publishedAt: '오늘',
    publishedDate: '2026-03-26T03:00:00Z',
    popularity: 93,
    viewCount: 13800,
    saveCount: 1800,
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['게임', 'GTA', '콘솔', '엔터테인먼트'],
      level2_clickPattern: ['엔터테인먼트'],
      level3_behaviorType: 'quick-scan',
      level4_intent: '관심 분야 뉴스 소비',
      level4_context: 'evening',
    },
  },
  {
    id: 'ent-003',
    title: 'K-POP 5세대의 등장: 팬덤은 어떻게 진화하는가',
    summary: '4세대를 넘어 5세대 K-POP 아이돌이 등장하고 있다. AI 가상 아이돌, 글로벌 오디션, 팬 참여형 기획의 변화를 짚어본다.',
    content: `## 세대 교체의 가속화

BTS 이후, K-POP은 세대 교체를 거듭하고 있다. 4세대(에스파, 뉴진스, 스트레이 키즈)가 글로벌 시장을 확장했다면, 이제 등장하는 5세대는 K-POP의 정의 자체를 바꾸고 있다. 국적 제한 없는 글로벌 오디션, AI 보이스 튜닝, 메타버스 활동이 표준이 되고 있다.

## AI 가상 아이돌의 부상

SM엔터테인먼트의 나이비스(naevis), 카카오엔터의 AI 아이돌 프로젝트가 가시적 성과를 내고 있다. 나이비스의 디지털 싱글은 스포티파이에서 1억 스트리밍을 돌파했다. "실제 존재하지 않는 아이돌"이 차트를 점령하는 시대가 온 것이다.

## 팬덤의 진화

팬덤도 변하고 있다. 5세대 팬들은 수동적 소비자가 아니라 적극적 참여자다. 투표로 멤버 구성을 결정하고, 팬 창작 콘텐츠가 공식 콘텐츠만큼 영향력을 가진다. DAO(탈중앙화 자율조직) 형태의 팬 커뮤니티까지 등장하면서 팬과 아티스트의 관계가 재정의되고 있다.

## 지속가능성의 문제

빠른 데뷔와 해체, 과도한 스케줄, 정신건강 문제는 여전히 해결되지 않은 과제다. K-POP이 글로벌 시장에서 지속가능하려면 산업 구조의 체질 개선이 필수적이다.`,
    category: '엔터테인먼트',
    tags: ['K-POP', '아이돌', 'AI', '팬덤', '가상아이돌'],
    readingTime: '6분',
    publishedAt: '어제',
    publishedDate: '2026-03-25T09:00:00Z',
    popularity: 77,
    viewCount: 7500,
    saveCount: 950,
    thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['K-POP', '아이돌', '음악', '팬덤', '엔터'],
      level2_clickPattern: ['엔터테인먼트', '예술 & 문화'],
      level3_behaviorType: 'quick-scan',
      level4_intent: '트렌드 및 문화 소비',
      level4_context: 'lunch',
    },
  },
  {
    id: 'ent-004',
    title: 'Apple Vision Pro 2세대, 공간 컴퓨팅의 대중화를 열다',
    summary: 'Apple이 Vision Pro 2세대를 공개했다. 무게 절반, 가격 절반, 킬러 콘텐츠의 등장으로 공간 컴퓨팅의 대중화가 시작된다.',
    content: `## 1세대의 교훈

2024년 출시된 Vision Pro 1세대는 기술적 경이로움에도 불구하고 대중화에 실패했다. 3,499달러의 높은 가격, 무거운 무게, 부족한 콘텐츠가 원인이었다. Apple은 이 피드백을 철저히 반영해 2세대를 설계했다.

## 2세대의 변화

Vision Pro 2는 무게를 380g으로 줄이고(1세대 대비 40% 감소), 가격을 1,999달러로 낮췄다. 가장 큰 변화는 콘텐츠다. Disney+, NBA, 포트나이트 등이 공간 컴퓨팅 전용 콘텐츠를 대거 출시했다. 특히 Disney+의 '공간 시네마' 모드는 IMAX를 넘어서는 몰입감을 제공한다는 평가를 받고 있다.

## 한국 출시와 반응

한국에서도 4월 출시가 확정됐다. 삼성의 XR 헤드셋도 하반기 출시를 앞두고 있어, 한국에서 공간 컴퓨팅 생태계가 본격적으로 형성될 전망이다. 카카오, 네이버 등 한국 기업들도 공간 컴퓨팅 콘텐츠 개발에 착수했다.

## 스마트폰 이후의 시대

스마트폰이 PC를 대체했듯, 공간 컴퓨팅이 스마트폰을 대체할 것인가? 아직 단정 짓기 이르지만, Vision Pro 2세대는 그 가능성을 처음으로 현실적으로 보여주는 기기다.`,
    category: '엔터테인먼트',
    tags: ['Apple', 'VisionPro', 'XR', '공간컴퓨팅', '가상현실'],
    readingTime: '6분',
    publishedAt: '5시간 전',
    publishedDate: '2026-03-26T03:00:00Z',
    popularity: 84,
    viewCount: 9200,
    saveCount: 1200,
    thumbnail: 'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=600&h=400&fit=crop',
    personalizationSignals: {
      level1_tags: ['Apple', 'XR', 'VR', '가상현실', '기기'],
      level2_clickPattern: ['엔터테인먼트', '테크 & 과학'],
      level3_behaviorType: 'save-for-later',
      level4_intent: '제품 정보 탐색 및 구매 결정',
      level4_context: 'evening',
    },
  },
]

// ---------------------------------------------------------------------------
// Utility functions
// ---------------------------------------------------------------------------

export function getArticlesByCategory(category: Category): CurixArticle[] {
  return curixArticles.filter((a) => a.category === category)
}

export function getPopularArticles(category?: Category, limit = 10): CurixArticle[] {
  let articles = category
    ? curixArticles.filter((a) => a.category === category)
    : [...curixArticles]
  return articles.sort((a, b) => b.popularity - a.popularity).slice(0, limit)
}

export function getLatestArticles(category?: Category, limit = 10): CurixArticle[] {
  let articles = category
    ? curixArticles.filter((a) => a.category === category)
    : [...curixArticles]
  return articles
    .sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime())
    .slice(0, limit)
}

// ---------------------------------------------------------------------------
// Personalized feed — 4-level scoring
// ---------------------------------------------------------------------------

interface UserBehavior {
  clickedCategories: Record<string, number>     // category → click count
  behaviorType: 'deep-read' | 'quick-scan' | 'save-for-later'
  currentIntent?: string
  currentContext?: 'morning' | 'lunch' | 'evening' | 'weekend'
}

export function getPersonalizedFeed(
  userTags: string[],
  userBehavior: UserBehavior,
  limit = 10,
): PersonalizedArticle[] {
  const normalizedUserTags = userTags.map((t) => t.toLowerCase())

  const scored: PersonalizedArticle[] = curixArticles.map((article) => {
    const signals = article.personalizationSignals
    const levelScores = { l1: 0, l2: 0, l3: 0, l4: 0 }

    // --- Level 1: Tag matching (0-40 points) ---
    const articleTags = signals.level1_tags.map((t) => t.toLowerCase())
    const matchCount = articleTags.filter((t) => normalizedUserTags.includes(t)).length
    levelScores.l1 = Math.min(40, (matchCount / Math.max(articleTags.length, 1)) * 40)

    // --- Level 2: Category click frequency bonus (0-25 points) ---
    const totalClicks = Object.values(userBehavior.clickedCategories).reduce(
      (sum, v) => sum + v,
      0,
    )
    if (totalClicks > 0) {
      const categoryClickScore = signals.level2_clickPattern.reduce((sum, cat) => {
        const clicks = userBehavior.clickedCategories[cat] ?? 0
        return sum + clicks / totalClicks
      }, 0)
      levelScores.l2 = Math.min(25, categoryClickScore * 25)
    }

    // --- Level 3: Behavior type preference bonus (0-20 points) ---
    if (signals.level3_behaviorType === userBehavior.behaviorType) {
      levelScores.l3 = 20
    } else {
      // partial match for compatible behaviours
      const compat: Record<string, string[]> = {
        'deep-read': ['save-for-later'],
        'quick-scan': [],
        'save-for-later': ['deep-read'],
      }
      if (compat[userBehavior.behaviorType]?.includes(signals.level3_behaviorType)) {
        levelScores.l3 = 10
      }
    }

    // --- Level 4: Intent + context bonus (0-15 points) ---
    // Intent similarity — simple keyword overlap
    if (userBehavior.currentIntent) {
      const intentWords = userBehavior.currentIntent.toLowerCase().split(/\s+/)
      const articleIntentWords = signals.level4_intent.toLowerCase().split(/\s+/)
      const intentOverlap = intentWords.filter((w) => articleIntentWords.includes(w)).length
      levelScores.l4 += Math.min(10, (intentOverlap / Math.max(intentWords.length, 1)) * 10)
    }
    // Context (time-of-day) match
    if (userBehavior.currentContext && signals.level4_context === userBehavior.currentContext) {
      levelScores.l4 += 5
    }
    levelScores.l4 = Math.min(15, levelScores.l4)

    // Total score
    const totalScore = levelScores.l1 + levelScores.l2 + levelScores.l3 + levelScores.l4

    // Determine primary level
    const levels = [
      { level: 1 as const, score: levelScores.l1 },
      { level: 2 as const, score: levelScores.l2 },
      { level: 3 as const, score: levelScores.l3 },
      { level: 4 as const, score: levelScores.l4 },
    ]
    const primary = levels.sort((a, b) => b.score - a.score)[0]

    const explanations: Record<number, string> = {
      1: '관심 태그와 높은 매칭',
      2: '자주 클릭하는 카테고리 기반 추천',
      3: '선호하는 콘텐츠 소비 패턴과 일치',
      4: '현재 의도 및 시간대에 최적화된 콘텐츠',
    }

    return {
      ...article,
      recommendationReason: {
        primaryLevel: primary.level,
        explanation: explanations[primary.level],
        score: Math.round(totalScore * 100) / 100,
      },
    }
  })

  return scored.sort((a, b) => b.recommendationReason.score - a.recommendationReason.score).slice(0, limit)
}
