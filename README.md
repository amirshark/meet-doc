# MeetDoc

MeetDoc is a React Native mobile application designed to streamline doctor appointment bookings. It allows users to browse doctors, view their availability, and book appointments seamlessly.

## 🛠 Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) (v0.78.3)
- **Language**: TypeScript (Logic/Hooks), JavaScript (UI Components)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) (v5.0.0)
- **Navigation**: [React Navigation](https://reactnavigation.org/) (v7)
- **UI Components**: [React Native Paper](https://callstack.github.io/react-native-paper/) (v5.14.5)
- **Date Handling**: `date-fns` & `date-fns-tz`
- **Testing**: Jest

## 📂 Project Structure

```
src/
├── api/          # API integration layer (fetch wrappers, query clients)
├── components/   # Reusable UI components and navigators
├── data/         # Mock data sources (sample.json)
├── hooks/        # Custom React hooks (e.g., useDoctors)
├── pages/        # Application screens (DoctorList, BookingList, etc.)
├── store/        # Global state management (Zustand stores)
├── styles/       # Shared external stylesheets
└── tests/        # Unit and integration tests
```

## 🚀 Setup & Usage Instructions

### Prerequisites

- Node.js (>= 18)
- JDK 17
- Android Studio / Xcode

### Installation

1. **Clone the repository**:

    ```sh
    git clone <repository-url>
    cd MeetDoc
    ```

2. **Install dependencies**:

    ```sh
    npm install
    ```

3. **Install iOS pods** (Mac only):

    ```sh
    npx pod-install
    ```

### Running the App

1. **Start Metro Bundler**:

    ```sh
    npm start
    ```

2. **Run on Android**:

    ```sh
    npm run android
    ```

3. **Run on iOS**:

    ```sh
    npm run ios
    ```

### Running Tests

To run the automated test suite:

```sh
npm test
```

## 📐 Assumptions & Design Decisions

- **State Management**: Zustand was chosen for its simplicity and minimal boilerplate compared to Redux. It manages the global state for doctors and bookings, ensuring data consistency across screens.
- **Data Fetching Strategy**: **TanStack Query (React Query)** is used for handling server state. It provides out-of-the-box caching, background updates, and loading/error states, which significantly simplifies the data fetching logic compared to traditional `useEffect` + `useState`.
- **Data Source**: The app currently uses a static `sample.json` file to simulate API responses. This allows for rapid UI development without a live backend.
- **Booking Logic**:
  - Appointment slots are generated dynamically based on the doctor's available hours.
  - Slots are fixed at **30 minutes** duration.
  - Time conflict validation prevents overlapping bookings.
- **API Integration**: The app connects to the provided endpoint (`https://raw.githubusercontent.com/suyogshiftcare/jsontest/main/available.json`) to fetch live doctor availability data.
- **UI/UX**: The interface follows Material Design principles using React Native Paper to ensure a native look and feel on both platforms.

## ✨ Features

- **Browse Doctors**: View a list of available doctors with their working days.
- **View Availability**: See detailed weekly schedules with computed 30-minute slots.
- **Book Appointments**: Select a slot to book an appointment (with conflict checks).
- **My Bookings**: View a list of all booked appointments.
- **Cancel Bookings**: Ability to cancel an existing appointment.

## ⚠️ Known Limitations & Future Enhancements

### Limitations

- **Data Persistence**: Bookings are persisted locally using `AsyncStorage` and Zustand middleware, ensuring data remains available after app restarts.
- **Authentication**: No user login or profile management is currently implemented.
- **Notifications**: No reminders or push notifications for upcoming appointments.

### Considerations & Trade-offs

If more time were available, the following architectural improvements would be prioritized:

1. **Offline-First Architecture**: Implement a robust offline queue using TanStack Query's `persistQueryClient` to allow booking while offline and syncing when back online.
2. **Type Safety**: Enhance TypeScript coverage, particularly for the API response parsing and error handling boundaries.
3. **Testing Strategy**: Expand test coverage beyond unit tests to include:
    - **Integration Tests**: Testing the flow from `DoctorList` -> `BookingConfirmation`.
    - **E2E Tests**: Using Detox or Maestro to validate critical user journeys on real devices.

### Future Enhancements

- **Backend Integration**: Connect to a REST API for real-time data persistence.
- **User Authentication**: Implement secure login/signup flows.
- **Push Notifications**: Add local or remote notifications to remind users of their appointments.

### AI Enhancements

- **Readme Generation**: Use AI to generate a detailed `README.md` file based on the project structure, tech stack, and setup instructions.
- **Code organization**: Refactor code to follow best practices, such as separating concerns into different files and folders.
- **Code comments**: Add AI comments to explain complex logic or algorithms.
