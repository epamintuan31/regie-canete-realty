'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard, Building2, PlusCircle, Images, LogOut, ExternalLink, User,
} from 'lucide-react';
import { adminLogout } from '@/services/authService';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

const navItems = [
  { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/properties', icon: Building2, label: 'Properties' },
  { href: '/admin/properties/new', icon: PlusCircle, label: 'Add Property' },
  { href: '/admin/gallery', icon: Images, label: 'Gallery' },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();

  const handleLogout = async () => {
    await adminLogout();
    toast.success('Logged out successfully');
    router.replace('/admin/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-brand-950 text-white flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-brand-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center shrink-0">
            <span className="font-heading font-bold text-lg">R</span>
          </div>
          <div>
            <div className="font-heading font-bold text-sm leading-none">Regie Cañete</div>
            <div className="text-brand-400 text-xs mt-0.5">Admin Panel</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200',
              pathname === href || (href !== '/admin/dashboard' && pathname.startsWith(href) && href !== '/admin/properties/new')
                ? 'bg-brand-600 text-white shadow-brand'
                : 'text-brand-300 hover:text-white hover:bg-brand-800'
            )}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}

        <div className="pt-4 mt-4 border-t border-brand-800">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-brand-300 hover:text-white hover:bg-brand-800 transition-all"
          >
            <ExternalLink size={18} />
            View Site
          </Link>
        </div>
      </nav>

      {/* User / Logout */}
      <div className="p-4 border-t border-brand-800">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 bg-brand-700 rounded-full flex items-center justify-center shrink-0">
            <User size={15} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-white truncate">{user?.email || 'Admin'}</div>
            <div className="text-brand-400 text-[11px]">Administrator</div>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-brand-300 hover:text-white hover:bg-rose-500/20 transition-all duration-200"
        >
          <LogOut size={17} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
