import {StyleSheet} from 'react-native';

const DoctorDetailsStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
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
    marginBottom: 16,
  },
  sectionTitle: {
    marginBottom: 8,
    fontWeight: 'bold',
  },
  availabilityContainer: {
    marginTop: 8,
  },
  availabilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  dayText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  timeText: {
    fontSize: 14,
  },
  timeAvailable: {
    color: 'green',
  },
  timeUnavailable: {
    color: '#9e9e9e',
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
  modalContainer: {
    margin: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    maxHeight: '80%',
  },
  modalDayRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  dayButton: {
    marginRight: 8,
    marginBottom: 8,
  },
  modalSlotsContainer: {
    marginTop: 4,
  },
  slotButton: {
    marginBottom: 8,
  },
  slotDropdownButton: {
    marginTop: 4,
  },
  slotDropdownWrapper: {
    width: '100%',
  },
  selectedSlotText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '500',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 16,
  },
  modalActionButton: {
    marginLeft: 8,
  },
});

export default DoctorDetailsStyles;

