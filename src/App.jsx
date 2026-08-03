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

// NOTE: these used to be React.lazy() + Suspense (code-split to keep the
// main bundle small, since they carry long-form markdown text). That
// combination doesn't play well with Layout's AnimatePresence(mode="wait")
// route transition: the lazy import's Suspense boundary suspending inside
// an exit/enter-animated route can leave the transition permanently stuck
// (the outgoing page's content freezes in place, or it hangs on a loading
// fallback forever) instead of ever mounting the new page. These pages are
// small enough that eager-importing them outright is the safe fix.
import TermsConditions from './pages/legal/TermsConditions.jsx'
import MarketplaceTerms from './pages/legal/MarketplaceTerms.jsx'
import CookiePolicy from './pages/legal/CookiePolicy.jsx'
import HealthDisclaimer from './pages/legal/HealthDisclaimer.jsx'
import AIPolicy from './pages/legal/AIPolicy.jsx'
import PrivacyPolicy from './pages/legal/PrivacyPolicy.jsx'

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

        <Route path="/legal/terms" element={<TermsConditions />} />
        <Route path="/legal/marketplace-terms" element={<MarketplaceTerms />} />
        <Route path="/legal/cookie-policy" element={<CookiePolicy />} />
        <Route path="/legal/health-disclaimer" element={<HealthDisclaimer />} />
        <Route path="/legal/ai-policy" element={<AIPolicy />} />
        <Route path="/legal/privacy-policy" element={<PrivacyPolicy />} />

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
