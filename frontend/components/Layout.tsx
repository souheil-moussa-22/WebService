import { useRouter } from 'next/router';
import Link from 'next/link';
import { ReactNode } from 'react';

const nav = [
  { href: '/dashboard', icon: '📊', label: 'Dashboard' },
  { href: '/vehicles', icon: '🚗', label: 'Vehicles' },
  { href: '/traffic', icon: '🚦', label: 'Traffic' },
  { href: '/incidents', icon: '⚠️', label: 'Incidents' },
  { href: '/notifications', icon: '🔔', label: 'Notifications' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-xl font-bold">🚦 Urban Traffic</h1>
          <p className="text-gray-400 text-sm mt-1">Management Platform</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {nav.map(item => (
            <Link key={item.href} href={item.href} className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${router.pathname === item.href ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-800'}`}>
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition">
            <span>🚪</span><span>Logout</span>
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto p-8">
        {children}
      </main>
    </div>
  );
}
