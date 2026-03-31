import { useQuery } from '@tanstack/react-query';
import { getCoinDetail } from '../api/coins';

export const useCoinDetail = (id: string) => {
  return useQuery({
    queryKey: ['coin', id],
    queryFn: () => getCoinDetail(id),
    enabled: !!id,
  });
};