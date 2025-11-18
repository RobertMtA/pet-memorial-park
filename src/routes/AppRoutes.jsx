import { Routes, Route } from 'react-router-dom'
import Home from '../components/pages/Home'
import Cemetery from '../components/pages/Cemetery'
import Shop from '../components/pages/Shop'
import Cart from '../components/pages/Cart'
import CreateMemorial from '../components/pages/CreateMemorial'
import MemorialDetail from '../components/pages/MemorialDetail'
import Profile from '../components/pages/Profile'
import AdminPanel from '../components/admin/AdminPanel'
import PrivacyPolicy from '../components/pages/PrivacyPolicy'
import TermsOfService from '../components/pages/TermsOfService'
import CookiePolicy from '../components/pages/CookiePolicy'
import Contact from '../components/pages/Contact'
import HelpCenter from '../components/pages/HelpCenter'
import FAQ from '../components/pages/FAQ'
import Blog from '../components/pages/Blog'
import GriefSupport from '../components/pages/GriefSupport'
import Community from '../components/pages/Community'
import Services from '../components/pages/Services'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/cemetery" element={<Cemetery />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/create-memorial" element={<CreateMemorial />} />
      <Route path="/memorial/:id" element={<MemorialDetail />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms-of-service" element={<TermsOfService />} />
      <Route path="/cookie-policy" element={<CookiePolicy />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/help-center" element={<HelpCenter />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/grief-support" element={<GriefSupport />} />
      <Route path="/community" element={<Community />} />
      <Route path="/services" element={<Services />} />
    </Routes>
  )
}

export default AppRoutes