import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  to?: string;
  onClick?: () => void;
}

export default function Card({ children, className, to, onClick }: CardProps) {
  const base =
    'bg-white rounded-xl border border-gray-border/60 p-6 transition-all duration-300 break-words [overflow-wrap:break-word]';

  const interactive = to
    ? 'hover:shadow-card-hover hover:-translate-y-1 hover:border-primary/40 cursor-pointer group'
    : '';

  const classes = cn(base, interactive, className);

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <div onClick={onClick} className={cn(base, className)}>
      {children}
    </div>
  );
}
