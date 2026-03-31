import React from 'react';
import { FlatList, ActivityIndicator } from 'react-native';
import { useCoins } from '../hooks/useCoins';
import CoinItem from '../components/CoinItem';
import Loader from '../components/Loader';
import { ErrorView } from '../components/ErrorView';
import { Coin } from '../api/coins';

const CoinListScreen = ({ navigation }: any) => {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isFetching,
  } = useCoins();

  // flatten pages
const coins: Coin[] = data?.pages.flat() ?? [];  

  if (isLoading) return <Loader />;
  if (error) return <ErrorView message="Error loading coins" onRetry={refetch} />;

  return (
    <FlatList
      data={coins}
      keyExtractor={(item) => item.id}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
      onEndReachedThreshold={0.5}
      refreshing={isFetching}
      onRefresh={refetch}
      ListFooterComponent={
        isFetchingNextPage ? <ActivityIndicator style={{ margin: 16 }} /> : null
      }
      renderItem={({ item }) => (
        <CoinItem
          coin={item}
          onPress={() => navigation.navigate('CoinDetailScreen', { id: item.id })}
        />
      )}
    />
  );
};

export default CoinListScreen;