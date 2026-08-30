import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Package,
  PlusCircle,
  Heart,
  History,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const Sidebar: React.FC = () => {
  const { sidebarCollapsed, toggleSidebar, favorites, recentlyViewed } = useAppStore();

  const navItems = [
    {
      to: '/products',
      label: 'All Products',
      icon: <Package className="w-5 h-5" />,
    },
    {
      to: '/products/new',
      label: 'Add Product',
      icon: <PlusCircle className="w-5 h-5" />,
    },
    {
      to: '/favorites',
      label: 'Favorites',
      icon: <Heart className="w-5 h-5" />,
      badge: favorites.length > 0 ? favorites.length : undefined,
    },
    {
      to: '/recently-viewed',
      label: 'Recently Viewed',
      icon: <History className="w-5 h-5" />,
      badge: recentlyViewed.length > 0 ? recentlyViewed.length : undefined,
    },
  ];

  return (
    <aside
      className={`sticky top-16 h-[calc(100vh-4rem)] bg-[#150404]/90 backdrop-blur-md border-r border-gold-500/20 transition-all duration-300 z-20 hidden md:flex flex-col justify-between ${
        sidebarCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="p-4">
        {/* Navigation list */}
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/products'}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-3.5 py-3 rounded-xl font-medium text-xs uppercase tracking-wider transition-all group ${
                  isActive
                    ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-mahogany-950 font-bold shadow-gold-glow'
                    : 'text-stone-300 hover:text-gold-300 hover:bg-gold-500/10'
                }`
              }
            >
              <div className="shrink-0">{item.icon}</div>
              {!sidebarCollapsed && (
                <span className="truncate flex-1 font-serif text-sm font-semibold">{item.label}</span>
              )}
              {!sidebarCollapsed && item.badge !== undefined && (
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-gold-500/20 text-gold-300 border border-gold-500/30 group-[.bg-gradient-to-r]:bg-mahogany-950/30 group-[.bg-gradient-to-r]:text-mahogany-950 group-[.bg-gradient-to-r]:border-transparent">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer & Toggle Collapse Button */}
      <div className="p-4 border-t border-gold-500/20">
        {!sidebarCollapsed && (
          <div className="mb-4 p-3.5 rounded-xl bg-[#0F0404] border border-gold-500/30 text-xs">
            <div className="flex items-center gap-1.5 font-serif font-bold text-gold-400 mb-1">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>TIRAN Admin</span>
            </div>
            <p className="text-stone-400 text-[11px] leading-relaxed font-sans">
              High-performance product catalog backed by TanStack Query.
            </p>
          </div>
        )}

        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl border border-stone-800 text-stone-400 hover:text-gold-300 hover:bg-gold-500/10 transition-colors text-xs font-serif uppercase tracking-wider"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse Sidebar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
