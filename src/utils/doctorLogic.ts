import {format} from 'date-fns';
import {formatInTimeZone} from 'date-fns-tz';
import {
  buildTimeSlots,
  formatTimeTo12Hour,
  getDaySlot,
  getNextDateForDay,
} from '../components/shared/Helper';
import {Booking, DayStatus, Doctor, GroupedDoctor} from '../types';

/**
 * Formats a timezone string into a simplified UTC offset format (e.g., "UTC+10", "UTC-5").
 *
 * @param value - The timezone string (e.g., "Australia/Sydney").
 * @returns The formatted offset string (e.g., "UTC+10") or the original value if formatting fails.
 */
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
    // Remove :00 if present (e.g., +10:00 -> +10)
    const simplified = offset.endsWith(':00') ? offset.slice(0, -3) : offset;

    return `UTC${simplified}`;
  } catch (e) {
    return value;
  }
}

/**
 * Groups a flat list of doctor availability entries by doctor name.
 * It also computes the availability status for each day based on existing bookings.
 *
 * @param doctors - The flat list of doctor availability records from the API.
 * @param bookings - The list of current bookings.
 * @returns An array of grouped doctor objects with computed availability status.
 */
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

  // First pass: Aggregate availability by doctor name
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

    // Update timezone if missing in existing record
    if (item.timezone && !existing.timezone) {
      existing.timezone = item.timezone;
      existing.timezoneOffset = formatTimezoneOffset(item.timezone);
    }

    // Add day and availability record
    if (item.day_of_week) {
      existing.days.add(item.day_of_week);
      existing.availability.push(item);
    }
  });

  // Second pass: Convert map to array and compute availability status
  return Array.from(map.values()).map(entry => ({
    id: entry.name, // Using name as ID for simplicity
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

/**
 * Computes the availability status (fully booked, start/end times) for each day for a specific doctor.
 *
 * @param entry - The doctor's grouped availability data.
 * @param bookedSlotLabels - A Set of slot labels that are already booked for this doctor.
 * @returns A record mapping day names to their availability status.
 */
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
    // Find the start and end time for this specific day
    const slotWindow = getDaySlot(day, entry.availability || []);

    if (!slotWindow || !slotWindow.start || !slotWindow.end) {
      return;
    }

    // Generate all possible time slots for the day
    const slots = buildTimeSlots(slotWindow.start, slotWindow.end);
    const dateForDay = getNextDateForDay(day);
    const dateLabel = dateForDay ? format(dateForDay, 'dd/MM') : undefined;

    if (slots.length === 0) {
      return;
    }

    // Filter out slots that are already booked
    const unbookedSlots = slots.filter(slot => {
      const baseLabel = `${formatTimeTo12Hour(slot.start)} - ${formatTimeTo12Hour(slot.end)}`;
      // Construct the label to match against bookedSlotLabels (e.g. "19/01 09:00 AM - 09:30 AM")
      const labelText = dateLabel ? `${dateLabel} ${baseLabel}` : baseLabel;
      return !bookedSlotLabels.has(labelText);
    });

    if (unbookedSlots.length === 0) {
      result[day] = { isFullyBooked: true };
    } else {
      result[day] = {
        isFullyBooked: false,
        // The first available slot's start time
        displayStart: unbookedSlots[0].start,
        // The last available slot's end time
        displayEnd: unbookedSlots[unbookedSlots.length - 1].end,
      };
    }
  });

  return result;
}
