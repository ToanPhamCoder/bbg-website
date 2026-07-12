import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { HiOutlineMenuAlt3, HiOutlineX } from 'react-icons/hi';
import { Container, Button } from '@/components/ui';
import { mainNavigation } from '@/config';
import { siteConfig } from '@/config';
import { useAppContext } from '@/context';
import { useScrollPosition } from '@/hooks';
import { cn } from '@/utils';

function Navbar() {
  const { isNavOpen, toggleNav, closeNav } = useAppContext();
  const { y } = useScrollPosition();
  const isScrolled = y > 8;

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-200',
        isScrolled
          ? 'border-border bg-surface/95 backdrop-blur'
          : 'bg-surface border-transparent'
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <NavLink
          to="/"
          className="font-display text-title text-brand-800"
          onClick={closeNav}
        >
          {siteConfig.shortName}
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {mainNavigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-brand-50 text-brand-800'
                    : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button to="/contact" size="sm">
            Get in touch
          </Button>
        </div>

        <button
          type="button"
          className="border-border inline-flex h-10 w-10 items-center justify-center rounded-md border md:hidden"
          aria-label={isNavOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isNavOpen}
          onClick={toggleNav}
        >
          {isNavOpen ? (
            <HiOutlineX className="h-5 w-5" />
          ) : (
            <HiOutlineMenuAlt3 className="h-5 w-5" />
          )}
        </button>
      </Container>

      {isNavOpen ? (
        <div className="border-border bg-surface border-t md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {mainNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={closeNav}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-3 text-sm font-medium',
                    isActive
                      ? 'bg-brand-50 text-brand-800'
                      : 'text-ink-muted hover:bg-surface-muted'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button to="/contact" className="mt-2" onClick={closeNav}>
              Get in touch
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

export default memo(Navbar);
