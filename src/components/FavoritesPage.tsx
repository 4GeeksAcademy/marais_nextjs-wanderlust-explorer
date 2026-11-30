'use client';
import Link from 'next/link';
import { experiences } from '@/data/experiences';
import ExperienceCard from './ExperienceCard';
import { useFavorites } from './AppShell';
export default function FavoritesPage() { const { ids, toggle } = useFavorites(); const saved = experiences.filter(x => ids.includes(x.id)); return <main className="page-wrap"><div className="page-heading"><div><span className="eyebrow">YOUR PERSONAL COLLECTION</span><h1>Saved <em>stories.</em></h1><p>All the experiences you want to remember.</p></div><span className="result-total">{saved.length} saved</span></div>{saved.length ? <div className="experience-grid">{saved.map(x => <ExperienceCard key={x.id} experience={x} favorite onToggle={toggle}/>)}</div> : <div className="empty-state"><span>♡</span><h2>Your collection is waiting</h2><p>Tap the heart on an experience to save it here.</p><Link className="primary-button" href="/experiences">Discover experiences ↗</Link></div>}</main>; }
