import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'outline-primary';
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
  disabled?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  onClick,
  type = 'button',
  className,
  disabled,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-[10px]';
  const variants = {
    primary:
      'bg-primary text-white px-[60px] py-5 hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed',
    outline:
      'border border-[#99A3AA] text-[#99A3AA] px-[60px] py-5 hover:bg-[#99A3AA] hover:text-white',
    'outline-primary':
      'border border-[#333] text-[#333] px-8 py-3 hover:bg-[#333] hover:text-white',
  };

  const classes = cn(base, variants[variant], className);

  if (to) {
    return <Link to={to} className={classes}>{children}</Link>;
  }
  if (href) {
    return <a href={href} className={classes}>{children}</a>;
  }
  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
