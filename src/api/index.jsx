import AsyncStorage from '@react-native-async-storage/async-storage';

export const BOOKINGS_KEY = '@meetdoc/bookings';

async function getBookingsFromStorage() {
  const existing = await AsyncStorage.getItem(BOOKINGS_KEY);

  if (!existing) {
    return [];
  }

  try {
    const parsed = JSON.parse(existing);

    if (Array.isArray(parsed)) {
      return parsed;
    }

    return [];
  } catch (e) {
    return [];
  }
}

export async function getBookings() {
  return getBookingsFromStorage();
}

export async function bookSlot(booking) {
  const bookings = await getBookingsFromStorage();

  const alreadyExists = bookings.some(
    item =>
      item &&
      item.doctorId === booking.doctorId &&
      item.slotLabel === booking.slotLabel,
  );

  if (!alreadyExists) {
    const updated = [...bookings, booking];

    await AsyncStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));

    return updated;
  }

  return bookings;
}

export default class API {
  constructor() {
    this.baseURL =
      'https://raw.githubusercontent.com/suyogshiftcare/jsontest/main/available.json';

    this.url = this.baseURL;
  }
}
