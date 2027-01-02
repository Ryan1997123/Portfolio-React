import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { AboutPage, ContactPage, HomePage, ResumePage, WorkPage } from './pages/redesign-pages'
import { NotFoundPage } from './pages/redesign-pages'
import { Analytics } from '@vercel/analytics/react'

const LazyCaseStudyPage = lazy(() =>
  import('./pages/project-case-study-page').then(({ ProjectCaseStudyPage }) => ({
    default: ProjectCaseStudyPage,
  })),
)
const LazyPhotographyPage = lazy(() =>
  import('./pages/photography-page').then(({ PhotographyPage }) => ({
    default: PhotographyPage,
  })),
)
function ScrollToTop() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, search])

  return null
}

export function AppRoutes({
  AboutPageComponent = AboutPage,
  CaseStudyPageComponent = LazyCaseStudyPage,
  PhotographyPageComponent = LazyPhotographyPage,
}) {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/about"
          element={
            <Suspense fallback={null}>
              <AboutPageComponent />
            </Suspense>
          }
        />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/resume" element={<ResumePage />} />
        <Route
          path="/work/:slug"
          element={
            <Suspense fallback={null}>
              <CaseStudyPageComponent />
            </Suspense>
          }
        />
        <Route
          path="/photography"
          element={
            <Suspense fallback={null}>
              <PhotographyPageComponent />
            </Suspense>
          }
        />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <Analytics />
    </BrowserRouter>
  )
}

export default App
