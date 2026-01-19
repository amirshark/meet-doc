export type Doctor = {
  id?: string | number;
  name: string;
  timezone?: string;
  day_of_week?: string;
  available_at?: string;
  available_until?: string;
};

export type DayStatus = {
  isFullyBooked: boolean;
  displayStart?: string;
  displayEnd?: string;
};

export type GroupedDoctor = {
  id: string;
  name: string;
  timezone?: string;
  timezoneOffset?: string;
  days: string[];
  availability: Doctor[];
  dayStatus: Record<string, DayStatus>;
  bookedSlotLabels: string[];
};

export type Booking = {
  id: string;
  doctorId?: string | number;
  doctorName: string;
  timezone?: string;
  timezoneOffset?: string;
  slotLabel: string;
};
