import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { Coin } from '../api/coins';

type Props = {
  coin: Coin;
  onPress: () => void;
};

const CoinItem = ({ coin, onPress }: Props) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View style={{ padding: 16 }}>
        <Text>{coin.name} ({coin.symbol})</Text>
        <Text>${coin.current_price}</Text>
        <Text>{coin.price_change_percentage_24h}%</Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(CoinItem);