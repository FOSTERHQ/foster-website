import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { RouteLoader } from './components/RouteLoader/RouteLoader';
import { ScrollToTop } from './components/ScrollToTop/ScrollToTop';
import { siteConfig } from './constants/siteConfig';
import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { AuthProvider } from './features/auth/context/AuthProvider';
import { GuestRoute } from './features/auth/guards/GuestRoute';
import { ProtectedRoute } from './features/auth/guards/ProtectedRoute';
import { AuthLayout } from './layouts/AuthLayout';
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

const AuthLogin = lazy(() =>
  import('./features/auth/pages/Login').then((m) => ({ default: m.Login })),
);
const AuthRegister = lazy(() =>
  import('./features/auth/pages/Register').then((m) => ({ default: m.Register })),
);
const AuthVerifyEmail = lazy(() =>
  import('./features/auth/pages/VerifyEmail').then((m) => ({ default: m.VerifyEmail })),
);
const AuthForgotPassword = lazy(() =>
  import('./features/auth/pages/ForgotPassword').then((m) => ({ default: m.ForgotPassword })),
);
const AuthResetPassword = lazy(() =>
  import('./features/auth/pages/ResetPassword').then((m) => ({ default: m.ResetPassword })),
);
const AuthCallback = lazy(() =>
  import('./features/auth/pages/AuthCallback').then((m) => ({ default: m.AuthCallback })),
);
const AuthAuthenticated = lazy(() =>
  import('./features/auth/pages/Authenticated').then((m) => ({ default: m.Authenticated })),
);

export function AppRoutes() {
  return (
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

      <Route element={<AuthLayout />}>
        <Route
          path={siteConfig.routes.authLogin}
          element={
            <Suspense fallback={<RouteLoader />}>
              <GuestRoute>
                <AuthLogin />
              </GuestRoute>
            </Suspense>
          }
        />
        <Route
          path={siteConfig.routes.authRegister}
          element={
            <Suspense fallback={<RouteLoader />}>
              <GuestRoute>
                <AuthRegister />
              </GuestRoute>
            </Suspense>
          }
        />
        <Route
          path={siteConfig.routes.authVerifyEmail}
          element={
            <Suspense fallback={<RouteLoader />}>
              <AuthVerifyEmail />
            </Suspense>
          }
        />
        <Route
          path={siteConfig.routes.authForgotPassword}
          element={
            <Suspense fallback={<RouteLoader />}>
              <GuestRoute>
                <AuthForgotPassword />
              </GuestRoute>
            </Suspense>
          }
        />
        <Route
          path={siteConfig.routes.authResetPassword}
          element={
            <Suspense fallback={<RouteLoader />}>
              <AuthResetPassword />
            </Suspense>
          }
        />
        <Route
          path={siteConfig.routes.authCallback}
          element={
            <Suspense fallback={<RouteLoader />}>
              <AuthCallback />
            </Suspense>
          }
        />
        <Route
          path={siteConfig.routes.authAuthenticated}
          element={
            <Suspense fallback={<RouteLoader />}>
              <ProtectedRoute>
                <AuthAuthenticated />
              </ProtectedRoute>
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SmoothScrollProvider>
          <ScrollToTop />
          <AppRoutes />
        </SmoothScrollProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
