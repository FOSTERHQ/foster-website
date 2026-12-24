import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../../constants/siteConfig';
import { headerCta, mainNavItems } from '../../data/navigationData';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { Button } from '../Button/Button';
import { Container } from '../Container/Container';
import { Logo } from '../Logo/Logo';
import './Header.css';

export function Header() {
  const { isScrolled } = useScrollPosition();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header
      className={`foster-header ${isScrolled ? 'foster-header--scrolled' : ''}`}
    >
      <Container className="foster-header__inner">
        <Link
          to={siteConfig.routes.home}
          className="foster-header__brand"
          aria-label={`${siteConfig.name} home`}
          onClick={closeMenu}
        >
          <Logo variant="dark" size="md" />
        </Link>

        {!isMobile ? (
          <>
            <nav className="foster-header__nav" aria-label="Primary navigation">
              <ul className="foster-header__nav-list">
                {mainNavItems.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === siteConfig.routes.home}
                      className={({ isActive }) =>
                        `foster-header__nav-link ${isActive ? 'is-active' : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="foster-header__actions">
              <Button to={headerCta.path} variant="primary" size="sm">
                {headerCta.label}
              </Button>
            </div>
          </>
        ) : (
          <button
            type="button"
            className="foster-header__menu-toggle"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-mobile-nav"
            onClick={toggleMenu}
          >
            {isMenuOpen ? (
              <X size={24} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={24} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        )}
      </Container>

      {isMobile && isMenuOpen ? (
        <nav
          id="primary-mobile-nav"
          className="foster-header__mobile-nav"
          aria-label="Mobile navigation"
        >
          <Container>
            <ul className="foster-header__mobile-list">
              {mainNavItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === siteConfig.routes.home}
                    className={({ isActive }) =>
                      `foster-header__mobile-link ${isActive ? 'is-active' : ''}`
                    }
                    onClick={closeMenu}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
