import { useQuery } from '@tanstack/react-query';
import { statsApi } from '../api/scripts';

export function useStats() {
  return useQuery({
    queryKey: ['stats'],
    queryFn: () => statsApi.get(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
