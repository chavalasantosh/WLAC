import { useState, useEffect } from 'react';
import { searchApi } from '../api/scripts';

export function useSearch(debounceMs = 300) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchApi.search(query, { page_size: 20 });
        setResults((data as any)?.data?.items || []);
      } catch {
        setResults([]);
      }
      setLoading(false);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [query, debounceMs]);

  return { query, setQuery, results, loading };
}
