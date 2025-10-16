import { 
  LayoutDashboard, 
  Package, 
  Truck, 
  BarChart3, 
  Users,
  MapPin
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { cn } from '@/lib/utils';

const adminNavItems = [
  { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Karung', href: '/admin/karung', icon: Package },
  { name: 'Paket', href: '/admin/paket', icon: Package },
  { name: 'Monitoring', href: '/admin/monitoring', icon: BarChart3 },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Wilayah', href: '/admin/regions', icon: MapPin },
];

const kurirNavItems = [
  { name: 'Dashboard', href: '/kurir/dashboard', icon: LayoutDashboard },
  { name: 'Karung Saya', href: '/kurir/karung', icon: Truck },
];

export function Sidebar() {
  const { user } = useAuthStore();
  const navItems = user?.role === 'admin' ? adminNavItems : kurirNavItems;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <nav className="p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              )
            }
          >
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}