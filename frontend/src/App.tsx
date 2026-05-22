import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import Header from './components/Layout/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';
import { useScrollToTop } from './hooks/useScrollToTop';

import Home from './pages/Home/Home';
import TechnologyPage from './pages/Technology/Technology';
import Solutions from './pages/Solutions/Solutions';
import SolutionDetail from './pages/SolutionDetail/SolutionDetail';
import Materials from './pages/Materials/Materials';
import CategoryMaterials from './pages/CategoryMaterials/CategoryMaterials';
import MaterialDetail from './pages/MaterialDetail/MaterialDetail';
import Training from './pages/Training/Training';
import TrainingDetail from './pages/TrainingDetail/TrainingDetail';
import Cases from './pages/Cases/Cases';
import CaseDetail from './pages/CaseDetail/CaseDetail';
import Articles from './pages/Articles/Articles';
import ArticleDetail from './pages/ArticleDetail/ArticleDetail';
import Contacts from './pages/Contacts/Contacts';
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy';
import ContentPage from './pages/ContentPage/ContentPage';
import Differences from './pages/Differences/Differences';
import UnderConstruction from './pages/UnderConstruction/UnderConstruction';
import NotFound from './pages/NotFound/NotFound';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

function AppContent() {
  useScrollToTop();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/technology" element={<TechnologyPage />} />
        <Route path="/differences" element={<Differences />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/solutions/:slug" element={<SolutionDetail />} />
        <Route path="/materials" element={<Materials />} />
        <Route path="/materials/category/:slug" element={<CategoryMaterials />} />
        <Route path="/materials/:slug" element={<MaterialDetail />} />
        <Route path="/training" element={<Training />} />
        <Route path="/training/:slug" element={<TrainingDetail />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/cases/:slug" element={<CaseDetail />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:slug" element={<ArticleDetail />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/page/:key" element={<ContentPage />} />
        <Route path="/development" element={<UnderConstruction />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </div>
      <Footer />
      <ScrollToTopButton />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: { fontFamily: 'Inter, sans-serif' },
          success: { style: { background: '#4CAF50', color: '#fff' } },
          error: { style: { background: '#F44336', color: '#fff' } },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </QueryClientProvider>
  );
}
