import { useQuery } from '@tanstack/react-query';
import { languagesApi } from '../api/scripts';

export function useLanguages(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['languages', params],
    queryFn: () => languagesApi.list(params),
    staleTime: 30 * 60 * 1000, // 30 minutes
  });
}

export function useLanguage(code: string | undefined) {
  return useQuery({
    queryKey: ['language', code],
    queryFn: () => languagesApi.get(code!),
    enabled: !!code,
    staleTime: 30 * 60 * 1000,
  });
}
