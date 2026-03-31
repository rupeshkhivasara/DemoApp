import { useInfiniteQuery } from '@tanstack/react-query';
import { Coin, getCoins } from '../api/coins';

export const useCoins = () => {
  return useInfiniteQuery<Coin[], Error>({
    queryKey: ['coins'],

    queryFn: ({ pageParam }) =>
      getCoins({ pageParam: pageParam as number }),

    initialPageParam: 1,

    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || lastPage.length === 0) return undefined;
      return allPages.length + 1;
    },
  });
};