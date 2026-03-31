import React from 'react';
import { View, Text } from 'react-native';
import { useCoinDetail } from '../hooks/useCoinDetail';
import Loader from '../components/Loader';
import { ErrorView } from '../components/ErrorView';

const DetailScreen = ({ route }: any) => {
  const { id } = route.params;
  const { data, isLoading, error, refetch } = useCoinDetail(id);

  if (isLoading) return <Loader />;
  if (error) return <ErrorView message="Error loading details" onRetry={refetch} />;

  return (
    <View style={{ padding: 16 }}>
      <Text>{data.name}</Text>
      <Text>Price: ${data.market_data.current_price.usd}</Text>
      <Text>Market Cap: {data.market_data.market_cap.usd}</Text>
      <Text>24h High: {data.market_data.high_24h.usd}</Text>
      <Text>24h Low: {data.market_data.low_24h.usd}</Text>
    </View>
  );
};

export default DetailScreen;