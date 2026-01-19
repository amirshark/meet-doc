import AsyncStorage from '@react-native-async-storage/async-storage';
import {Booking} from '../types';

export const BASE_URL =
  'https://raw.githubusercontent.com/suyogshiftcare/jsontest/main/available.json';
export const BOOKINGS_KEY = '@meetdoc/bookings';

export async function fetcher<T>(
  url: string,
  body: Record<string, any> = {},
  headers: Record<string, string> = {},
): Promise<T> {
  const query = new URLSearchParams(body).toString();
  const fullUrl = query ? `${url}?${query}` : url;

  const respond = await fetch(fullUrl, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json;charset=UTF-8',
      Accept: 'application/json, text/plain, */*',
      'Cache-Control': 'no-cache',
      ...headers,
    },
  });
  const text = await respond.text();

  try {
    return JSON.parse(text) as T;
  } catch (e) {
    return text as unknown as T;
  }
}

export async function getBookingsFromStorage(): Promise<Booking[]> {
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

export async function getBookings(): Promise<Booking[]> {
  return getBookingsFromStorage();
}

export async function bookSlot(booking: Booking): Promise<Booking[]> {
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
