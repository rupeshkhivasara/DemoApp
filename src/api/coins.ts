import { api } from './client';

export type Coin = {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
};

export const getCoins = async ({
  pageParam = 1,
}: {
  pageParam?: number;
}): Promise<Coin[]> => {
  const { data } = await api.get('/coins/markets', {
    params: {
      vs_currency: 'usd',
      per_page: 20,
      page: pageParam,
    },
  });

  return data;
};

export const getCoinDetail = async (id: string) => {
  const { data } = await api.get(`/coins/${id}`);
  return data;
};