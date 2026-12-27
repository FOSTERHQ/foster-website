import type { ReactNode } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DotGridBackground } from '../../components/DotGridBackground/DotGridBackground';
import { Logo } from '../../components/Logo/Logo';
import { siteConfig } from '../../constants/siteConfig';
import { footerMeta } from '../../data/footerData';
import './AuthLayout.css';

export interface AuthLayoutProps {
  children?: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="foster-auth-layout">
      <a href="#auth-main" className="skip-link">
        Skip to authentication form
      </a>

      <div className="foster-auth-layout__bg" aria-hidden="true">
        <DotGridBackground
          tone="light"
          restAlpha={0.14}
          dotSpacing={28}
          dotSize={2.6}
          mask="radial"
          enableRevolve={false}
        />
      </div>

      <header className="foster-auth-layout__topbar">
        <Link
          to={siteConfig.routes.home}
          className="foster-auth-layout__brand"
          aria-label="FOSTER Home"
        >
          <Logo variant="dark" size="sm" loading="eager" fetchPriority="high" />
        </Link>

        <nav className="foster-auth-layout__top-nav" aria-label="Website return navigation">
          <Link to={siteConfig.routes.download} className="foster-auth-layout__top-link">
            Desktop App
          </Link>
          <Link to={siteConfig.routes.home} className="foster-auth-layout__back-link">
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Back to website</span>
          </Link>
        </nav>
      </header>

      <main id="auth-main" tabIndex={-1} className="foster-auth-layout__main">
        <div className="foster-auth-layout__slot">{children ?? <Outlet />}</div>
      </main>

      <footer className="foster-auth-layout__bottombar">
        <div className="foster-auth-layout__bottom-inner">
          <p className="foster-auth-layout__tagline">
            <span>{siteConfig.tagline}</span>
            <span className="foster-auth-layout__sep" aria-hidden="true" />
            <span>{footerMeta.getCopyright()}</span>
          </p>

          <nav className="foster-auth-layout__legal" aria-label="Legal navigation">
            <Link to={siteConfig.routes.privacyPolicy} className="foster-auth-layout__legal-link">
              Privacy Policy
            </Link>
            <Link to={siteConfig.routes.termsOfService} className="foster-auth-layout__legal-link">
              Terms of Service
            </Link>
            <Link to={siteConfig.routes.cookiePolicy} className="foster-auth-layout__legal-link">
              Cookie Policy
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
