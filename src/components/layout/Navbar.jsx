import { memo } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Container, Button } from '@/components/ui';
import { mainNavigation, siteConfig } from '@/config';
import { useAppContext } from '@/context';
import { useScrollPosition } from '@/hooks';
import { cn } from '@/utils';
import logo from '@/assets/images/logo.jpg';

function Navbar() {
  const { isNavOpen, toggleNav, closeNav } = useAppContext();
  const { y } = useScrollPosition();
  const isScrolled = y > 8;

  return (
    <header
      className={cn(
        'glass-nav sticky top-0 z-50 border-b transition-all duration-300',
        isScrolled ? 'border-border shadow-soft' : 'border-transparent'
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <NavLink
          to="/"
          className="flex items-center gap-3"
          onClick={closeNav}
          aria-label={siteConfig.name}
        >
          <img
            src={logo}
            alt={siteConfig.legalName}
            className="shadow-soft h-12 w-12 rounded-full object-cover sm:h-14 sm:w-14"
          />
          <span className="text-heading hidden text-sm font-extrabold tracking-wide sm:block">
            {siteConfig.shortName}
          </span>
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {mainNavigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-[12px] px-3.5 py-2 text-sm font-medium transition-colors duration-300',
                  isActive
                    ? 'bg-primary-light text-primary'
                    : 'text-nav hover:text-primary'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contact" size="sm">
            Nhận tư vấn
          </Button>
        </div>

        <button
          type="button"
          className="border-border text-nav inline-flex h-11 w-11 items-center justify-center rounded-[12px] border lg:hidden"
          aria-label={isNavOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={isNavOpen}
          onClick={toggleNav}
        >
          {isNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {isNavOpen ? (
        <div className="border-border border-t bg-white/95 backdrop-blur-xl lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {mainNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={closeNav}
                className={({ isActive }) =>
                  cn(
                    'rounded-[12px] px-3 py-3 text-sm font-medium',
                    isActive
                      ? 'bg-primary-light text-primary'
                      : 'text-nav hover:bg-background'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button to="/contact" className="mt-2" onClick={closeNav}>
              Nhận tư vấn
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

export default memo(Navbar);
