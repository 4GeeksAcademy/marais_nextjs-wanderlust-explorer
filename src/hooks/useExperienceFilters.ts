'use client';

import { useCallback, useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { Experience } from '@/data/experiences';

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function useExperienceFilters(items: Experience[]) {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const search = params.get('search') ?? '';
  const category = params.get('category') ?? '';
  const destination = params.get('destination') ?? '';

  const update = useCallback((key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value); else next.delete(key);
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [params, pathname, router]);

  const clear = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const filtered = useMemo(() => {
    let expression: RegExp | null = null;
    try { if (search) expression = new RegExp(escapeRegex(search), 'i'); } catch { expression = null; }
    return items.filter((item) =>
      (!expression || expression.test(item.title)) &&
      (!category || item.category.toLowerCase() === category.toLowerCase()) &&
      (!destination || item.destination.toLowerCase().includes(destination.toLowerCase()))
    );
  }, [items, search, category, destination]);

  return { filtered, search, category, destination, clear, setSearch: (v: string) => update('search', v), setCategory: (v: string) => update('category', v), setDestination: (v: string) => update('destination', v) };
}
