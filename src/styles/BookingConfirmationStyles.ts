import {StyleSheet} from 'react-native';

const BookingConfirmationStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  headingText: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 12,
  },
  doctorNameText: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  detailText: {
    fontSize: 14,
  },
  sectionSpacer: {
    height: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  slotText: {
    fontSize: 16,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
    paddingBottom: 25,
    borderTopWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#ffffff',
  },
  bottomButton: {
    flex: 1,
    marginHorizontal: 4,
  },
});

export default BookingConfirmationStyles;
