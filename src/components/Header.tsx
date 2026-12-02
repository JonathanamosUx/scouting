import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '../data/fresnilloData';

export function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMouseEnter = (label: string) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 130);
  };

  const isRouteActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const middleNavItems = NAVIGATION_ITEMS.filter((item) => item.label !== 'Contact');
  const contactItem = NAVIGATION_ITEMS.find((item) => item.label === 'Contact');

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#AEB8BF]/35"
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-baseline gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#102D45]"
          aria-label="Fresnillo plc Home"
        >
          <span className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold tracking-[0.14em] text-[#102D45]">
            FRESNILLO
          </span>
          <span className="font-[family-name:var(--font-heading)] text-xs font-semibold tracking-wider text-[#B69A5A]">
            plc
          </span>
        </Link>

        {/* Zone 2: Desktop Primary Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
          {middleNavItems.map((item) => {
            const active = isRouteActive(item.to);
            const hasDropdown = Boolean(item.dropdown?.length);
            const isOpen = openDropdown === item.label;

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => hasDropdown && handleMouseEnter(item.label)}
                onMouseLeave={() => hasDropdown && handleMouseLeave()}
              >
                <div className="flex items-center gap-0.5">
                  <Link
                    to={item.to}
                    onClick={() => setOpenDropdown(null)}
                    className={`relative py-2 text-[13px] xl:text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active
                        ? 'text-[#102D45] font-semibold'
                        : 'text-[#20272C]/80 hover:text-[#102D45]'
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B69A5A]"
                      />
                    )}
                  </Link>
                  {hasDropdown && (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`Toggle ${item.label} menu`}
                      onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      className="p-1 text-[#20272C]/65 hover:text-[#102D45] transition-colors shrink-0"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#102D45]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>

                {hasDropdown && isOpen && (
                  <div
                    role="menu"
                    aria-label={`${item.label} submenu`}
                    className="absolute left-0 top-full pt-2 w-64 z-50"
                  >
                    <div className="bg-white border border-[#AEB8BF]/45 shadow-xl py-2">
                      <div className="px-4 py-1.5 border-b border-[#F3F5F6] mb-1">
                        <Link
                          to={item.to}
                          onClick={() => setOpenDropdown(null)}
                          className="text-xs font-semibold tracking-wider text-[#B69A5A] hover:text-[#102D45] transition-colors"
                        >
                          {item.label} Overview
                        </Link>
                      </div>
                      {item.dropdown?.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          role="menuitem"
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-[13px] font-medium text-[#20272C]/85 hover:bg-[#F3F5F6] hover:text-[#102D45] transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Contact Action & Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          {contactItem && (
            <Link
              to={contactItem.to}
              className={`hidden lg:inline-flex items-center justify-center px-4 py-2 text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isRouteActive('/contact')
                  ? 'bg-[#B69A5A] text-white'
                  : 'bg-[#102D45] text-white hover:bg-[#0A1E2F]'
              }`}
            >
              Contact
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-[#102D45] hover:bg-[#F3F5F6] transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#AEB8BF]/35 bg-white max-h-[calc(100vh-72px)] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="divide-y divide-[#F3F5F6] px-4 py-3">
            {NAVIGATION_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.dropdown?.length);
              const isExpanded = mobileExpanded === item.label;

              return (
                <div key={item.label} className="py-1">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.to}
                      onClick={() => setMobileOpen(false)}
                      className={`flex-1 py-3 text-sm font-semibold ${
                        isRouteActive(item.to) ? 'text-[#102D45]' : 'text-[#20272C]'
                      }`}
                    >
                      {item.label}
                    </Link>
                    {hasDropdown && (
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-label={`Expand ${item.label} links`}
                        onClick={() =>
                          setMobileExpanded(isExpanded ? null : item.label)
                        }
                        className="flex h-11 w-11 items-center justify-center text-[#102D45]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    )}
                  </div>

                  {hasDropdown && isExpanded && (
                    <div className="bg-[#F3F5F6] px-4 py-2 mb-2 space-y-1">
                      {item.dropdown?.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-sm text-[#20272C]/85 hover:text-[#102D45]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
