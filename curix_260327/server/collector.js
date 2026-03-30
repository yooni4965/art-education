import RSSParser from 'rss-parser'

const rssParser = new RSSParser()

// ─── RSS 피드 프리셋 (토픽별) ──────────────────────────────
const RSS_FEEDS = {
  'AI': [
    { name: 'OpenAI Blog', url: 'https://openai.com/blog/rss.xml' },
    { name: 'MIT Technology Review', url: 'https://www.technologyreview.com/feed/' },
    { name: 'The Verge AI', url: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml' },
    { name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/technology-lab' },
  ],
  '테크': [
    { name: 'TechCrunch', url: 'https://techcrunch.com/feed/' },
    { name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml' },
    { name: 'Wired', url: 'https://www.wired.com/feed/rss' },
    { name: 'Hacker News', url: 'https://hnrss.org/frontpage' },
  ],
  '스타트업': [
    { name: 'TechCrunch', url: 'https://techcrunch.com/feed/' },
    { name: 'Y Combinator Blog', url: 'https://www.ycombinator.com/blog/rss/' },
    { name: 'First Round Review', url: 'https://review.firstround.com/feed.xml' },
  ],
  '금융': [
    { name: 'Finextra', url: 'https://www.finextra.com/rss/headlines.aspx' },
    { name: 'CoinDesk', url: 'https://www.coindesk.com/arc/outboundfeeds/rss/' },
  ],
  '디자인': [
    { name: 'Smashing Magazine', url: 'https://www.smashingmagazine.com/feed/' },
    { name: 'A List Apart', url: 'https://alistapart.com/main/feed/' },
  ],
  '마케팅': [
    { name: 'HubSpot Blog', url: 'https://blog.hubspot.com/rss.xml' },
    { name: 'Search Engine Journal', url: 'https://www.searchenginejournal.com/feed/' },
  ],
}

// ─── Tavily 웹 검색 ────────────────────────────────────────
async function searchTavily(query, apiKey) {
  const response = await fetch('https://api.tavily.com/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      api_key: apiKey,
      query,
      search_depth: 'advanced',
      include_raw_content: false,
      max_results: 10,
    }),
  })

  if (!response.ok) {
    console.error(`Tavily API error: ${response.status}`)
    return []
  }

  const data = await response.json()
  return (data.results || []).map(r => ({
    title: r.title,
    content: r.content || '',
    url: r.url,
    source: new URL(r.url).hostname.replace('www.', ''),
    publishedDate: r.published_date || null,
    origin: 'tavily',
  }))
}

// ─── RSS 피드 수집 ──────────────────────────────────────────
async function collectRSS(topic, keywords) {
  const feeds = RSS_FEEDS[topic] || RSS_FEEDS['테크']
  const results = []

  const feedPromises = feeds.map(async (feed) => {
    try {
      const parsed = await rssParser.parseURL(feed.url)
      const items = (parsed.items || [])
        .slice(0, 15)
        .filter(item => {
          if (!keywords || keywords.length === 0) return true
          const text = `${item.title || ''} ${item.contentSnippet || ''}`.toLowerCase()
          return keywords.some(kw => text.includes(kw.toLowerCase()))
        })
        .map(item => ({
          title: item.title || '',
          content: item.contentSnippet || item.content || '',
          url: item.link || '',
          source: feed.name,
          publishedDate: item.pubDate || item.isoDate || null,
          origin: 'rss',
        }))
      return items
    } catch (err) {
      console.warn(`RSS fetch failed for ${feed.name}: ${err.message}`)
      return []
    }
  })

  const allResults = await Promise.all(feedPromises)
  for (const items of allResults) {
    results.push(...items)
  }

  return results
}

// ─── 데이터 정제 ────────────────────────────────────────────
function refineResults(items) {
  // URL 기반 중복 제거
  const seen = new Set()
  const unique = items.filter(item => {
    if (!item.url || seen.has(item.url)) return false
    seen.add(item.url)
    return true
  })

  // 콘텐츠가 있는 항목 우선, 날짜순 정렬
  return unique
    .filter(item => item.title && item.title.length > 0)
    .sort((a, b) => {
      const dateA = a.publishedDate ? new Date(a.publishedDate).getTime() : 0
      const dateB = b.publishedDate ? new Date(b.publishedDate).getTime() : 0
      return dateB - dateA
    })
    .slice(0, 20)
}

// ─── 메인 수집 함수 ─────────────────────────────────────────
export async function collectContent(topic, keywords, tavilyApiKey) {
  console.log(`[Collector] Collecting content for topic: ${topic}`)

  const searchQuery = keywords && keywords.length > 0
    ? `${topic} ${keywords.join(' ')} latest news`
    : `${topic} latest news trends`

  // Tavily + RSS 병렬 수집
  const [tavilyResults, rssResults] = await Promise.all([
    tavilyApiKey
      ? searchTavily(searchQuery, tavilyApiKey)
      : Promise.resolve([]),
    collectRSS(topic, keywords),
  ])

  console.log(`[Collector] Tavily: ${tavilyResults.length} items, RSS: ${rssResults.length} items`)

  // 정제 (중복 제거 + 정렬)
  const refined = refineResults([...tavilyResults, ...rssResults])
  console.log(`[Collector] After refinement: ${refined.length} items`)

  return refined
}
