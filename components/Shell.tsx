'use client';
import { useEffect, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from './AuthProvider';

const NAV = [
  { href: '/', label: 'Overview', admin: false },
  { href: '/appointments', label: 'Appointments', admin: false },
  { href: '/availability', label: 'Working hours', admin: false },
  { href: '/doctors', label: 'Doctors', admin: true },
  { href: '/clinic', label: 'Clinic details', admin: true },
];

export default function Shell({ children }: { children: ReactNode }) {
  const { user, ready, signOut } = useAuth();
  const path = usePathname();
  const router = useRouter();
  const onLogin = path === '/login';

  useEffect(() => { if (ready && !user && !onLogin) router.replace('/login'); }, [ready, user, onLogin, router]);

  if (onLogin) return <>{children}</>;
  if (!ready || !user) return <div className="page"><p className="muted">Loading…</p></div>;

  const items = NAV.filter((n) => !n.admin || user.role === 'admin');
  return (
    <div className="shell">
      <aside className="side">
        <div className="side-brand"><Image src="/logo.jpg" alt="" width={40} height={40} priority /><span>TibaBook</span></div>
        <nav aria-label="Dashboard">
          {items.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? 'page' : undefined}>{n.label}</Link>
          ))}
        </nav>
        <div className="side-foot">
          <strong>{user.name}</strong>
          <span>{user.role === 'admin' ? 'Admin' : 'Doctor'}</span>
          <button onClick={signOut}>Sign out</button>
        </div>
      </aside>
      <main className="page">{children}</main>
    </div>
  );
}
