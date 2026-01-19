import {StyleSheet} from 'react-native';

const DoctorListStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: 8,
    paddingTop: 16,
  },
  card: {
    flex: 1,
    margin: 8,
  },
  nameText: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  timezoneText: {
    marginTop: 2,
    fontSize: 12,
  },
  offsetText: {
    fontSize: 12,
  },
  row: {
    justifyContent: 'space-between',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  badge: {
    marginRight: 8,
    marginBottom: 4,
    paddingHorizontal: 7,
  },
  badgeAvailable: {
    backgroundColor: 'green',
  },
  badgeUnavailable: {
    backgroundColor: '#e0e0e0',
  },
});

export default DoctorListStyles;
