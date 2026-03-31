import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StatusBar } from 'react-native';

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry : 2,
        refetchOnWindowFocus: false,
      },
    },
  });

  const App = () => {

  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <StatusBar barStyle="dark-content" />
        <AppNavigator />
      </NavigationContainer>
    </QueryClientProvider>
  );
}

export default App;