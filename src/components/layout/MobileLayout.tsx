'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HomeIcon, BriefcaseIcon, WalletIcon, UserIcon } from '../icons';

interface MobileLayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

const navItems = [
  { href: '/dashboard', label: 'Início', icon: HomeIcon },
  { href: '/jobs', label: 'Serviços', icon: BriefcaseIcon },
  { href: '/payments', label: 'Pagamentos', icon: WalletIcon },
  { href: '/profile', label: 'Perfil', icon: UserIcon },
];

export default function MobileLayout({ children, hideNav = false }: MobileLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Main Content */}
      <main className={`flex-1 ${!hideNav ? 'pb-20' : ''}`}>
        {children}
      </main>

      {/* Bottom Navigation */}
      {!hideNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 safe-bottom z-50">
          <div className="flex items-center justify-around max-w-lg mx-auto">
            {navItems.map((item) => {
              const isActive = pathname.startsWith(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={isActive ? 'bottom-nav-item-active' : 'bottom-nav-item'}
                >
                  <Icon className="w-6 h-6" />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
