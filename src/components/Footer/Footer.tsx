import { Link } from 'react-router-dom';
import { siteConfig } from '../../constants/siteConfig';
import { footerColumns, footerMeta } from '../../data/footerData';
import { Container } from '../Container/Container';
import { Logo } from '../Logo/Logo';
import './Footer.css';

export function Footer() {
  return (
    <footer className="foster-footer surface-obsidian">
      <Container className="foster-footer__inner">
        <div className="foster-footer__top">
          <div className="foster-footer__brand">
            <Link
              to={siteConfig.routes.home}
              aria-label={`${siteConfig.name} home`}
            >
              <Logo variant="light" size="md" />
            </Link>
            <p className="foster-footer__tagline">{footerMeta.tagline}</p>
          </div>

          <div className="foster-footer__columns">
            {footerColumns.map((column) => (
              <div key={column.heading} className="foster-footer__column">
                <h2 className="foster-footer__heading">{column.heading}</h2>
                <ul className="foster-footer__list">
                  {column.links.map((link) => (
                    <li key={link.path}>
                      <Link to={link.path} className="foster-footer__link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="foster-footer__bottom">
          <p className="foster-footer__copyright">{footerMeta.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
