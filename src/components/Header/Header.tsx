import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { gsap } from '../../animations/gsapConfig';
import { siteConfig } from '../../constants/siteConfig';
import {
  headerCta,
  headerSignIn,
  mainNavItems,
} from '../../data/navigationData';
import type { NavItem } from '../../data/navigationData';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { Button } from '../Button/Button';
import { Container } from '../Container/Container';
import { Logo } from '../Logo/Logo';
import './Header.css';

export function Header() {
  const { pathname } = useLocation();
  const { isScrolled } = useScrollPosition();
  const isMobile = useMediaQuery('(max-width: 900px)');

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);

  const effectiveMenuOpen = isMobile && isMenuOpen;
  const effectiveDropdownId = !isMobile ? openDropdownId : null;
  const effectiveMobileExpandedId = effectiveMenuOpen ? mobileExpandedId : null;

  const headerRef = useRef<HTMLElement>(null);
  const headerInnerRef = useRef<HTMLDivElement>(null);
  const menuWrapperRefs = useRef<Record<string, HTMLElement | null>>({});
  const menuTriggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const dropdownPanelRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const closeDesktopDropdown = () => setOpenDropdownId(null);

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
    setMobileExpandedId(null);
  };

  const closeAllMenus = () => {
    closeDesktopDropdown();
    closeMobileMenu();
  };

  const toggleMobileMenu = () => {
    setIsMenuOpen((prev) => {
      if (prev) {
        setMobileExpandedId(null);
      }
      return !prev;
    });
  };

  const toggleDesktopDropdown = (id: string) => {
    setOpenDropdownId((prev) => (prev === id ? null : id));
  };

  const toggleMobileAccordion = (id: string) => {
    setMobileExpandedId((prev) => (prev === id ? null : id));
  };

  /* Restrained entrance animation on initial mount */
  useEffect(() => {
    const target = headerInnerRef.current;
    if (!target || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(target, {
        opacity: 0,
        y: -6,
        duration: 0.4,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  /* Restrained dropdown and planned notice reveal animation */
  useEffect(() => {
    const panel = dropdownPanelRef.current;
    if (!effectiveDropdownId || !panel || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(panel, {
        opacity: 0,
        y: -6,
        duration: 0.18,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      });
    }, panel);

    return () => ctx.revert();
  }, [effectiveDropdownId]);

  /* Restrained mobile drawer reveal animation */
  useEffect(() => {
    const drawer = mobileNavRef.current;
    if (!effectiveMenuOpen || !drawer || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(drawer, {
        opacity: 0,
        y: -8,
        duration: 0.22,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      });
    }, mobileNavRef);

    return () => ctx.revert();
  }, [effectiveMenuOpen]);

  /* Desktop dropdown & planned notice outside-click, focus-out, and Escape key handling */
  useEffect(() => {
    if (!effectiveDropdownId) {
      return;
    }

    const activeWrapper = menuWrapperRefs.current[effectiveDropdownId];

    const handlePointerDown = (event: PointerEvent) => {
      if (activeWrapper && !activeWrapper.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      if (activeWrapper && !activeWrapper.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const trigger = menuTriggerRefs.current[effectiveDropdownId];
        setOpenDropdownId(null);
        trigger?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [effectiveDropdownId]);

  /* Mobile menu body scroll lock and Escape key handling */
  useEffect(() => {
    if (!effectiveMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setMobileExpandedId(null);
        menuToggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [effectiveMenuOpen]);

  const handleTriggerKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    item: NavItem,
  ) => {
    if (!item.dropdown) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (effectiveDropdownId !== item.id) {
        setOpenDropdownId(item.id);
        requestAnimationFrame(() => {
          const firstLink =
            dropdownPanelRef.current?.querySelector<HTMLAnchorElement>('a');
          firstLink?.focus();
        });
      } else {
        const firstLink =
          dropdownPanelRef.current?.querySelector<HTMLAnchorElement>('a');
        firstLink?.focus();
      }
    }
  };

  const handleDropdownPanelKeyDown = (
    event: ReactKeyboardEvent<HTMLDivElement>,
  ) => {
    const links = Array.from(
      dropdownPanelRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? [],
    );
    if (links.length === 0) return;

    const currentIndex = links.indexOf(
      document.activeElement as HTMLAnchorElement,
    );

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIndex =
        currentIndex >= 0 ? (currentIndex + 1) % links.length : 0;
      links[nextIndex].focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (currentIndex <= 0) {
        menuTriggerRefs.current.products?.focus();
      } else {
        links[currentIndex - 1].focus();
      }
    } else if (event.key === 'Home') {
      event.preventDefault();
      links[0].focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      links[links.length - 1].focus();
    }
  };

  const headerClasses = [
    'foster-header',
    isScrolled ? 'foster-header--scrolled' : '',
    effectiveMenuOpen ? 'foster-header--menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header ref={headerRef} className={headerClasses}>
      <Container>
        <div ref={headerInnerRef} className="foster-header__inner">
          <Link
            to={siteConfig.routes.home}
            className="foster-header__brand"
            aria-label={`${siteConfig.name} home`}
            onClick={closeAllMenus}
          >
            <Logo variant="dark" size="md" alt="" fetchPriority="high" />
          </Link>

          {!isMobile ? (
            <>
              <nav
                className="foster-header__nav"
                aria-label="Primary navigation"
              >
                <ul className="foster-header__nav-list">
                  {mainNavItems.map((item) => {
                    if (item.dropdown) {
                      const isOpen = effectiveDropdownId === item.id;
                      const isRouteActive =
                        item.path !== undefined && pathname === item.path;
                      const panelId = `header-dropdown-${item.id}`;

                      return (
                        <li
                          key={item.id}
                          ref={(node) => {
                            menuWrapperRefs.current[item.id] = node;
                          }}
                          className="foster-header__nav-item foster-header__nav-item--dropdown"
                        >
                          <button
                            ref={(node) => {
                              menuTriggerRefs.current[item.id] = node;
                            }}
                            type="button"
                            className={`foster-header__dropdown-trigger ${
                              isOpen ? 'is-open' : ''
                            } ${isRouteActive ? 'is-active' : ''}`}
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            aria-haspopup="true"
                            onClick={() => toggleDesktopDropdown(item.id)}
                            onKeyDown={(e) => handleTriggerKeyDown(e, item)}
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              size={16}
                              strokeWidth={1.75}
                              className="foster-header__chevron"
                              aria-hidden="true"
                            />
                          </button>

                          {isOpen ? (
                            <div className="foster-header__dropdown-anchor">
                              <div
                                ref={dropdownPanelRef}
                                id={panelId}
                                className="foster-header__dropdown-panel"
                                aria-label={`${item.label} menu`}
                                onKeyDown={handleDropdownPanelKeyDown}
                              >
                                <div className="foster-header__dropdown-grid">
                                  {item.dropdown.items.map((subItem) => (
                                    <Link
                                      key={subItem.id}
                                      to={subItem.path}
                                      className="foster-header__dropdown-link"
                                      onClick={closeDesktopDropdown}
                                    >
                                      <span className="foster-header__dropdown-title">
                                        {subItem.label}
                                      </span>
                                      <span className="foster-header__dropdown-desc">
                                        {subItem.description}
                                      </span>
                                    </Link>
                                  ))}
                                </div>

                                <div className="foster-header__dropdown-footer">
                                  <Link
                                    to={item.dropdown.footerLink.path}
                                    className="foster-header__dropdown-all"
                                    onClick={closeDesktopDropdown}
                                  >
                                    <span>
                                      {item.dropdown.footerLink.label}
                                    </span>
                                    <ArrowRight
                                      size={16}
                                      strokeWidth={1.75}
                                      aria-hidden="true"
                                    />
                                  </Link>
                                </div>
                              </div>
                            </div>
                          ) : null}
                        </li>
                      );
                    }

                    if (item.path) {
                      return (
                        <li key={item.id} className="foster-header__nav-item">
                          <NavLink
                            to={item.path}
                            end={item.path === siteConfig.routes.home}
                            className={({ isActive }) =>
                              `foster-header__nav-link ${
                                isActive ? 'is-active' : ''
                              }`
                            }
                            onClick={closeDesktopDropdown}
                          >
                            {item.label}
                          </NavLink>
                        </li>
                      );
                    }

                    if (item.plannedInfo) {
                      const isPlannedOpen = effectiveDropdownId === item.id;
                      const noticeId = `header-planned-${item.id}`;

                      return (
                        <li
                          key={item.id}
                          ref={(node) => {
                            menuWrapperRefs.current[item.id] = node;
                          }}
                          className="foster-header__nav-item"
                        >
                          <button
                            ref={(node) => {
                              menuTriggerRefs.current[item.id] = node;
                            }}
                            type="button"
                            className={`foster-header__nav-link ${
                              isPlannedOpen ? 'is-open' : ''
                            }`}
                            aria-expanded={isPlannedOpen}
                            aria-controls={noticeId}
                            aria-haspopup="dialog"
                            onClick={() => toggleDesktopDropdown(item.id)}
                          >
                            {item.label}
                          </button>

                          {isPlannedOpen ? (
                            <div className="foster-header__notice-anchor">
                              <div
                                ref={dropdownPanelRef}
                                id={noticeId}
                                role="dialog"
                                aria-label={`${item.label} status`}
                                className="foster-header__notice-panel"
                              >
                                <span className="foster-header__notice-pill">
                                  {item.plannedInfo.statusLabel}
                                </span>
                                <p className="foster-header__notice-desc">
                                  {item.plannedInfo.description}
                                </p>
                                <Link
                                  to={item.plannedInfo.nextPath}
                                  className="foster-header__notice-link"
                                  onClick={closeDesktopDropdown}
                                >
                                  <span>{item.plannedInfo.nextLabel}</span>
                                  <ArrowRight
                                    size={15}
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                  />
                                </Link>
                              </div>
                            </div>
                          ) : null}
                        </li>
                      );
                    }

                    return null;
                  })}
                </ul>
              </nav>

              <div className="foster-header__actions">
                <div
                  ref={(node) => {
                    menuWrapperRefs.current[headerSignIn.id] = node;
                  }}
                  className="foster-header__action-popover"
                >
                  <button
                    ref={(node) => {
                      menuTriggerRefs.current[headerSignIn.id] = node;
                    }}
                    type="button"
                    className={`foster-button foster-button--ghost foster-button--sm ${
                      effectiveDropdownId === headerSignIn.id ? 'is-open' : ''
                    }`}
                    aria-expanded={effectiveDropdownId === headerSignIn.id}
                    aria-controls="header-planned-sign-in"
                    aria-haspopup="dialog"
                    onClick={() => toggleDesktopDropdown(headerSignIn.id)}
                  >
                    <span className="foster-button__label">
                      {headerSignIn.label}
                    </span>
                  </button>

                  {effectiveDropdownId === headerSignIn.id ? (
                    <div className="foster-header__notice-anchor foster-header__notice-anchor--end">
                      <div
                        ref={dropdownPanelRef}
                        id="header-planned-sign-in"
                        role="dialog"
                        aria-label="Sign in status"
                        className="foster-header__notice-panel"
                      >
                        <span className="foster-header__notice-pill">
                          {headerSignIn.plannedInfo.statusLabel}
                        </span>
                        <p className="foster-header__notice-desc">
                          {headerSignIn.plannedInfo.description}
                        </p>
                        <Link
                          to={headerSignIn.plannedInfo.nextPath}
                          className="foster-header__notice-link"
                          onClick={closeDesktopDropdown}
                        >
                          <span>{headerSignIn.plannedInfo.nextLabel}</span>
                          <ArrowRight
                            size={15}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  ) : null}
                </div>

                <Button
                  to={headerCta.path}
                  variant="primary"
                  size="sm"
                  aria-current={pathname === headerCta.path ? 'page' : undefined}
                  onClick={closeDesktopDropdown}
                >
                  {headerCta.label}
                </Button>
              </div>
            </>
          ) : (
            <button
              ref={menuToggleRef}
              type="button"
              className="foster-header__menu-toggle"
              aria-label={
                effectiveMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              aria-expanded={effectiveMenuOpen}
              aria-controls="primary-mobile-nav"
              onClick={toggleMobileMenu}
            >
              {effectiveMenuOpen ? (
                <X size={22} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      </Container>

      {effectiveMenuOpen ? (
        <nav
          ref={mobileNavRef}
          id="primary-mobile-nav"
          className="foster-header__mobile-nav"
          aria-label="Mobile navigation"
        >
          <Container className="foster-header__mobile-container">
            <ul className="foster-header__mobile-list">
              {mainNavItems.map((item) => {
                if (item.dropdown) {
                  const isExpanded = effectiveMobileExpandedId === item.id;
                  const subMenuId = `mobile-submenu-${item.id}`;
                  const isRouteActive =
                    item.path !== undefined && pathname === item.path;

                  return (
                    <li key={item.id} className="foster-header__mobile-item">
                      <button
                        type="button"
                        className={`foster-header__mobile-trigger ${
                          isExpanded ? 'is-expanded' : ''
                        } ${isRouteActive ? 'is-active' : ''}`}
                        aria-expanded={isExpanded}
                        aria-controls={subMenuId}
                        onClick={() => toggleMobileAccordion(item.id)}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={18}
                          strokeWidth={1.75}
                          className="foster-header__chevron"
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded ? (
                        <ul
                          id={subMenuId}
                          className="foster-header__mobile-sublist"
                        >
                          <li>
                            <Link
                              to={item.dropdown.footerLink.path}
                              className="foster-header__mobile-sublink foster-header__mobile-sublink--overview"
                              onClick={closeMobileMenu}
                            >
                              {item.dropdown.footerLink.label}
                            </Link>
                          </li>
                          {item.dropdown.items.map((subItem) => (
                            <li key={subItem.id}>
                              <Link
                                to={subItem.path}
                                className="foster-header__mobile-sublink"
                                onClick={closeMobileMenu}
                              >
                                <span className="foster-header__mobile-sublabel">
                                  {subItem.label}
                                </span>
                                <span className="foster-header__mobile-subdesc">
                                  {subItem.description}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                }

                if (item.path) {
                  return (
                    <li key={item.id} className="foster-header__mobile-item">
                      <NavLink
                        to={item.path}
                        end={item.path === siteConfig.routes.home}
                        className={({ isActive }) =>
                          `foster-header__mobile-link ${
                            isActive ? 'is-active' : ''
                          }`
                        }
                        onClick={closeMobileMenu}
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  );
                }

                if (item.plannedInfo) {
                  const isExpanded = effectiveMobileExpandedId === item.id;
                  const noteId = `mobile-planned-${item.id}`;

                  return (
                    <li key={item.id} className="foster-header__mobile-item">
                      <button
                        type="button"
                        className={`foster-header__mobile-trigger ${
                          isExpanded ? 'is-expanded' : ''
                        }`}
                        aria-expanded={isExpanded}
                        aria-controls={noteId}
                        onClick={() => toggleMobileAccordion(item.id)}
                      >
                        <span className="foster-header__mobile-label-group">
                          <span>{item.label}</span>
                          <span className="foster-header__mobile-badge">
                            Planned
                          </span>
                        </span>
                        <ChevronDown
                          size={18}
                          strokeWidth={1.75}
                          className="foster-header__chevron"
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded ? (
                        <div
                          id={noteId}
                          className="foster-header__mobile-planned-note"
                        >
                          <p>{item.plannedInfo.description}</p>
                          <Link
                            to={item.plannedInfo.nextPath}
                            className="foster-header__notice-link"
                            onClick={closeMobileMenu}
                          >
                            <span>{item.plannedInfo.nextLabel}</span>
                            <ArrowRight
                              size={15}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      ) : null}
                    </li>
                  );
                }

                return null;
              })}
            </ul>

            <div className="foster-header__mobile-actions">
              <div className="foster-header__mobile-signin">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  fullWidth
                  aria-expanded={effectiveMobileExpandedId === headerSignIn.id}
                  aria-controls="mobile-planned-sign-in"
                  onClick={() => toggleMobileAccordion(headerSignIn.id)}
                >
                  {headerSignIn.label}
                </Button>

                {effectiveMobileExpandedId === headerSignIn.id ? (
                  <div
                    id="mobile-planned-sign-in"
                    className="foster-header__mobile-planned-note"
                  >
                    <p>{headerSignIn.plannedInfo.description}</p>
                    <Link
                      to={headerSignIn.plannedInfo.nextPath}
                      className="foster-header__notice-link"
                      onClick={closeMobileMenu}
                    >
                      <span>{headerSignIn.plannedInfo.nextLabel}</span>
                      <ArrowRight
                        size={15}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                ) : null}
              </div>

              <Button
                to={headerCta.path}
                variant="primary"
                size="lg"
                fullWidth
                aria-current={pathname === headerCta.path ? 'page' : undefined}
                onClick={closeMobileMenu}
              >
                {headerCta.label}
              </Button>
            </div>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
