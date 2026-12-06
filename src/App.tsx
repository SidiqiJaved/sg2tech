import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { HomePage } from '@/pages/HomePage'
import { IndustriesPage } from '@/pages/IndustriesPage'
import { ProductPage } from '@/pages/ProductPage'
import { SolutionPage } from '@/pages/SolutionPage'
import { SolutionsPage } from '@/pages/SolutionsPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { WorkPage } from '@/pages/WorkPage'
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage'
import { TermsPage } from '@/pages/LegalPages'
import { CloverEulaPage } from '@/pages/CloverLegalPages'

function PrivacyPolicyRedirect() {
  const { search, hash } = useLocation()
  return <Navigate to={`/privacy-policy/${search}${hash}`} replace />
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="industries" element={<IndustriesPage />} />
        <Route path="products/financial-intelligence" element={<ProductPage />} />
        <Route path="solutions" element={<SolutionsPage />} />
        <Route
          path="solutions/enterprise-modernization"
          element={<SolutionPage key="modernization" id="modernization" />}
        />
        <Route
          path="solutions/marketing-intelligence"
          element={<SolutionPage key="marketing" id="marketing" />}
        />
        <Route
          path="solutions/custom-software-integration"
          element={<SolutionPage key="custom" id="custom" />}
        />
        <Route path="solutions/ai-workflows" element={<SolutionPage key="ai" id="ai" />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms-and-conditions" element={<TermsPage />} />
        <Route path="eula" element={<CloverEulaPage />} />
        <Route path="clover-privacy-policy" element={<PrivacyPolicyRedirect />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
