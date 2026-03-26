import { useQuery } from '@tanstack/react-query';
import { scriptsApi } from '../api/scripts';

export function useScripts(params?: Record<string, unknown>) {
  return useQuery({
    queryKey: ['scripts', params],
    queryFn: () => scriptsApi.list(params),
    staleTime: 60 * 60 * 1000, // 1 hour
  });
}

export function useScript(code: string | undefined) {
  return useQuery({
    queryKey: ['script', code],
    queryFn: () => scriptsApi.get(code!),
    enabled: !!code,
    staleTime: 60 * 60 * 1000,
  });
}

export function useScriptLanguages(code: string | undefined) {
  return useQuery({
    queryKey: ['script-languages', code],
    queryFn: () => scriptsApi.getLanguages(code!),
    enabled: !!code,
    staleTime: 30 * 60 * 1000,
  });
}
