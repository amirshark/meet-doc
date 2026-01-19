import React from 'react';
import {Alert, ScrollView, View} from 'react-native';
import {Appbar, Button, Card, Text} from 'react-native-paper';
import {useNavigation, useRoute} from '@react-navigation/native';
import type {RouteProp} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';

import type {RootStackParamList} from '../components/navigations/RootNavigator';
import {bookSlot} from '../api/apiClient';
import {useDoctorStore, type Booking} from '../store/useDoctorStore';
import styles from '../styles/BookingConfirmationStyles';

type BookingConfirmationRouteProp = RouteProp<
  RootStackParamList,
  'BookingConfirmation'
>;

type BookingConfirmationNavigationProp = NativeStackNavigationProp<
  RootStackParamList
>;

function BookingConfirmation(): React.JSX.Element {
  const navigation = useNavigation<BookingConfirmationNavigationProp>();
  const route = useRoute<BookingConfirmationRouteProp>();

  const {doctor, slotLabel} = route.params;

  const setBookings = useDoctorStore(state => state.setBookings);

  const handleConfirm = React.useCallback(async () => {
    const booking: Booking = {
      id: `${doctor.id}-${slotLabel}`,
      doctorId: doctor.id,
      doctorName: doctor.name,
      timezone: doctor.timezone,
      timezoneOffset: doctor.timezoneOffset,
      slotLabel,
    };

    try {
      const updatedBookings = await bookSlot(booking);

      setBookings(updatedBookings);

      Alert.alert('Booking saved', 'Your appointment has been saved.', [
        {
          text: 'OK',
          onPress: () => navigation.navigate('MainTabs'),
        },
      ]);
    } catch (error) {
      Alert.alert(
        'Error',
        'There was a problem saving your booking. Please try again.',
      );
    }
  }, [doctor, navigation, setBookings, slotLabel]);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={navigation.goBack} />
        <Appbar.Content title="Booking Confirmation" />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.headingText}>Appointment confirmed</Text>
            <Text style={styles.doctorNameText}>{doctor.name}</Text>
            {doctor.timezone ? (
              <Text style={styles.detailText}>{doctor.timezone}</Text>
            ) : null}
            {doctor.timezoneOffset ? (
              <Text style={styles.detailText}>{doctor.timezoneOffset}</Text>
            ) : null}

            <View style={styles.sectionSpacer} />

            <Text style={styles.sectionTitle}>Scheduled time</Text>
            <Text style={styles.slotText}>{slotLabel}</Text>
          </Card.Content>
        </Card>
      </ScrollView>
      <View style={styles.bottomBar}>
        <Button
          mode="outlined"
          style={styles.bottomButton}
          onPress={navigation.goBack}>
          Cancel
        </Button>
        <Button
          mode="contained"
          style={styles.bottomButton}
          onPress={handleConfirm}>
          Confirm
        </Button>
      </View>
    </View>
  );
}

export default BookingConfirmation;
