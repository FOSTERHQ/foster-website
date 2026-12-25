import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  CSSProperties,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { siteConfig } from '../../constants/siteConfig';
import {
  headerCta,
  headerSignIn,
  mainNavItems,
} from '../../data/navigationData';
import type { NavItem } from '../../data/navigationData';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { Button } from '../Button/Button';
import { Container } from '../Container/Container';
import { Logo } from '../Logo/Logo';
import './Header.css';

const HOVER_OPEN_DELAY = 80;
const HOVER_CLOSE_DELAY = 150;
const HOVER_CLICK_GUARD_MS = 320;

function isRouteMatch(
  pathname: string,
  hash: string,
  targetPath?: string,
): boolean {
  if (!targetPath) return false;

  const [targetPathname, targetHash] = targetPath.split('#');

  if (targetHash) {
    return pathname === targetPathname && hash === `#${targetHash}`;
  }

  if (targetPathname === siteConfig.routes.home) {
    return pathname === targetPathname;
  }

  return (
    pathname === targetPathname || pathname.startsWith(`${targetPathname}/`)
  );
}

function isDropdownActive(
  pathname: string,
  hash: string,
  item: NavItem,
): boolean {
  if (isRouteMatch(pathname, hash, item.path)) {
    return true;
  }
  if (!item.dropdown) {
    return false;
  }
  if (isRouteMatch(pathname, hash, item.dropdown.footerLink.path)) {
    return true;
  }
  return item.dropdown.items.some((subItem) => {
    const [subPathname] = subItem.path.split('#');
    return isRouteMatch(pathname, '', subPathname);
  });
}

export function Header() {
  const { pathname, hash } = useLocation();
  const { isScrolled } = useScrollPosition();
  const { lockScroll, unlockScroll, scrollTo } = useSmoothScroll();
  const isMobile = useMediaQuery('(max-width: 900px)');

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);

  /* Reset open overlays cleanly on route or breakpoint transitions */
  const [prevRouteKey, setPrevRouteKey] = useState(`${pathname}${hash}`);
  const currentRouteKey = `${pathname}${hash}`;
  if (prevRouteKey !== currentRouteKey) {
    setPrevRouteKey(currentRouteKey);
    setIsMenuOpen(false);
    setOpenDropdownId(null);
    setMobileExpandedId(null);
  }

  const [prevIsMobile, setPrevIsMobile] = useState(isMobile);
  if (prevIsMobile !== isMobile) {
    setPrevIsMobile(isMobile);
    setIsMenuOpen(false);
    setOpenDropdownId(null);
    setMobileExpandedId(null);
  }

  const effectiveMenuOpen = isMobile && isMenuOpen;
  const effectiveDropdownId = !isMobile ? openDropdownId : null;
  const effectiveMobileExpandedId = effectiveMenuOpen ? mobileExpandedId : null;

  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const navIndicatorRef = useRef<HTMLSpanElement>(null);
  const navIndicatorVisibleRef = useRef(false);

  const menuWrapperRefs = useRef<Record<string, HTMLElement | null>>({});
  const menuTriggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const menuPanelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const hoverOpenTimerRef = useRef<number | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const hoverGuardTimerRef = useRef<number | null>(null);
  const hoverGuardedIdRef = useRef<string | null>(null);

  const clearHoverTimers = useCallback(() => {
    if (hoverOpenTimerRef.current !== null) {
      window.clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const clearHoverGuard = useCallback(() => {
    if (hoverGuardTimerRef.current !== null) {
      window.clearTimeout(hoverGuardTimerRef.current);
      hoverGuardTimerRef.current = null;
    }
    hoverGuardedIdRef.current = null;
  }, []);

  /* Gliding monochrome hover indicator behind desktop nav items */
  const positionNavIndicator = useCallback((target: HTMLElement | null) => {
    const navEl = navRef.current;
    const indicatorEl = navIndicatorRef.current;
    if (!navEl || !indicatorEl || prefersReducedMotion()) return;

    if (!target) {
      navIndicatorVisibleRef.current = false;
      indicatorEl.style.opacity = '0';
      return;
    }

    const navRect = navEl.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const offsetX = targetRect.left - navRect.left;
    const width = targetRect.width;

    if (!navIndicatorVisibleRef.current) {
      /* Snap position on first entry so pill fades in place instead of flying from x=0 */
      indicatorEl.style.transition = 'none';
      indicatorEl.style.transform = `translate3d(${offsetX.toFixed(1)}px, -50%, 0)`;
      indicatorEl.style.width = `${width.toFixed(1)}px`;
      void indicatorEl.offsetWidth;
      indicatorEl.style.removeProperty('transition');
      navIndicatorVisibleRef.current = true;
    } else {
      indicatorEl.style.transform = `translate3d(${offsetX.toFixed(1)}px, -50%, 0)`;
      indicatorEl.style.width = `${width.toFixed(1)}px`;
    }

    indicatorEl.style.opacity = '1';
  }, []);

  const handleNavItemPointerEnter = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (event.pointerType !== 'mouse' || isMobile) return;
      positionNavIndicator(event.currentTarget);
    },
    [isMobile, positionNavIndicator],
  );

  const handleNavPointerLeave = useCallback(() => {
    if (effectiveDropdownId && menuTriggerRefs.current[effectiveDropdownId]) {
      positionNavIndicator(menuTriggerRefs.current[effectiveDropdownId]);
      return;
    }
    positionNavIndicator(null);
  }, [effectiveDropdownId, positionNavIndicator]);

  /* Sync gliding indicator when dropdown opens/closes via keyboard or click */
  useEffect(() => {
    if (isMobile) return;
    const activeNavTrigger = effectiveDropdownId
      ? menuTriggerRefs.current[effectiveDropdownId]
      : null;

    if (activeNavTrigger && navRef.current?.contains(activeNavTrigger)) {
      positionNavIndicator(activeNavTrigger);
    } else if (!effectiveDropdownId) {
      positionNavIndicator(null);
    }
  }, [effectiveDropdownId, isMobile, positionNavIndicator]);

  /* Clear any queued hover timers on route or breakpoint changes */
  useEffect(() => {
    clearHoverTimers();
    clearHoverGuard();
    positionNavIndicator(null);
  }, [
    pathname,
    hash,
    isMobile,
    clearHoverTimers,
    clearHoverGuard,
    positionNavIndicator,
  ]);

  useEffect(() => {
    return () => {
      clearHoverTimers();
      clearHoverGuard();
    };
  }, [clearHoverTimers, clearHoverGuard]);

  const closeDesktopDropdown = useCallback(() => {
    clearHoverTimers();
    clearHoverGuard();
    setOpenDropdownId(null);
  }, [clearHoverTimers, clearHoverGuard]);

  const closeMobileMenu = useCallback(() => {
    setIsMenuOpen(false);
    setMobileExpandedId(null);
  }, []);

  const closeAllMenus = useCallback(() => {
    closeDesktopDropdown();
    closeMobileMenu();
  }, [closeDesktopDropdown, closeMobileMenu]);

  const handleBrandClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    closeAllMenus();
    if (pathname === siteConfig.routes.home && !hash) {
      event.preventDefault();
      scrollTo(0);
    }
  };

  const toggleMobileMenu = () => {
    setIsMenuOpen((prev) => {
      if (prev) {
        setMobileExpandedId(null);
      }
      return !prev;
    });
  };

  const toggleDesktopDropdown = (id: string, isHoverable = false) => {
    clearHoverTimers();

    if (
      isHoverable &&
      effectiveDropdownId === id &&
      hoverGuardedIdRef.current === id
    ) {
      /* User hovered then clicked intentionally: keep menu pinned open */
      clearHoverGuard();
      return;
    }

    clearHoverGuard();
    setOpenDropdownId((prev) => (prev === id ? null : id));
  };

  const handleDropdownPointerEnter = (
    event: ReactPointerEvent<HTMLElement>,
    id: string,
  ) => {
    if (event.pointerType !== 'mouse' || isMobile) return;

    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }

    if (effectiveDropdownId === id) return;

    if (hoverOpenTimerRef.current !== null) {
      window.clearTimeout(hoverOpenTimerRef.current);
    }

    const delay = effectiveDropdownId ? 0 : HOVER_OPEN_DELAY;
    hoverOpenTimerRef.current = window.setTimeout(() => {
      clearHoverGuard();
      hoverGuardedIdRef.current = id;
      hoverGuardTimerRef.current = window.setTimeout(() => {
        hoverGuardedIdRef.current = null;
        hoverGuardTimerRef.current = null;
      }, HOVER_CLICK_GUARD_MS);
      setOpenDropdownId(id);
      hoverOpenTimerRef.current = null;
    }, delay);
  };

  const handleDropdownPointerLeave = (
    event: ReactPointerEvent<HTMLElement>,
    id: string,
  ) => {
    if (event.pointerType !== 'mouse' || isMobile) return;

    if (hoverOpenTimerRef.current !== null) {
      window.clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }

    hoverCloseTimerRef.current = window.setTimeout(() => {
      setOpenDropdownId((prev) => (prev === id ? null : prev));
      clearHoverGuard();
      hoverCloseTimerRef.current = null;
    }, HOVER_CLOSE_DELAY);
  };

  const toggleMobileAccordion = (id: string) => {
    setMobileExpandedId((prev) => (prev === id ? null : id));
  };

  /* Desktop dropdown & popover outside-click, focus-out, and Escape key handling */
  useEffect(() => {
    if (!effectiveDropdownId) {
      return;
    }

    const activeWrapper = menuWrapperRefs.current[effectiveDropdownId];

    const handlePointerDown = (event: PointerEvent) => {
      if (activeWrapper && !activeWrapper.contains(event.target as Node)) {
        closeDesktopDropdown();
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      if (activeWrapper && !activeWrapper.contains(event.target as Node)) {
        closeDesktopDropdown();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const trigger = menuTriggerRefs.current[effectiveDropdownId];
        closeDesktopDropdown();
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
  }, [effectiveDropdownId, closeDesktopDropdown]);

  /* Mobile menu scroll lock with layout-shift compensation & Escape handling */
  useEffect(() => {
    if (!effectiveMenuOpen) {
      return;
    }

    const headerEl = headerRef.current;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    lockScroll();

    const overflowHidden =
      window.getComputedStyle(document.documentElement).overflowY ===
        'hidden' ||
      window.getComputedStyle(document.body).overflowY === 'hidden';

    if (scrollbarWidth > 0 && overflowHidden) {
      const comp = `${scrollbarWidth}px`;
      document.body.style.paddingRight = comp;
      headerEl?.style.setProperty('--header-scrollbar-comp', comp);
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
      unlockScroll();
      document.body.style.paddingRight = previousPaddingRight;
      headerEl?.style.removeProperty('--header-scrollbar-comp');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [effectiveMenuOpen, lockScroll, unlockScroll]);

  const handleTriggerKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    item: NavItem,
  ) => {
    if (!item.dropdown) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      clearHoverTimers();

      const focusFirstLink = () => {
        const firstLink =
          menuPanelRefs.current[item.id]?.querySelector<HTMLAnchorElement>('a');
        firstLink?.focus();
      };

      if (effectiveDropdownId !== item.id) {
        setOpenDropdownId(item.id);
        requestAnimationFrame(focusFirstLink);
      } else {
        focusFirstLink();
      }
    }
  };

  const handleDropdownPanelKeyDown = (
    event: ReactKeyboardEvent<HTMLDivElement>,
    itemId: string,
  ) => {
    const links = Array.from(
      menuPanelRefs.current[itemId]?.querySelectorAll<HTMLAnchorElement>('a') ??
        [],
    );
    if (links.length === 0) return;

    const currentIndex = links.indexOf(
      document.activeElement as HTMLAnchorElement,
    );

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      const nextIndex =
        currentIndex >= 0 ? (currentIndex + 1) % links.length : 0;
      links[nextIndex].focus();
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      if (currentIndex <= 0) {
        menuTriggerRefs.current[itemId]?.focus();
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

  const isSignInOpen = effectiveDropdownId === headerSignIn.id;

  return (
    <header ref={headerRef} className={headerClasses}>
      <div className="foster-header__bar">
        <Container>
          <div className="foster-header__inner">
            <Link
              to={siteConfig.routes.home}
              className="foster-header__brand"
              aria-label={`${siteConfig.name} home`}
              onClick={handleBrandClick}
            >
              <Logo variant="dark" size="md" alt="" fetchPriority="high" />
            </Link>

            {!isMobile ? (
              <>
                <nav
                  ref={navRef}
                  className="foster-header__nav"
                  aria-label="Primary navigation"
                  onPointerLeave={handleNavPointerLeave}
                >
                  <span
                    ref={navIndicatorRef}
                    className="foster-header__nav-indicator"
                    aria-hidden="true"
                  />

                  <ul className="foster-header__nav-list">
                    {mainNavItems.map((item) => {
                      if (item.dropdown) {
                        const isOpen = effectiveDropdownId === item.id;
                        const isRouteActive = isDropdownActive(
                          pathname,
                          hash,
                          item,
                        );
                        const panelId = `header-dropdown-${item.id}`;

                        return (
                          <li
                            key={item.id}
                            ref={(node) => {
                              menuWrapperRefs.current[item.id] = node;
                            }}
                            className="foster-header__nav-item foster-header__nav-item--dropdown"
                            onPointerEnter={(e) =>
                              handleDropdownPointerEnter(e, item.id)
                            }
                            onPointerLeave={(e) =>
                              handleDropdownPointerLeave(e, item.id)
                            }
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
                              onPointerEnter={handleNavItemPointerEnter}
                              onClick={() =>
                                toggleDesktopDropdown(item.id, true)
                              }
                              onKeyDown={(e) => handleTriggerKeyDown(e, item)}
                            >
                              <span>{item.label}</span>
                              <ChevronDown
                                size={15}
                                strokeWidth={1.75}
                                className="foster-header__chevron"
                                aria-hidden="true"
                              />
                            </button>

                            <div
                              className={`foster-header__dropdown-anchor ${
                                isOpen ? 'is-open' : ''
                              }`}
                              aria-hidden={!isOpen}
                            >
                              <div
                                ref={(node) => {
                                  menuPanelRefs.current[item.id] = node;
                                }}
                                id={panelId}
                                className="foster-header__dropdown-panel"
                                aria-label={`${item.label} menu`}
                                data-lenis-prevent=""
                                onKeyDown={(e) =>
                                  handleDropdownPanelKeyDown(e, item.id)
                                }
                              >
                                <div className="foster-header__dropdown-grid">
                                  {item.dropdown.items.map((subItem) => {
                                    const isSubActive = isRouteMatch(
                                      pathname,
                                      hash,
                                      subItem.path,
                                    );

                                    return (
                                      <Link
                                        key={subItem.id}
                                        to={subItem.path}
                                        tabIndex={isOpen ? undefined : -1}
                                        className={`foster-header__dropdown-link ${
                                          isSubActive ? 'is-active' : ''
                                        }`}
                                        aria-current={
                                          isSubActive ? 'page' : undefined
                                        }
                                        onClick={closeDesktopDropdown}
                                      >
                                        <span className="foster-header__dropdown-head">
                                          <span className="foster-header__dropdown-title">
                                            {subItem.label}
                                          </span>
                                          <ArrowRight
                                            size={14}
                                            strokeWidth={1.75}
                                            className="foster-header__dropdown-arrow"
                                            aria-hidden="true"
                                          />
                                        </span>
                                        <span className="foster-header__dropdown-desc">
                                          {subItem.description}
                                        </span>
                                      </Link>
                                    );
                                  })}
                                </div>

                                <div className="foster-header__dropdown-footer">
                                  <Link
                                    to={item.dropdown.footerLink.path}
                                    tabIndex={isOpen ? undefined : -1}
                                    className="foster-header__dropdown-all"
                                    onClick={closeDesktopDropdown}
                                  >
                                    <span>
                                      {item.dropdown.footerLink.label}
                                    </span>
                                    <ArrowRight
                                      size={15}
                                      strokeWidth={1.75}
                                      className="foster-header__footer-arrow"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                </div>
                              </div>
                            </div>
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
                              onPointerEnter={handleNavItemPointerEnter}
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
                              onPointerEnter={handleNavItemPointerEnter}
                              onClick={() => toggleDesktopDropdown(item.id)}
                            >
                              {item.label}
                            </button>

                            <div
                              className={`foster-header__notice-anchor ${
                                isPlannedOpen ? 'is-open' : ''
                              }`}
                              aria-hidden={!isPlannedOpen}
                            >
                              <div
                                ref={(node) => {
                                  menuPanelRefs.current[item.id] = node;
                                }}
                                id={noticeId}
                                role="dialog"
                                aria-label={`${item.label} status`}
                                className="foster-header__notice-panel"
                                data-lenis-prevent=""
                              >
                                <span className="foster-header__notice-status">
                                  <span
                                    className="foster-header__notice-dot"
                                    aria-hidden="true"
                                  />
                                  {item.plannedInfo.statusLabel}
                                </span>
                                <p className="foster-header__notice-desc">
                                  {item.plannedInfo.description}
                                </p>
                                <div className="foster-header__notice-footer">
                                  <Link
                                    to={item.plannedInfo.nextPath}
                                    tabIndex={isPlannedOpen ? undefined : -1}
                                    className="foster-header__notice-link"
                                    onClick={closeDesktopDropdown}
                                  >
                                    <span>{item.plannedInfo.nextLabel}</span>
                                    <ArrowRight
                                      size={14}
                                      strokeWidth={1.75}
                                      className="foster-header__notice-arrow"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                </div>
                              </div>
                            </div>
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
                        isSignInOpen ? 'is-open' : ''
                      }`}
                      aria-expanded={isSignInOpen}
                      aria-controls="header-planned-sign-in"
                      aria-haspopup="dialog"
                      onClick={() => toggleDesktopDropdown(headerSignIn.id)}
                    >
                      <span className="foster-button__label">
                        {headerSignIn.label}
                      </span>
                    </button>

                    <div
                      className={`foster-header__notice-anchor foster-header__notice-anchor--end ${
                        isSignInOpen ? 'is-open' : ''
                      }`}
                      aria-hidden={!isSignInOpen}
                    >
                      <div
                        ref={(node) => {
                          menuPanelRefs.current[headerSignIn.id] = node;
                        }}
                        id="header-planned-sign-in"
                        role="dialog"
                        aria-label="Sign in status"
                        className="foster-header__notice-panel"
                        data-lenis-prevent=""
                      >
                        <span className="foster-header__notice-status">
                          <span
                            className="foster-header__notice-dot"
                            aria-hidden="true"
                          />
                          {headerSignIn.plannedInfo.statusLabel}
                        </span>
                        <p className="foster-header__notice-desc">
                          {headerSignIn.plannedInfo.description}
                        </p>
                        <div className="foster-header__notice-footer">
                          <Link
                            to={headerSignIn.plannedInfo.nextPath}
                            tabIndex={isSignInOpen ? undefined : -1}
                            className="foster-header__notice-link"
                            onClick={closeDesktopDropdown}
                          >
                            <span>{headerSignIn.plannedInfo.nextLabel}</span>
                            <ArrowRight
                              size={14}
                              strokeWidth={1.75}
                              className="foster-header__notice-arrow"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button
                    to={headerCta.path}
                    variant="primary"
                    size="sm"
                    aria-current={
                      pathname === headerCta.path ? 'page' : undefined
                    }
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
                className={`foster-header__menu-toggle ${
                  effectiveMenuOpen ? 'is-open' : ''
                }`}
                aria-label={
                  effectiveMenuOpen
                    ? 'Close navigation menu'
                    : 'Open navigation menu'
                }
                aria-expanded={effectiveMenuOpen}
                aria-controls="primary-mobile-nav"
                onClick={toggleMobileMenu}
              >
                <span
                  className="foster-header__menu-icon"
                  aria-hidden="true"
                >
                  <span className="foster-header__menu-line" />
                  <span className="foster-header__menu-line" />
                </span>
              </button>
            )}
          </div>
        </Container>
      </div>

      {isMobile ? (
        <nav
          id="primary-mobile-nav"
          className={`foster-header__mobile-nav ${
            effectiveMenuOpen ? 'is-open' : ''
          }`}
          aria-label="Mobile navigation"
          aria-hidden={!effectiveMenuOpen}
          data-lenis-prevent=""
        >
          <Container className="foster-header__mobile-container">
            <ul className="foster-header__mobile-list">
              {mainNavItems.map((item, itemIndex) => {
                const staggerStyle = {
                  '--mobile-item-index': itemIndex,
                } as CSSProperties;

                if (item.dropdown) {
                  const isExpanded = effectiveMobileExpandedId === item.id;
                  const subMenuId = `mobile-submenu-${item.id}`;
                  const isRouteActive = isDropdownActive(pathname, hash, item);

                  return (
                    <li
                      key={item.id}
                      className="foster-header__mobile-item"
                      style={staggerStyle}
                    >
                      <button
                        type="button"
                        tabIndex={effectiveMenuOpen ? undefined : -1}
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

                      <div
                        id={subMenuId}
                        className={`foster-header__mobile-accordion ${
                          isExpanded ? 'is-expanded' : ''
                        }`}
                        aria-hidden={!isExpanded}
                      >
                        <div className="foster-header__mobile-accordion-inner">
                          <ul className="foster-header__mobile-sublist">
                            <li>
                              <Link
                                to={item.dropdown.footerLink.path}
                                tabIndex={isExpanded ? undefined : -1}
                                className="foster-header__mobile-sublink foster-header__mobile-sublink--overview"
                                onClick={closeMobileMenu}
                              >
                                <span>{item.dropdown.footerLink.label}</span>
                                <ArrowRight
                                  size={14}
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                            {item.dropdown.items.map((subItem) => {
                              const isSubActive = isRouteMatch(
                                pathname,
                                hash,
                                subItem.path,
                              );

                              return (
                                <li key={subItem.id}>
                                  <Link
                                    to={subItem.path}
                                    tabIndex={isExpanded ? undefined : -1}
                                    className={`foster-header__mobile-sublink ${
                                      isSubActive ? 'is-active' : ''
                                    }`}
                                    aria-current={
                                      isSubActive ? 'page' : undefined
                                    }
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
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </li>
                  );
                }

                if (item.path) {
                  return (
                    <li
                      key={item.id}
                      className="foster-header__mobile-item"
                      style={staggerStyle}
                    >
                      <NavLink
                        to={item.path}
                        end={item.path === siteConfig.routes.home}
                        tabIndex={effectiveMenuOpen ? undefined : -1}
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
                    <li
                      key={item.id}
                      className="foster-header__mobile-item"
                      style={staggerStyle}
                    >
                      <button
                        type="button"
                        tabIndex={effectiveMenuOpen ? undefined : -1}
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
                            {item.plannedInfo.statusLabel}
                          </span>
                        </span>
                        <ChevronDown
                          size={18}
                          strokeWidth={1.75}
                          className="foster-header__chevron"
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        id={noteId}
                        className={`foster-header__mobile-accordion ${
                          isExpanded ? 'is-expanded' : ''
                        }`}
                        aria-hidden={!isExpanded}
                      >
                        <div className="foster-header__mobile-accordion-inner">
                          <div className="foster-header__mobile-planned-note">
                            <p>{item.plannedInfo.description}</p>
                            <Link
                              to={item.plannedInfo.nextPath}
                              tabIndex={isExpanded ? undefined : -1}
                              className="foster-header__notice-link"
                              onClick={closeMobileMenu}
                            >
                              <span>{item.plannedInfo.nextLabel}</span>
                              <ArrowRight
                                size={14}
                                strokeWidth={1.75}
                                className="foster-header__notice-arrow"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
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
                  tabIndex={effectiveMenuOpen ? undefined : -1}
                  aria-expanded={effectiveMobileExpandedId === headerSignIn.id}
                  aria-controls="mobile-planned-sign-in"
                  onClick={() => toggleMobileAccordion(headerSignIn.id)}
                >
                  {headerSignIn.label}
                </Button>

                <div
                  id="mobile-planned-sign-in"
                  className={`foster-header__mobile-accordion ${
                    effectiveMobileExpandedId === headerSignIn.id
                      ? 'is-expanded'
                      : ''
                  }`}
                  aria-hidden={effectiveMobileExpandedId !== headerSignIn.id}
                >
                  <div className="foster-header__mobile-accordion-inner">
                    <div className="foster-header__mobile-planned-note foster-header__mobile-planned-note--action">
                      <p>{headerSignIn.plannedInfo.description}</p>
                      <Link
                        to={headerSignIn.plannedInfo.nextPath}
                        tabIndex={
                          effectiveMobileExpandedId === headerSignIn.id
                            ? undefined
                            : -1
                        }
                        className="foster-header__notice-link"
                        onClick={closeMobileMenu}
                      >
                        <span>{headerSignIn.plannedInfo.nextLabel}</span>
                        <ArrowRight
                          size={14}
                          strokeWidth={1.75}
                          className="foster-header__notice-arrow"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                to={headerCta.path}
                variant="primary"
                size="lg"
                fullWidth
                tabIndex={effectiveMenuOpen ? undefined : -1}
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
