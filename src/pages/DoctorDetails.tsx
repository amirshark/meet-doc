import React from 'react';
import { ScrollView, View } from 'react-native';
import { format } from 'date-fns';
import { Appbar, Button, Card, Text } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { RootStackParamList } from '../components/navigations/RootNavigator';
import {
  formatTimeTo12Hour,
  getDaySlot,
  getNextDateForDay,
} from '../components/shared/Helper';
import { useDoctorStore } from '../store/useDoctorStore';
import styles from '../styles/DoctorDetailsStyles';
import BookingModal from '../components/BookingModal';

type DoctorDetailsRouteProp = RouteProp<RootStackParamList, 'DoctorDetails'>;

type DoctorDetailsNavigationProp = NativeStackNavigationProp<
  RootStackParamList
>;

const DAYS: string[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

function DoctorDetails(): React.JSX.Element {
  const navigation = useNavigation<DoctorDetailsNavigationProp>();
  const route = useRoute<DoctorDetailsRouteProp>();
  const { doctor: paramDoctor } = route.params;

  const doctor =
    useDoctorStore(state =>
      state.groupedDoctors.find(
        d => String(d.id) === String(paramDoctor.id),
      ),
    ) || paramDoctor;

  const [modalVisible, setModalVisible] = React.useState(false);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={navigation.goBack} />
        <Appbar.Content title={doctor.name} />
      </Appbar.Header>

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Text style={styles.nameText}>{doctor.name}</Text>
            {doctor.timezone ? (
              <Text style={styles.timezoneText}>{doctor.timezone}</Text>
            ) : null}
            {doctor.timezoneOffset ? (
              <Text style={styles.offsetText}>{doctor.timezoneOffset}</Text>
            ) : null}
            <Text style={styles.sectionTitle}>Availability</Text>
            <View style={styles.availabilityContainer}>
              {DAYS.map(day => {
                const slotWindow = getDaySlot(day, doctor.availability || []);
                const hasWindow = Boolean(
                  slotWindow && slotWindow.start && slotWindow.end,
                );
                const dateForDay = getNextDateForDay(day);
                const dateLabel = dateForDay
                  ? format(dateForDay, 'dd/MM')
                  : undefined;

                const dayStatus = doctor.dayStatus?.[day];

                let displayStart = slotWindow?.start;
                let displayEnd = slotWindow?.end;
                let fullyBookedForDay = false;

                if (dayStatus) {
                  fullyBookedForDay = dayStatus.isFullyBooked;
                  if (
                    !fullyBookedForDay &&
                    dayStatus.displayStart &&
                    dayStatus.displayEnd
                  ) {
                    displayStart = dayStatus.displayStart;
                    displayEnd = dayStatus.displayEnd;
                  }
                }

                const available = hasWindow && !fullyBookedForDay;

                if (!day) {
                  return null;
                }

                return (
                  <View key={day} style={styles.availabilityRow}>
                    <Text style={styles.dayText}>{day}</Text>
                    <Text
                      style={[
                        styles.timeText,
                        available
                          ? styles.timeAvailable
                          : styles.timeUnavailable,
                      ]}>
                      {available && displayStart && displayEnd
                        ? `${dateLabel ? `${dateLabel} ` : ''}${formatTimeTo12Hour(displayStart)} - ${formatTimeTo12Hour(displayEnd)}`
                        : fullyBookedForDay
                          ? 'Fully booked'
                          : 'Not available'}
                    </Text>
                  </View>
                );
              })}
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
      <View style={styles.bottomBar}>
        <Button
          mode="outlined"
          style={styles.bottomButton}
          onPress={navigation.goBack}>
          Back
        </Button>
        <Button
          mode="contained"
          style={styles.bottomButton}
          onPress={() => {
            setModalVisible(true);
          }}>
          Book
        </Button>
      </View>
      <BookingModal
        visible={modalVisible}
        onDismiss={() => setModalVisible(false)}
        doctor={doctor}
        bookedSlotLabels={new Set(doctor.bookedSlotLabels || [])}
      />
    </View>
  );
}

export default DoctorDetails;
