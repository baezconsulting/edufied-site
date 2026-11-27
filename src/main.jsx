import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import EdisPage from './pages/EdisPage.jsx'
import CalpadsPage from './pages/CalpadsPage.jsx'
import VedaPage from './pages/VedaPage.jsx'
import BalancedPage from './pages/BalancedPage.jsx'

// Each HTML file sets <body data-page="..."> to pick its page.
const pages = {
  home: { Page: Home, interest: 'EDIS' },
  edis: { Page: EdisPage, interest: 'EDIS' },
  calpads: { Page: CalpadsPage, interest: 'CALPADS Rules Validation Tool' },
  veda: { Page: VedaPage, interest: 'Veda' },
  balanced: { Page: BalancedPage, interest: 'Balanced Classroom Generator' },
}
const { Page, interest } = pages[document.body.dataset.page] || pages.home

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Layout interest={interest}>
      <Page />
    </Layout>
  </StrictMode>,
)
