import React from 'react';
import {Alert, View, ScrollView} from 'react-native';
import {format} from 'date-fns';
import {Button, Modal, Portal, Text, Card} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../navigations/RootNavigator';
import {
  buildTimeSlots,
  formatTimeTo12Hour,
  getDaySlot,
  getNextDateForDay,
} from '../components/shared/Helper';
import styles from '../styles/BookingModalStyles';

type BookingModalNavigationProp = NativeStackNavigationProp<RootStackParamList>;

type Props = {
  visible: boolean;
  onDismiss: () => void;
  doctor: {
    id: string;
    name: string;
    timezone?: string;
    timezoneOffset?: string;
    days: string[];
    availability: {
      day_of_week?: string;
      available_at?: string;
      available_until?: string;
    }[];
  };
  bookedSlotLabels: Set<string>;
};

function BookingModal({
  visible,
  onDismiss,
  doctor,
  bookedSlotLabels,
}: Props): React.JSX.Element {
  const navigation = useNavigation<BookingModalNavigationProp>();

  const [selectedDay, setSelectedDay] = React.useState<string | undefined>(
    undefined,
  );
  const [selectedSlot, setSelectedSlot] = React.useState<string | undefined>(
    undefined,
  );

  const availableDays = React.useMemo(() => {
    const days = new Set<string>();

    (doctor.availability || []).forEach(item => {
      if (item.day_of_week && item.available_at && item.available_until) {
        days.add(item.day_of_week);
      }
    });

    const result: string[] = [];

    days.forEach(day => {
      const slotWindow = getDaySlot(day, doctor.availability || []);

      if (!slotWindow || !slotWindow.start || !slotWindow.end) {
        return;
      }

      const slotsForDay = buildTimeSlots(slotWindow.start, slotWindow.end);

      if (slotsForDay.length === 0) {
        return;
      }

      const dateForDay = getNextDateForDay(day);
      const dateLabel = dateForDay ? format(dateForDay, 'dd/MM') : undefined;

      const hasUnbooked = slotsForDay.some(slot => {
        const baseLabel = `${formatTimeTo12Hour(slot.start)} - ${formatTimeTo12Hour(slot.end)}`;
        const label = dateLabel ? `${dateLabel} ${baseLabel}` : baseLabel;

        return !bookedSlotLabels.has(label);
      });

      if (hasUnbooked) {
        result.push(day);
      }
    });

    return result;
  }, [bookedSlotLabels, doctor.availability]);

  React.useEffect(() => {
    if (visible && !selectedDay && availableDays.length > 0) {
      setSelectedDay(availableDays[0]);
    } else if (!visible) {
      setSelectedDay(undefined);
      setSelectedSlot(undefined);
    }
  }, [availableDays, selectedDay, visible]);

  const selectedDayDate = React.useMemo(
    () => (selectedDay ? getNextDateForDay(selectedDay) : null),
    [selectedDay],
  );

  const selectedDayDateLabel = React.useMemo(
    () => (selectedDayDate ? format(selectedDayDate, 'dd/MM') : undefined),
    [selectedDayDate],
  );

  const slots = React.useMemo(() => {
    if (!selectedDay) {
      return [];
    }

    const slotWindow = getDaySlot(selectedDay, doctor.availability || []);

    if (!slotWindow || !slotWindow.start || !slotWindow.end) {
      return [];
    }

    const allSlots = buildTimeSlots(slotWindow.start, slotWindow.end);

    const dateForDay = getNextDateForDay(selectedDay);
    const dateLabel = dateForDay ? format(dateForDay, 'dd/MM') : undefined;

    return allSlots.filter(slot => {
      const baseLabel = `${formatTimeTo12Hour(slot.start)} - ${formatTimeTo12Hour(slot.end)}`;
      const label = dateLabel ? `${dateLabel} ${baseLabel}` : baseLabel;

      return !bookedSlotLabels.has(label);
    });
  }, [bookedSlotLabels, doctor.availability, selectedDay]);

  const handleDismiss = () => {
    onDismiss();
  };

  const handleProceed = () => {
    if (!selectedSlot) {
      Alert.alert(
        'Select a time',
        'Please select a time slot before confirming.',
      );
      return;
    }

    navigation.navigate('BookingConfirmation', {
      doctor,
      slotLabel: selectedSlot,
    });
    onDismiss();
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={handleDismiss}
        contentContainerStyle={styles.modalContainer}>
        <Text style={styles.sectionTitle}>Select time slot</Text>
        {availableDays.length === 0 ? (
          <Text>No availability.</Text>
        ) : (
          <>
            <View style={styles.daysContainer}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.daysScrollContent}>
                {availableDays.map(day => {
                  const dateForDay = getNextDateForDay(day);
                  const isSelected = day === selectedDay;

                  return (
                    <Card
                      key={day}
                      style={[
                        styles.dayCard,
                        isSelected && styles.selectedDayCard,
                      ]}
                      onPress={() => {
                        setSelectedDay(day);
                        setSelectedSlot(undefined);
                      }}>
                      <Card.Content style={styles.dayCardContent}>
                        <Text
                          style={[
                            styles.dayText,
                            isSelected && styles.selectedDayText,
                          ]}>
                          {day.substring(0, 3)}
                        </Text>
                        <Text
                          style={[
                            styles.dateText,
                            isSelected && styles.selectedDayText,
                          ]}>
                          {dateForDay ? format(dateForDay, 'dd') : ''}
                        </Text>
                      </Card.Content>
                    </Card>
                  );
                })}
              </ScrollView>
            </View>

            {slots.length === 0 ? (
              <Text>No time slots for selected day.</Text>
            ) : (
              <ScrollView style={styles.slotsContainer}>
                <View style={styles.slotsGrid}>
                  {slots.map(slot => {
                    const baseLabel = `${formatTimeTo12Hour(slot.start)} - ${formatTimeTo12Hour(slot.end)}`;
                    const label = selectedDayDateLabel
                      ? `${selectedDayDateLabel} ${baseLabel}`
                      : baseLabel;
                    const isSelected = selectedSlot === label;

                    return (
                      <Button
                        key={label}
                        mode={isSelected ? 'contained' : 'outlined'}
                        style={styles.slotButton}
                        labelStyle={styles.slotButtonLabel}
                        onPress={() => setSelectedSlot(label)}>
                        {formatTimeTo12Hour(slot.start)}
                      </Button>
                    );
                  })}
                </View>
              </ScrollView>
            )}

            {selectedSlot ? (
              <Text style={styles.selectedSlotText}>
                Selected: {selectedSlot}
              </Text>
            ) : null}

            <View style={styles.modalActions}>
              <Button
                mode="text"
                style={styles.modalActionButton}
                onPress={handleDismiss}>
                Cancel
              </Button>
              <Button
                mode="contained"
                style={styles.modalActionButton}
                onPress={handleProceed}>
                Proceed
              </Button>
            </View>
          </>
        )}
      </Modal>
    </Portal>
  );
}

export default BookingModal;
