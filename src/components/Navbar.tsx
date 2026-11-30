'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
const links = [{ href: '/', label: 'Home' }, { href: '/experiences', label: 'Explore' }, { href: '/favorites', label: 'Saved' }, { href: '/profile', label: 'Profile' }];
export default function Navbar({ favoriteCount = 0 }: { favoriteCount?: number }) {
  const path = usePathname();
  return <header className="site-header"><Link className="brand" href="/"><span className="brand-mark">✳</span> wanderlust<span className="brand-light">.explorer</span></Link><nav>{links.map(link => <Link key={link.href} className={`nav-link ${path === link.href || (link.href !== '/' && path.startsWith(link.href)) ? 'active' : ''}`} href={link.href}>{link.label}{link.href === '/favorites' && favoriteCount > 0 && <span className="nav-count">{favoriteCount}</span>}</Link>)}</nav><Link className="avatar-link" href="/profile">M</Link></header>;
}
