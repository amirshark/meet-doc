import {computeDoctorAvailability, Doctor} from '../store/useDoctorStore';
import {
  getNextDateForDay,
  formatTimeTo12Hour,
} from '../components/shared/Helper';
import {format} from 'date-fns';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

describe('useDoctorStore Logic', () => {
  describe('computeDoctorAvailability', () => {
    const doctorName = 'Dr. Shawn Mendes';
    const availability: Doctor[] = [
      {
        name: doctorName,
        day_of_week: 'Monday',
        available_at: '09:00',
        available_until: '10:00',
      },
      {
        name: doctorName,
        day_of_week: 'Tuesday',
        available_at: '09:00',
        available_until: '09:30',
      },
    ];

    const entry = {
      name: doctorName,
      availability,
      days: new Set(['Monday', 'Tuesday']),
    };

    const getLabel = (day: string, start: string, end: string) => {
      const date = getNextDateForDay(day);
      if (!date) {
        return '';
      }
      const dateStr = format(date, 'dd/MM');
      const timeStr = `${formatTimeTo12Hour(start)} - ${formatTimeTo12Hour(end)}`;
      return `${dateStr} ${timeStr}`;
    };

    it('should set day as available when no bookings exist', () => {
      const bookedSlotLabels = new Set<string>();
      const result = computeDoctorAvailability(entry, bookedSlotLabels);

      expect(result.Monday).toEqual({
        isFullyBooked: false,
        displayStart: '09:00',
        displayEnd: '10:00',
      });
      expect(result.Tuesday).toEqual({
        isFullyBooked: false,
        displayStart: '09:00',
        displayEnd: '09:30',
      });
    });

    it('should set day as fully booked when all slots are booked', () => {
      const bookedSlotLabels = new Set<string>();
      bookedSlotLabels.add(getLabel('Monday', '09:00', '09:30'));
      bookedSlotLabels.add(getLabel('Monday', '09:30', '10:00'));

      const result = computeDoctorAvailability(entry, bookedSlotLabels);

      expect(result.Monday).toEqual({isFullyBooked: true});
      expect(result.Tuesday).toEqual({
        isFullyBooked: false,
        displayStart: '09:00',
        displayEnd: '09:30',
      });
    });

    it('should update display start/end for if any of the start/end time slots are booked', () => {
      const bookedSlotLabels = new Set<string>();
      bookedSlotLabels.add(getLabel('Monday', '09:00', '09:30'));

      const result = computeDoctorAvailability(entry, bookedSlotLabels);

      expect(result.Monday).toEqual({
        isFullyBooked: false,
        displayStart: '09:30',
        displayEnd: '10:00',
      });
    });

    it('should handle edge case with invalid availability times', () => {
      const invalidEntry = {
        name: 'Dr. Invalid',
        availability: [
          {
            name: 'Dr. Invalid',
            day_of_week: 'Wednesday',
            available_at: 'invalid',
            available_until: 'invalid',
          },
        ],
        days: new Set(['Wednesday']),
      };
      const result = computeDoctorAvailability(invalidEntry, new Set());
      expect(result.Wednesday).toBeUndefined();
    });
  });
});
