import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface RouteLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  children: ReactNode;
}

export default function RouteLink({ to, children, ...rest }: RouteLinkProps) {
  return (
    <Link to={to} {...rest}>
      {children}
    </Link>
  );
}
