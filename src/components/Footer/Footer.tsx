import { Link } from 'react-router-dom';
import { siteConfig } from '../../constants/siteConfig';
import {
  footerColumns,
  footerLegalItems,
  footerMeta,
  footerSocialLinks,
} from '../../data/footerData';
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
              className="foster-footer__logo-link"
              aria-label={`${siteConfig.name} home`}
            >
              <Logo variant="light" size="md" alt="" />
            </Link>
            <p className="foster-footer__description">
              {footerMeta.description}
            </p>
            <p className="foster-footer__tagline">{footerMeta.tagline}</p>
          </div>

          <nav className="foster-footer__nav" aria-label="Footer navigation">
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

              <div className="foster-footer__column">
                <h2 className="foster-footer__heading">Legal</h2>
                <ul
                  className="foster-footer__list"
                  aria-label="Planned legal pages"
                >
                  {footerLegalItems.map((item) => (
                    <li
                      key={item.label}
                      className="foster-footer__planned-item"
                    >
                      <span>{item.label}</span>
                      <span className="foster-footer__planned-tag">
                        {item.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>
        </div>

        <div className="foster-footer__bottom">
          <p className="foster-footer__copyright">
            {footerMeta.getCopyright()}
          </p>

          <div className="foster-footer__bottom-meta">
            {footerSocialLinks.length > 0 ? (
              <ul
                className="foster-footer__social"
                aria-label="Verified social links"
              >
                {footerSocialLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="foster-footer__link"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="foster-footer__legal-note">{footerMeta.legalNote}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
