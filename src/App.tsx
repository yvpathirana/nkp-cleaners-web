import { useEffect, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingButtons } from './components/FloatingButtons';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { OfficeCleaningPage } from './pages/OfficeCleaningPage';
import { HomeCleaningPage } from './pages/HomeCleaningPage';
import { PressureWashingPage } from './pages/PressureWashingPage';
import { SofaMattressCleaningPage } from './pages/SofaMattressCleaningPage';
import { CarpetCleaningPage } from './pages/CarpetCleaningPage';
import { ContactPage } from './pages/ContactPage';
import { ServiceAreasPage } from './pages/ServiceAreasPage';
import { AreaPage } from './pages/AreaPage';
import { DeepCleaningPackagesPage } from './pages/DeepCleaningPackagesPage';
import { FloorRestorationPage } from './pages/FloorRestorationPage';
import { PostConstructionPage } from './pages/PostConstructionPage';
import { initGA4, trackPageView } from './utils/analytics';

function ScrollManager() {
  const { hash, key } = useLocation();
  const action = useNavigationType();
  const positions = useRef(new Map<string, number>());

  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = previous; };
  }, []);

  useLayoutEffect(() => {
    const previousPosition = positions.current.get(key);
    const section = hash ? document.getElementById(hash.slice(1)) : null;
    if (action === 'POP' && previousPosition !== undefined) {
      window.scrollTo({ top: previousPosition, behavior: 'instant' });
    } else if (section) {
      section.scrollIntoView({ block: 'start', behavior: 'instant' });
      if (section.hasAttribute('tabindex')) section.focus({ preventScroll: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const remember = () => positions.current.set(key, window.scrollY);
    remember();
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [action, hash, key]);
  return null;
}

function Analytics() {
  const { pathname } = useLocation();

  useEffect(() => {
    initGA4();
  }, []);

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return null;
}
export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Analytics />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-16 md:pt-20">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:category" element={<ServicesPage />} />
            <Route path="/office-cleaning" element={<OfficeCleaningPage />} />
            <Route path="/home-cleaning" element={<HomeCleaningPage />} />
            <Route path="/pressure-washing" element={<PressureWashingPage />} />
            <Route
              path="/sofa-mattress-cleaning"
              element={<SofaMattressCleaningPage />} />

            <Route path="/carpet-cleaning" element={<CarpetCleaningPage />} />
            <Route path="/deep-cleaning-packages" element={<DeepCleaningPackagesPage />} />
            <Route path="/floor-restoration" element={<FloorRestorationPage />} />
            <Route path="/post-construction-cleaning" element={<PostConstructionPage />} />
            <Route path="/packages" element={<Navigate to="/home-cleaning" replace />} />
            <Route path="/service-areas" element={<ServiceAreasPage />} />
            <Route path="/service-areas/:areaSlug" element={<AreaPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </BrowserRouter>);

}