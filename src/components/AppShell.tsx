'use client';
import { createContext, useContext, useState } from 'react';
import Navbar from './Navbar';
const FavoriteContext = createContext<{ ids: string[]; toggle: (id: string) => void }>({ ids: [], toggle: () => undefined });
export function useFavorites() { return useContext(FavoriteContext); }
export default function AppShell({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const toggle = (id: string) => setIds(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  return <FavoriteContext.Provider value={{ ids, toggle }}><Navbar favoriteCount={ids.length} />{children}<footer className="site-footer"><span>✳ wanderlust.explorer</span><span>Collect moments, not things.</span><span>Made for the curious soul © 2026</span></footer></FavoriteContext.Provider>;
}
