import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { CustomSoftwarePage } from '@/pages/CustomSoftwarePage'
import { FinancialIntelligencePage } from '@/pages/FinancialIntelligencePage'
import { FranchiseManagementPage } from '@/pages/FranchiseManagementPage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { TeamPage } from '@/pages/TeamPage'
import { WorkPage } from '@/pages/WorkPage'

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="solutions/financial-intelligence" element={<FinancialIntelligencePage />} />
        <Route path="solutions/franchise-management" element={<FranchiseManagementPage />} />
        <Route path="services/custom-software-development" element={<CustomSoftwarePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="about/team" element={<TeamPage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
