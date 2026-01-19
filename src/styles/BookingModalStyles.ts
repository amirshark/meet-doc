import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  modalContainer: {
    margin: 16,
    padding: 16,
    borderRadius: 8,
    backgroundColor: '#ffffff',
    maxHeight: '80%',
  },
  sectionTitle: {
    marginBottom: 16,
    fontWeight: 'bold',
    fontSize: 18,
  },
  daysContainer: {
    marginBottom: 16,
  },
  daysScrollContent: {
    paddingRight: 16,
    paddingBottom: 8,
  },
  dayCard: {
    marginRight: 8,
    width: 60,
    backgroundColor: '#f5f5f5',
    elevation: 0,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  selectedDayCard: {
    backgroundColor: '#1976d2',
    borderColor: '#1976d2',
  },
  dayCardContent: {
    paddingHorizontal: 4,
    paddingVertical: 8,
    alignItems: 'center',
  },
  dayText: {
    fontSize: 12,
    color: '#757575',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
  },
  selectedDayText: {
    color: '#ffffff',
  },
  slotsContainer: {
    maxHeight: 250,
    marginBottom: 16,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slotButton: {
    width: '31%',
    marginBottom: 8,
  },
  slotButtonLabel: {
    fontSize: 12,
  },
  selectedSlotText: {
    marginBottom: 16,
    fontSize: 14,
    fontWeight: '500',
    color: '#1976d2',
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  modalActionButton: {
    marginLeft: 8,
  },
});

export default styles;
