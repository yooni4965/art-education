import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import FeedScreen from './pages/FeedScreen'
import FeedScreenV1 from './pages/FeedScreen.v1'
import FeedScreenV2 from './pages/FeedScreen.v2'
import CreateFlow from './pages/CreateFlow'
import ExplorePage from './pages/ExplorePage'
import PostDetail from './pages/PostDetail'
import BriefingDetail from './pages/BriefingDetail'
import ArticleDetail from './pages/ArticleDetail'
import NotFound from './pages/NotFound'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<FeedScreen />} />
          <Route path="/v1" element={<FeedScreenV1 />} />
          <Route path="/v2" element={<FeedScreenV2 />} />
          <Route path="/create" element={<CreateFlow />} />
          <Route path="/use-cases" element={<ExplorePage />} />
          <Route path="/article/:articleId" element={<ArticleDetail />} />
          <Route path="/post/:postId" element={<PostDetail />} />
          <Route path="/briefing/:briefingId" element={<BriefingDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
