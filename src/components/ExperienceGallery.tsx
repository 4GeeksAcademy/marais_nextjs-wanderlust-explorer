'use client';
import { experiences } from '@/data/experiences';
import ExperienceCard from './ExperienceCard';
import SearchBar from './SearchBar';
import FilterBar from './FilterBar';
import { useFavorites } from './AppShell';
import { useExperienceFilters } from '@/hooks/useExperienceFilters';
export default function ExperienceGallery() {
  const filters = useExperienceFilters(experiences);
  const { ids, toggle } = useFavorites();
  const cities = Array.from(new Set(experiences.map(item => item.destination))).sort();
  return <main className="page-wrap"><div className="page-heading"><div><span className="eyebrow">THE WORLD IS YOURS</span><h1>Find your <em>next story.</em></h1><p>Thoughtfully curated experiences, made for curious travelers.</p></div><span className="result-total">{filters.filtered.length} experiences</span></div><div className="filter-panel"><SearchBar value={filters.search} onChange={filters.setSearch} /><FilterBar category={filters.category} destination={filters.destination} onCategory={filters.setCategory} onDestination={filters.setDestination} /></div><div className="quick-destinations"><span>Popular:</span>{cities.slice(0,5).map(d => <button key={d} className={filters.destination === d ? 'selected' : ''} onClick={() => filters.setDestination(filters.destination === d ? '' : d)}>{d.split(',')[0]}</button>)}</div>{filters.filtered.length ? <div className="experience-grid">{filters.filtered.map(experience => <ExperienceCard key={experience.id} experience={experience} favorite={ids.includes(experience.id)} onToggle={toggle} />)}</div> : <div className="empty-state"><span>⌕</span><h2>No se encontraron resultados</h2><p>Probá cambiar la búsqueda o los filtros.</p><button className="text-button" onClick={() => { filters.setSearch(''); filters.setCategory(''); filters.setDestination(''); }}>Clear all filters</button></div>}</main>;
}
