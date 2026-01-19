import {
  parseTimeToMinutes,
  buildTimeSlots,
  getDaySlot,
  formatTimeTo12Hour,
  getNextDateForDay,
} from '../components/shared/Helper';

describe('Helper Functions', () => {
  describe('parseTimeToMinutes', () => {
    it('should parse HH:mm format correctly', () => {
      expect(parseTimeToMinutes('09:00')).toBe(540);
      expect(parseTimeToMinutes('14:30')).toBe(870);
    });

    it('should parse HH:mm AM/PM format correctly', () => {
      expect(parseTimeToMinutes('09:00 AM')).toBe(540);
      expect(parseTimeToMinutes('1:00 PM')).toBe(780);
      expect(parseTimeToMinutes('12:00 AM')).toBe(0);
      expect(parseTimeToMinutes('12:00 PM')).toBe(720);
    });

    it('should return null for invalid inputs', () => {
      expect(parseTimeToMinutes(undefined)).toBeNull();
      expect(parseTimeToMinutes('')).toBeNull();
      expect(parseTimeToMinutes('invalid')).toBeNull();
      expect(parseTimeToMinutes('25:00')).toBe(1500);
    });
  });

  describe('formatTimeTo12Hour', () => {
    it('should format 24h string to 12h format', () => {
      expect(formatTimeTo12Hour('09:00')).toBe('9:00AM');
      expect(formatTimeTo12Hour('14:30')).toBe('2:30PM');
      expect(formatTimeTo12Hour('00:00')).toBe('12:00AM');
      expect(formatTimeTo12Hour('12:00')).toBe('12:00PM');
    });

    it('should handle invalid inputs gracefully', () => {
      expect(formatTimeTo12Hour('invalid')).toBe('invalid');
    });
  });

  describe('buildTimeSlots', () => {
    it('should generate 30-min slots correctly', () => {
      const slots = buildTimeSlots('09:00', '10:30');
      expect(slots).toHaveLength(3);
      expect(slots[0]).toEqual({start: '09:00', end: '09:30'});
      expect(slots[1]).toEqual({start: '09:30', end: '10:00'});
      expect(slots[2]).toEqual({start: '10:00', end: '10:30'});
    });

    it('should return empty array if end <= start', () => {
      expect(buildTimeSlots('10:00', '09:00')).toEqual([]);
      expect(buildTimeSlots('10:00', '10:00')).toEqual([]);
    });

    it('should return empty array for invalid times', () => {
      expect(buildTimeSlots('invalid', '10:00')).toEqual([]);
    });
  });

  describe('getDaySlot', () => {
    const availability = [
      {day_of_week: 'Monday', available_at: '09:00', available_until: '17:00'},
      {day_of_week: 'Wednesday', available_at: '10:00', available_until: '14:00'},
    ];

    it('should find slot for existing day (case insensitive)', () => {
      const slot = getDaySlot('monday', availability);
      expect(slot).toEqual({start: '09:00', end: '17:00'});
    });

    it('should return null for non-existing day', () => {
      expect(getDaySlot('Tuesday', availability)).toBeNull();
    });

    it('should handle whitespace in day name', () => {
      const slot = getDaySlot('  Wednesday  ', availability);
      expect(slot).toEqual({start: '10:00', end: '14:00'});
    });
  });

  describe('getNextDateForDay', () => {
    it('should return a Date object for valid day', () => {
      const date = getNextDateForDay('Monday');
      expect(date).toBeInstanceOf(Date);
    });

    it('should return null for invalid day', () => {
      expect(getNextDateForDay('Funday')).toBeNull();
    });
  });
});

