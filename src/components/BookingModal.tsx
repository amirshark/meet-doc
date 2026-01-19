import React from 'react';
import {Alert, View, StyleSheet, ScrollView} from 'react-native';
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
      // Reset state when modal is closed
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

const styles = StyleSheet.create({
  modalContainer: {
    margin: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    maxHeight: '80%',
  },
  sectionTitle: {
    marginBottom: 16,
    fontWeight: 'bold',
    fontSize: 18,
  },
  daysContainer: {
    marginBottom: 16,
  },
  daysScrollContent: {
    paddingRight: 16,
    paddingBottom: 8,
  },
  dayCard: {
    marginRight: 8,
    width: 60,
    backgroundColor: '#f5f5f5',
    elevation: 0,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectedDayCard: {
    backgroundColor: '#1976d2',
    borderColor: '#1976d2',
  },
  dayCardContent: {
    paddingHorizontal: 4,
    paddingVertical: 8,
    alignItems: 'center',
  },
  dayText: {
    fontSize: 12,
    color: '#757575',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
  },
  selectedDayText: {
    color: '#ffffff',
  },
  slotsContainer: {
    maxHeight: 250,
    marginBottom: 16,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slotButton: {
    width: '31%',
    marginBottom: 8,
  },
  slotButtonLabel: {
    fontSize: 12,
  },
  selectedSlotText: {
    marginBottom: 16,
    fontSize: 14,
    fontWeight: '500',
    color: '#1976d2',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modalActionButton: {
    marginLeft: 8,
  },
});

export default BookingModal;
