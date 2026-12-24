import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ScrollToTop } from './components/ScrollToTop/ScrollToTop';
import { siteConfig } from './constants/siteConfig';
import { MainLayout } from './layouts/MainLayout/MainLayout';
import { About } from './pages/About/About';
import { Contact } from './pages/Contact/Contact';
import { Download } from './pages/Download/Download';
import { Home } from './pages/Home/Home';
import { CookiePolicy } from './pages/Legal/CookiePolicy';
import { PrivacyPolicy } from './pages/Legal/PrivacyPolicy';
import { TermsOfService } from './pages/Legal/TermsOfService';
import { NotFound } from './pages/NotFound/NotFound';
import { Products } from './pages/Products/Products';

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={siteConfig.routes.home} element={<Home />} />
          <Route path={siteConfig.routes.products} element={<Products />} />
          <Route path={siteConfig.routes.about} element={<About />} />
          <Route path={siteConfig.routes.download} element={<Download />} />
          <Route path={siteConfig.routes.contact} element={<Contact />} />
          <Route
            path={siteConfig.routes.privacyPolicy}
            element={<PrivacyPolicy />}
          />
          <Route
            path={siteConfig.routes.termsOfService}
            element={<TermsOfService />}
          />
          <Route
            path={siteConfig.routes.cookiePolicy}
            element={<CookiePolicy />}
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
