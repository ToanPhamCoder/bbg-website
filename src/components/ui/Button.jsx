import { memo } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils';

const variants = {
  primary:
    'bg-primary text-white shadow-button hover:bg-primary-600 hover:shadow-card-hover',
  secondary:
    'bg-white text-primary border-2 border-primary hover:bg-primary-light',
  orange:
    'bg-orange text-white shadow-[0_8px_24px_rgba(242,139,34,0.28)] hover:bg-orange-hover',
  white:
    'bg-white text-primary shadow-soft hover:bg-primary-light hover:shadow-card-hover',
  ghost: 'bg-transparent text-nav hover:text-primary hover:bg-primary-light',
};

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-8 text-base',
};

function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  to,
  type = 'button',
  disabled = false,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-[14px] font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    sizes[size],
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} {...props}>
      {children}
    </button>
  );
}

export default memo(Button);
