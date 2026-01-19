import {addDays} from 'date-fns';

export type TimeSlot = {
  start: string;
  end: string;
};

export function getDaySlot(
  day: string,
  availability: {
    day_of_week?: string;
    available_at?: string;
    available_until?: string;
  }[],
): {start?: string; end?: string} | null {
  const match = availability.find(item => {
    if (!item.day_of_week) {
      return false;
    }

    return item.day_of_week.trim().toLowerCase() === day.trim().toLowerCase();
  });

  if (!match) {
    return null;
  }

  return {
    start: match.available_at?.trim(),
    end: match.available_until?.trim(),
  };
}

export function getNextDateForDay(day: string): Date | null {
  const normalized = day.trim().toLowerCase();

  let targetIndex: number | null = null;

  switch (normalized) {
    case 'sunday':
      targetIndex = 0;
      break;
    case 'monday':
      targetIndex = 1;
      break;
    case 'tuesday':
      targetIndex = 2;
      break;
    case 'wednesday':
      targetIndex = 3;
      break;
    case 'thursday':
      targetIndex = 4;
      break;
    case 'friday':
      targetIndex = 5;
      break;
    case 'saturday':
      targetIndex = 6;
      break;
    default:
      targetIndex = null;
  }

  if (targetIndex === null) {
    return null;
  }

  const today = new Date();
  const todayIndex = today.getDay();

  let diff = targetIndex - todayIndex;

  if (diff < 0) {
    diff += 7;
  }

  return addDays(today, diff);
}

export function parseTimeToMinutes(value?: string): number | null {
  if (!value) {
    return null;
  }
  const trimmed = value.trim().toUpperCase();

  const match = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);

  if (!match) {
    return null;
  }

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3];

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return null;
  }

  if (meridiem === 'AM') {
    if (hours === 12) {
      hours = 0;
    }
  } else if (meridiem === 'PM') {
    if (hours < 12) {
      hours += 12;
    }
  }

  return hours * 60 + minutes;
}

export function formatMinutesToTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60)
    .toString()
    .padStart(2, '0');
  const minutes = (totalMinutes % 60).toString().padStart(2, '0');

  return `${hours}:${minutes}`;
}

export function formatTimeTo12Hour(value: string): string {
  const trimmed = value.trim();
  const parts = trimmed.split(':');

  if (parts.length < 2) {
    return value;
  }

  let hours = Number(parts[0]);
  const minutes = Number(parts[1]);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return value;
  }

  const meridiem = hours >= 12 ? 'PM' : 'AM';

  if (hours === 0) {
    hours = 12;
  } else if (hours > 12) {
    hours -= 12;
  }

  const displayMinutes = minutes.toString().padStart(2, '0');

  return `${hours}:${displayMinutes}${meridiem}`;
}

export function buildTimeSlots(start?: string, end?: string): TimeSlot[] {
  const startMinutes = parseTimeToMinutes(start);
  const endMinutes = parseTimeToMinutes(end);

  if (
    startMinutes === null ||
    endMinutes === null ||
    endMinutes <= startMinutes
  ) {
    return [];
  }

  const slots: TimeSlot[] = [];

  for (let current = startMinutes; current + 30 <= endMinutes; current += 30) {
    const slotStart = formatMinutesToTime(current);
    const slotEnd = formatMinutesToTime(current + 30);

    slots.push({start: slotStart, end: slotEnd});
  }

  return slots;
}

export function getDayInitial(day?: string): string {
  if (!day) {
    return '';
  }

  const normalized = day.trim().toLowerCase();

  switch (normalized) {
    case 'monday':
      return 'Mon';
    case 'tuesday':
      return 'Tue';
    case 'wednesday':
      return 'Wed';
    case 'thursday':
      return 'Thu';
    case 'friday':
      return 'Fri';
    case 'saturday':
      return 'Sat';
    case 'sunday':
      return 'Sun';
    default:
      return day.slice(0, 3).toUpperCase();
  }
}
