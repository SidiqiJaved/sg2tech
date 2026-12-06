import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { FinancialIntelligencePage } from '@/pages/FinancialIntelligencePage'
import { FranchiseManagementPage } from '@/pages/FranchiseManagementPage'
import { HomePage } from '@/pages/HomePage'
import { IndustriesPage } from '@/pages/IndustriesPage'
import { ProductPage } from '@/pages/ProductPage'
import { SolutionPage } from '@/pages/SolutionPage'
import { SolutionsPage } from '@/pages/SolutionsPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { TeamPage } from '@/pages/TeamPage'
import { WorkPage } from '@/pages/WorkPage'
import { PrivacyPolicyPage } from '@/pages/PrivacyPolicyPage'
import { TermsPage } from '@/pages/LegalPages'
import { CloverEulaPage } from '@/pages/CloverLegalPages'
import { ExpertisePage, TechnologyPage } from '@/pages/ArchitecturePages'
import { ExpertiseDetailPage } from '@/pages/ExpertiseDetailPage'

function PrivacyPolicyRedirect() {
  const { search, hash } = useLocation()
  return <Navigate to={`/privacy-policy/${search}${hash}`} replace />
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="technology" element={<TechnologyPage />} />
        <Route path="expertise" element={<ExpertisePage />} />
        <Route path="expertise/software" element={<ExpertiseDetailPage id="software" />} />
        <Route path="expertise/data" element={<ExpertiseDetailPage id="data" />} />
        <Route path="expertise/intelligence" element={<ExpertiseDetailPage id="intelligence" />} />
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
        <Route path="solutions/financial-intelligence" element={<FinancialIntelligencePage />} />
        <Route path="solutions/franchise-management" element={<FranchiseManagementPage />} />
        <Route
          path="services/custom-software-development"
          element={<SolutionPage key="custom-old" id="custom" />}
        />
        <Route path="about" element={<AboutPage />} />
        <Route path="about/team" element={<TeamPage />} />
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
