import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.scss'
import Navigation from './components/common/navigation/navigation'
import Footer from './components/common/footer/Footer'
import SEO from './components/common/SEO'
import Home from './components/home/Home'
import ServicesNew from './components/services/ServicesNew'
import About from './components/about/About'
import Contact from './components/contact/Contact'
import Login from './components/auth/Login'
import ProtectedRoute from './components/auth/ProtectedRoute'
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboard from './components/admin/AdminDashboard'
import AdminProjects from './components/admin/AdminProjects'
import AdminClients from './components/admin/AdminClients'
import AdminQuotes from './components/admin/AdminQuotes'
import AdminContacts from './components/admin/AdminContacts'
import AdminServicesNew from './components/admin/AdminServicesNew'
import AdminPayments from './components/admin/AdminPayments'
import AdminAudits from './components/admin/AdminAudits'
import AdminAuditTemplateEditor from './components/admin/AdminAuditTemplateEditor'
import AdminAuditRun from './components/admin/AdminAuditRun'
import AdminNotionCallback from './components/admin/AdminNotionCallback'
import QuotePortal from './components/quote/QuotePortal'
import {
  StarterPreview,
  LaunchPreview,
  GrowthPreview,
  ScalePreview,
  CommercePreview,
  AuditPreview,
  CarePreview,
  AdvisoryPreview,
  OnsitePreview
} from './components/services/previews'

const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <SEO />
      <div className="App p-2 p-md-3 p-lg-3 w-100">
        <header className="px-3 px-md-4 px-lg-5 pt-2 pt-md-3">
          <Navigation />
        </header>
        <main className="px-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesNew />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/quote/:token" element={<QuotePortal />} />
            
            {/* Preview pages */}
            <Route path="/preview/starter" element={<StarterPreview />} />
            <Route path="/preview/launch" element={<LaunchPreview />} />
            <Route path="/preview/growth" element={<GrowthPreview />} />
            <Route path="/preview/scale" element={<ScalePreview />} />
            <Route path="/preview/commerce" element={<CommercePreview />} />
            <Route path="/preview/audit" element={<AuditPreview />} />
            <Route path="/preview/care" element={<CarePreview />} />
            <Route path="/preview/advisory" element={<AdvisoryPreview />} />
            <Route path="/preview/onsite" element={<OnsitePreview />} />
            
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="projects" element={<AdminProjects />} />
              <Route path="clients" element={<AdminClients />} />
              <Route path="quotes" element={<AdminQuotes />} />
              <Route path="contacts" element={<AdminContacts />} />
              <Route path="services" element={<AdminServicesNew />} />
              <Route path="payments" element={<AdminPayments />} />
              <Route path="audits" element={<AdminAudits />} />
              <Route path="audits/templates/:id" element={<AdminAuditTemplateEditor />} />
              <Route path="audits/:id" element={<AdminAuditRun />} />
              <Route path="notion/callback" element={<AdminNotionCallback />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
