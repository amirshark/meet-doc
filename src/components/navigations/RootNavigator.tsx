import React from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import DoctorList from '../../pages/DoctorList';
import BookingList from '../../pages/BookingList';
import DoctorDetails from '../../pages/DoctorDetails';
import BookingConfirmation from '../../pages/BookingConfirmation';
import { GroupedDoctor } from '../../store/useDoctorStore';

export type RootStackParamList = {
  MainTabs: undefined;
  DoctorDetails: {
    doctor: GroupedDoctor;
  };
  BookingConfirmation: {
    doctor: GroupedDoctor;
    slotLabel: string;
  };
};

export type MainTabParamList = {
  BookDocs: undefined;
  MyBookings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs(): React.JSX.Element {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1976d2',
        tabBarInactiveTintColor: '#9e9e9e',
        tabBarIcon: ({color, size}) => {
          let iconName = 'circle';

          if (route.name === 'BookDocs') {
            iconName = 'stethoscope';
          } else if (route.name === 'MyBookings') {
            iconName = 'calendar-check';
          } else if (route.name === 'Account') {
            iconName = 'account';
          }

          return <Icon name={iconName} color={color} size={size} />;
        },
      })}>
      <Tab.Screen
        name="BookDocs"
        component={DoctorList}
        options={{title: 'Book Docs'}}
      />
      <Tab.Screen
        name="MyBookings"
        component={BookingList}
        options={{title: 'My Bookings'}}
      />
    </Tab.Navigator>
  );
}

function RootNavigator(): React.JSX.Element {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" />
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="DoctorDetails" component={DoctorDetails} />
        <Stack.Screen
          name="BookingConfirmation"
          component={BookingConfirmation}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default RootNavigator;
