import { useQuery } from '@tanstack/react-query';
import { getSiteContent } from '../api/endpoints';
import type { SiteContent } from '../types';

export function useSiteContent(key: string, fallback?: Partial<SiteContent>) {
  const query = useQuery({
    queryKey: ['siteContent', key],
    queryFn: () => getSiteContent(key),
    staleTime: 0,
    retry: false,
  });

  return {
    data: query.data || fallback || null,
    isLoading: query.isLoading,
    content: query.data?.content || fallback?.content || '',
  };
}
