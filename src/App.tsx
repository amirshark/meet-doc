/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {QueryClientProvider} from '@tanstack/react-query';
import {Provider as PaperProvider} from 'react-native-paper';

import {queryClient} from './api/queryClient';
import RootNavigator from './components/navigations/RootNavigator';

function App(): React.JSX.Element {
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider>
        <RootNavigator />
      </PaperProvider>
    </QueryClientProvider>
  );
}

export default App;
