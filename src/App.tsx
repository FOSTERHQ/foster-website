import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { RouteLoader } from './components/RouteLoader/RouteLoader';
import { ScrollToTop } from './components/ScrollToTop/ScrollToTop';
import { siteConfig } from './constants/siteConfig';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { MainLayout } from './layouts/MainLayout/MainLayout';
import { Home } from './pages/Home/Home';

const Products = lazy(() =>
  import('./pages/Products/Products').then((m) => ({ default: m.Products })),
);
const Features = lazy(() =>
  import('./pages/Features/Features').then((m) => ({ default: m.Features })),
);
const Solutions = lazy(() =>
  import('./pages/Solutions/Solutions').then((m) => ({ default: m.Solutions })),
);
const Resources = lazy(() =>
  import('./pages/Resources/Resources').then((m) => ({ default: m.Resources })),
);
const Changelog = lazy(() =>
  import('./pages/Changelog/Changelog').then((m) => ({ default: m.Changelog })),
);
const Roadmap = lazy(() =>
  import('./pages/Roadmap/Roadmap').then((m) => ({ default: m.Roadmap })),
);
const About = lazy(() =>
  import('./pages/About/About').then((m) => ({ default: m.About })),
);
const Download = lazy(() =>
  import('./pages/Download/Download').then((m) => ({ default: m.Download })),
);
const Contact = lazy(() =>
  import('./pages/Contact/Contact').then((m) => ({ default: m.Contact })),
);
const PrivacyPolicy = lazy(() =>
  import('./pages/Legal/PrivacyPolicy').then((m) => ({
    default: m.PrivacyPolicy,
  })),
);
const TermsOfService = lazy(() =>
  import('./pages/Legal/TermsOfService').then((m) => ({
    default: m.TermsOfService,
  })),
);
const CookiePolicy = lazy(() =>
  import('./pages/Legal/CookiePolicy').then((m) => ({
    default: m.CookiePolicy,
  })),
);
const NotFound = lazy(() =>
  import('./pages/NotFound/NotFound').then((m) => ({ default: m.NotFound })),
);

export function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <ScrollToTop />
        <Routes>
        <Route element={<MainLayout />}>
          <Route path={siteConfig.routes.home} element={<Home />} />
          <Route
            path={siteConfig.routes.products}
            element={
              <Suspense fallback={<RouteLoader />}>
                <Products />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.features}
            element={
              <Suspense fallback={<RouteLoader />}>
                <Features />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.solutions}
            element={
              <Suspense fallback={<RouteLoader />}>
                <Solutions />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.resources}
            element={
              <Suspense fallback={<RouteLoader />}>
                <Resources />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.changelog}
            element={
              <Suspense fallback={<RouteLoader />}>
                <Changelog />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.roadmap}
            element={
              <Suspense fallback={<RouteLoader />}>
                <Roadmap />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.about}
            element={
              <Suspense fallback={<RouteLoader />}>
                <About />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.download}
            element={
              <Suspense fallback={<RouteLoader />}>
                <Download />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.contact}
            element={
              <Suspense fallback={<RouteLoader />}>
                <Contact />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.privacyPolicy}
            element={
              <Suspense fallback={<RouteLoader />}>
                <PrivacyPolicy />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.termsOfService}
            element={
              <Suspense fallback={<RouteLoader />}>
                <TermsOfService />
              </Suspense>
            }
          />
          <Route
            path={siteConfig.routes.cookiePolicy}
            element={
              <Suspense fallback={<RouteLoader />}>
                <CookiePolicy />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<RouteLoader />}>
                <NotFound />
              </Suspense>
            }
          />
        </Route>
        </Routes>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}

export default App;
