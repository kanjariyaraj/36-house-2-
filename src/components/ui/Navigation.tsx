import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  exact?: boolean;
}

const NavLink = ({ href, children, exact = false }: NavLinkProps) => {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname?.startsWith(href);
  
  return (
    <Link 
      href={href}
      className={`
        inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
        ${isActive 
          ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' 
          : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
        }
      `}
    >
      {children}
    </Link>
  );
};

interface NavItem {
  href: string;
  label: string;
  role?: string[];
  exact?: boolean;
}

interface NavigationProps {
  userRole?: string;
  items: NavItem[];
}

const Navigation = ({ userRole, items }: NavigationProps) => {
  const filteredItems = items.filter(item => 
    !item.role || item.role.includes(userRole || '')
  );
  
  return (
    <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-1">
      {filteredItems.map((item) => (
        <NavLink 
          key={item.href} 
          href={item.href} 
          exact={item.exact}
        >
          {item.label}
        </NavLink>
      ))}
    </div>
  );
};

export default Navigation;