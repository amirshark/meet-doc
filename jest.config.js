module.exports = {
  preset: 'react-native',
  transformIgnorePatterns: [
    'node_modules/(?!(jest-?)|@react-native|@react-navigation|react-native-vector-icons|react-native-paper|react-native-safe-area-context|react-native-screens|@react-native-async-storage)',
  ],
};
