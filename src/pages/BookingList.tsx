import React from 'react';
import {FlatList, View, Alert} from 'react-native';
import {Appbar, Text, IconButton} from 'react-native-paper';

import {useDoctorStore} from '../store/useDoctorStore';
import styles from '../styles/BookingListStyles';

function BookingList(): React.JSX.Element {
  const bookings = useDoctorStore(state => state.bookings);
  const cancelBooking = useDoctorStore(state => state.cancelBooking);

  const groupedBookings = React.useMemo(() => {
    const map = new Map<
      string,
      {
        doctorName: string;
        timezone?: string;
        timezoneOffset?: string;
        slots: {id: string; label: string}[];
      }
    >();

    bookings.forEach(booking => {
      const doctorId = String(booking.doctorId || booking.doctorName);
      if (!map.has(doctorId)) {
        map.set(doctorId, {
          doctorName: booking.doctorName,
          timezone: booking.timezone,
          timezoneOffset: booking.timezoneOffset,
          slots: [],
        });
      }
      map.get(doctorId)?.slots.push({
        id: booking.id,
        label: booking.slotLabel,
      });
    });

    return Array.from(map.values());
  }, [bookings]);

  const handleCancel = (bookingId: string) => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Yes',
          style: 'destructive',
          onPress: () => cancelBooking(bookingId),
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="My Bookings" />
      </Appbar.Header>

      {groupedBookings.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No bookings yet.</Text>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={styles.content}
          data={groupedBookings}
          keyExtractor={item => item.doctorName}
          renderItem={({item}) => (
            <View style={styles.doctorCard}>
              <View style={styles.doctorHeader}>
                <Text style={styles.doctorName}>{item.doctorName}</Text>
                {item.timezone ? (
                  <Text style={styles.timezoneText}>
                    {item.timezone}
                    {item.timezoneOffset ? ` (${item.timezoneOffset})` : ''}
                  </Text>
                ) : null}
              </View>
              {item.slots.map(slot => (
                <View key={slot.id} style={styles.slotCard}>
                  <Text style={styles.slotLabel}>{slot.label}</Text>
                  <IconButton
                    icon="trash-can-outline"
                    size={20}
                    iconColor="#d32f2f"
                    onPress={() => handleCancel(slot.id)}
                  />
                </View>
              ))}
            </View>
          )}
        />
      )}
    </View>
  );
}

export default BookingList;
