import {format} from 'date-fns';
import {formatInTimeZone} from 'date-fns-tz';
import {
  buildTimeSlots,
  formatTimeTo12Hour,
  getDaySlot,
  getNextDateForDay,
} from '../components/shared/Helper';
import {Booking, DayStatus, Doctor, GroupedDoctor} from '../types';

function formatTimezoneOffset(value?: string): string | undefined {
  if (!value) {
    return value;
  }

  const timezone = value.trim();

  if (!timezone) {
    return undefined;
  }
  try {
    const offset = formatInTimeZone(new Date(), timezone, 'XXX');
    const simplified = offset.endsWith(':00') ? offset.slice(0, -3) : offset;

    return `UTC${simplified}`;
  } catch (e) {
    return value;
  }
}

export function groupDoctors(doctors: Doctor[], bookings: Booking[]): GroupedDoctor[] {
  const map = new Map<
    string,
    {
      name: string;
      timezone?: string;
      timezoneOffset?: string;
      days: Set<string>;
      availability: Doctor[];
    }
  >();

  doctors.forEach(item => {
    if (!item || !item.name) {
      return;
    }

    const existing = map.get(item.name);

    if (!existing) {
      const days = new Set<string>();

      if (item.day_of_week) {
        days.add(item.day_of_week);
      }

      map.set(item.name, {
        name: item.name,
        timezone: item.timezone,
        timezoneOffset: formatTimezoneOffset(item.timezone),
        days,
        availability: item.day_of_week ? [item] : [],
      });

      return;
    }

    if (item.timezone && !existing.timezone) {
      existing.timezone = item.timezone;
      existing.timezoneOffset = formatTimezoneOffset(item.timezone);
    }

    if (item.day_of_week) {
      existing.days.add(item.day_of_week);
      existing.availability.push(item);
    }
  });

  return Array.from(map.values()).map(entry => ({
    id: entry.name,
    name: entry.name,
    timezone: entry.timezone,
    timezoneOffset: entry.timezoneOffset,
    days: Array.from(entry.days),
    availability: entry.availability,
    dayStatus: computeDoctorAvailability(
      entry,
      new Set(
        bookings
          .filter(
            b => b.doctorId !== undefined && String(b.doctorId) === entry.name,
          )
          .map(b => b.slotLabel),
      ),
    ),
    bookedSlotLabels: bookings
      .filter(
        b => b.doctorId !== undefined && String(b.doctorId) === entry.name,
      )
      .map(b => b.slotLabel),
  }));
}

export function computeDoctorAvailability(
  entry: {
    name: string;
    availability: Doctor[];
    days: Set<string>;
  },
  bookedSlotLabels: Set<string>,
): Record<string, DayStatus> {
  const result: Record<string, DayStatus> = {};

  entry.days.forEach(day => {
    const slotWindow = getDaySlot(day, entry.availability || []);

    if (!slotWindow || !slotWindow.start || !slotWindow.end) {
      return;
    }

    const slots = buildTimeSlots(slotWindow.start, slotWindow.end);
    const dateForDay = getNextDateForDay(day);
    const dateLabel = dateForDay ? format(dateForDay, 'dd/MM') : undefined;

    if (slots.length === 0) {
      return;
    }

    const unbookedSlots = slots.filter(slot => {
      const baseLabel = `${formatTimeTo12Hour(slot.start)} - ${formatTimeTo12Hour(slot.end)}`;
      const labelText = dateLabel ? `${dateLabel} ${baseLabel}` : baseLabel;
      return !bookedSlotLabels.has(labelText);
    });

    if (unbookedSlots.length === 0) {
      result[day] = { isFullyBooked: true };
    } else {
      result[day] = {
        isFullyBooked: false,
        displayStart: unbookedSlots[0].start,
        displayEnd: unbookedSlots[unbookedSlots.length - 1].end,
      };
    }
  });

  return result;
}
