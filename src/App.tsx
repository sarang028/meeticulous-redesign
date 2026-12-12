import React, { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { CookieConsent } from './components/CookieConsent'
import { Navbar } from './components/navigation/Navbar'
import { Footer } from './components/layout/Footer'
import { HomePage } from './pages/HomePage'
import { FeaturesPage } from './pages/FeaturesPage'
import { FeatureDetailPage } from './pages/FeatureDetailPage'
import { IndustriesPage } from './pages/IndustriesPage'
import { IndustryDetailPage } from './pages/IndustryDetailPage'
import { ExplorePage } from './pages/ExplorePage'
import { ExpertProfilePage } from './pages/ExpertProfilePage'
import { ServiceDetailPage } from './pages/ServiceDetailPage'
import { BookingFlowPage } from './pages/BookingFlowPage'
import { BadgesPage } from './pages/BadgesPage'
import { PricingPage } from './pages/PricingPage'
import { ResourcesHubPage } from './pages/ResourcesHubPage'
import {
  EarningsCalculatorPage,
  GstCalculatorPage,
  NoShowCalculatorPage,
  ToolsHubPage,
} from './pages/CalculatorsPage'
import { GlossaryDetailPage, GlossaryPage } from './pages/GlossaryPage'
import { TemplatesPage } from './pages/TemplatesPage'
import { BlogDetailPage, BlogPage } from './pages/BlogPages'
import { WallOfLovePage } from './pages/WallOfLovePage'
import {
  CareerDetailPage,
  CareersPage,
  HowItWorksPage,
  StatsPage,
} from './pages/StatsAndCareersPages'
import {
  AboutPage,
  BecomeHostPage,
  ComparePage,
  ContactPage,
  HelpDocDetailPage,
  HelpPage,
  LegalPage,
} from './pages/SupportAndInfoPages'
import { ComponentsShowcasePage } from './pages/ComponentsShowcasePage'
import { resolveLegacyHashRoute } from './routes'
import type { CookiePreferences } from './types'

const COOKIE_STORAGE_KEY = 'meeticulous_cookie_prefs_v1'

const DEFAULT_COOKIE_PREFS: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
}

function loadStoredCookiePrefs(): { prefs: CookiePreferences; hasSaved: boolean } {
  try {
    const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY)
    if (!raw) return { prefs: DEFAULT_COOKIE_PREFS, hasSaved: false }
    const parsed = JSON.parse(raw) as CookiePreferences
    return {
      prefs: {
        necessary: true,
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
        savedAt: parsed.savedAt,
      },
      hasSaved: true,
    }
  } catch {
    return { prefs: DEFAULT_COOKIE_PREFS, hasSaved: false }
  }
}

function ScrollAndHashManager() {
  const location = useLocation()
  const navigate = useNavigate()

  // Preserve and redirect legacy prototype hash URLs like /#features -> /features
  useEffect(() => {
    if (location.hash) {
      const target = resolveLegacyHashRoute(location.hash)
      if (target && target !== location.pathname) {
        navigate(target, { replace: true })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.hash, navigate])

  return null
}

export const App: React.FC = () => {
  const initialCookieState = loadStoredCookiePrefs()
  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences>(initialCookieState.prefs)
  const [cookieBarOpen, setCookieBarOpen] = useState<boolean>(!initialCookieState.hasSaved)

  const handleSaveCookiePrefs = (prefs: CookiePreferences) => {
    setCookiePrefs(prefs)
    setCookieBarOpen(false)
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(prefs))
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FCF9F5] text-[#24171C]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#970D38] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        <ScrollAndHashManager />
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Features */}
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/appointment-booking-software" element={<FeaturesPage />} />
          <Route path="/features/:slug" element={<FeatureDetailPage />} />

          {/* Industries */}
          <Route path="/solutions" element={<IndustriesPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/for/:slug" element={<IndustryDetailPage />} />

          {/* Workflow & Pricing */}
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/become-a-host" element={<BecomeHostPage />} />
          <Route path="/compare" element={<ComparePage />} />

          {/* Marketplace, Experts & Interactive Booking */}
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/booking" element={<BookingFlowPage />} />
          <Route path="/book/:username/:serviceSlug" element={<BookingFlowPage />} />
          <Route path="/badges" element={<BadgesPage />} />

          {/* Resources, Calculators, Glossary, Templates & Blog */}
          <Route path="/resources" element={<ResourcesHubPage />} />
          <Route path="/tools" element={<ToolsHubPage />} />
          <Route path="/tools/no-show-cost-calculator" element={<NoShowCalculatorPage />} />
          <Route path="/tools/gst-calculator" element={<GstCalculatorPage />} />
          <Route path="/gst-calculator" element={<GstCalculatorPage />} />
          <Route path="/earnings-calculator" element={<EarningsCalculatorPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="/glossary/:slug" element={<GlossaryDetailPage />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />

          {/* Community, Stats, Careers, Support */}
          <Route path="/wall-of-love" element={<WallOfLovePage />} />
          <Route path="/stories" element={<WallOfLovePage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/careers/:slug" element={<CareerDetailPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/help/docs" element={<HelpPage />} />
          <Route path="/help/docs/:slug" element={<HelpDocDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/components" element={<ComponentsShowcasePage />} />

          {/* Legal */}
          <Route path="/terms" element={<LegalPage docType="terms" />} />
          <Route path="/privacy" element={<LegalPage docType="privacy" />} />
          <Route path="/refund" element={<LegalPage docType="refund" />} />

          {/* Host Profiles & Service Details */}
          <Route path="/:username/:serviceSlug" element={<ServiceDetailPage />} />
          <Route path="/:username" element={<ExpertProfilePage />} />

          <Route path="*" element={<HomePage />} />
        </Routes>

        <Footer onOpenCookieSettings={() => setCookieBarOpen(true)} />

        <CookieConsent
          isOpen={cookieBarOpen}
          preferences={cookiePrefs}
          onSavePreferences={handleSaveCookiePrefs}
          onDismissBar={() => setCookieBarOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}

export default App
