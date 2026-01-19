import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {groupDoctors} from '../utils/doctorLogic';
import {Booking, Doctor, GroupedDoctor} from '../types';

export * from '../types';
export {groupDoctors, computeDoctorAvailability} from '../utils/doctorLogic';

type DoctorStore = {
  doctors: Doctor[];
  groupedDoctors: GroupedDoctor[];
  bookings: Booking[];
  setDoctors: (doctors: Doctor[]) => void;
  setBookings: (bookings: Booking[]) => void;
  cancelBooking: (bookingId: string) => void;
};

export const useDoctorStore = create<DoctorStore>()(
  persist(
    (set) => ({
      doctors: [],
      groupedDoctors: [],
      bookings: [],
      setDoctors: doctors =>
        set(state => ({
          doctors,
          groupedDoctors: groupDoctors(doctors, state.bookings),
        })),
      setBookings: bookings =>
        set(state => ({
          bookings,
          groupedDoctors: groupDoctors(state.doctors, bookings),
        })),
      cancelBooking: bookingId =>
        set(state => {
          const updatedBookings = state.bookings.filter(b => b.id !== bookingId);
          return {
            bookings: updatedBookings,
            groupedDoctors: groupDoctors(state.doctors, updatedBookings),
          };
        }),
    }),
    {
      name: 'doctor-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({bookings: state.bookings}),
      onRehydrateStorage: () => state => {
        if (state) {
          state.setDoctors(state.doctors);
        }
      },
    },
  ),
);
