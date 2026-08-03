import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'

import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import SportWellbeing from './pages/SportWellbeing.jsx'
import ServicesApp from './pages/ServicesApp.jsx'
import Contact from './pages/Contact.jsx'
import TrainersHub from './pages/TrainersHub.jsx'
import Longevity from './pages/Longevity.jsx'
import Events from './pages/Events.jsx'
import BecomeAPartner from './pages/BecomeAPartner.jsx'
import B2B from './pages/B2B.jsx'
import Certificates from './pages/Certificates.jsx'
import Imprint from './pages/Imprint.jsx'
import NotFound from './pages/NotFound.jsx'

import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'
import TrainerRegister from './pages/auth/TrainerRegister.jsx'
import Account from './pages/auth/Account.jsx'
import Logout from './pages/auth/Logout.jsx'
import PasswordReset from './pages/auth/PasswordReset.jsx'
import Members from './pages/auth/Members.jsx'
import Checkout from './pages/auth/Checkout.jsx'
import Support from './pages/auth/Support.jsx'
import EventApplication from './pages/EventApplication.jsx'
import RequireAuth from './components/RequireAuth.jsx'

// Legal pages bundle long-form markdown text, so they are code-split and
// lazy-loaded to keep the main bundle small.
const TermsConditions = lazy(() => import('./pages/legal/TermsConditions.jsx'))
const MarketplaceTerms = lazy(() => import('./pages/legal/MarketplaceTerms.jsx'))
const CookiePolicy = lazy(() => import('./pages/legal/CookiePolicy.jsx'))
const HealthDisclaimer = lazy(() => import('./pages/legal/HealthDisclaimer.jsx'))
const AIPolicy = lazy(() => import('./pages/legal/AIPolicy.jsx'))
const PrivacyPolicy = lazy(() => import('./pages/legal/PrivacyPolicy.jsx'))

function LegalFallback() {
  return (
    <div className="container-page py-24 text-center text-slate-400 dark:text-white/40">
      Loading document...
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/sport-wellbeing" element={<SportWellbeing />} />
        <Route path="/services" element={<ServicesApp />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/trainers-hub" element={<TrainersHub />} />
        <Route path="/longevity" element={<Longevity />} />
        <Route path="/events" element={<Events />} />
        <Route path="/become-a-partner" element={<BecomeAPartner />} />
        <Route path="/b2b" element={<B2B />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/imprint" element={<Imprint />} />

        <Route
          path="/legal/terms"
          element={
            <Suspense fallback={<LegalFallback />}>
              <TermsConditions />
            </Suspense>
          }
        />
        <Route
          path="/legal/marketplace-terms"
          element={
            <Suspense fallback={<LegalFallback />}>
              <MarketplaceTerms />
            </Suspense>
          }
        />
        <Route
          path="/legal/cookie-policy"
          element={
            <Suspense fallback={<LegalFallback />}>
              <CookiePolicy />
            </Suspense>
          }
        />
        <Route
          path="/legal/health-disclaimer"
          element={
            <Suspense fallback={<LegalFallback />}>
              <HealthDisclaimer />
            </Suspense>
          }
        />
        <Route
          path="/legal/ai-policy"
          element={
            <Suspense fallback={<LegalFallback />}>
              <AIPolicy />
            </Suspense>
          }
        />
        <Route
          path="/legal/privacy-policy"
          element={
            <Suspense fallback={<LegalFallback />}>
              <PrivacyPolicy />
            </Suspense>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/trainer-register"
          element={
            <RequireAuth message="Log in or create a free Holora account first — trainer applications are only available to registered members.">
              <TrainerRegister />
            </RequireAuth>
          }
        />
        <Route path="/account" element={<Account />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/password-reset" element={<PasswordReset />} />
        <Route path="/members" element={<Members />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/support" element={<Support />} />
        <Route
          path="/events/apply"
          element={
            <RequireAuth message="Log in or create a free Holora account first — submitting an event requires a registered member account.">
              <EventApplication />
            </RequireAuth>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
