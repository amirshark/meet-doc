import React from 'react';
import {View, FlatList} from 'react-native';
import {
  ActivityIndicator,
  Appbar,
  Badge,
  Card,
  Text,
  useTheme,
} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';

import {useDoctors} from '../hooks/useDoctors';
import {useDoctorStore, type GroupedDoctor} from '../store/useDoctorStore';
import styles from '../styles/DoctorListStyles';
import type {RootStackParamList} from '../components/navigations/RootNavigator';
import {getDayInitial} from '../components/shared/Helper';

const DAYS: string[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

type DoctorListNavigationProp = NativeStackNavigationProp<RootStackParamList>;

function DoctorList(): React.JSX.Element {
  const theme = useTheme();
  const navigation = useNavigation<DoctorListNavigationProp>();

  const {isLoading, error} = useDoctors();
  const doctors: GroupedDoctor[] = useDoctorStore(
    state => state.groupedDoctors,
  );

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Book Your Docs" />
      </Appbar.Header>

      {isLoading && (
        <View style={styles.centerContent}>
          <ActivityIndicator animating color={theme.colors.primary} />
        </View>
      )}

      {error && !isLoading && (
        <View style={styles.centerContent}>
          <Text>Failed to load doctors.</Text>
        </View>
      )}

      {!isLoading && !error && (
        <FlatList
          data={doctors}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          numColumns={2}
          columnWrapperStyle={styles.row}
          renderItem={({item}) => (
            <Card
              style={styles.card}
              onPress={() => navigation.navigate('DoctorDetails', {doctor: item})}>
              <Card.Content>
                <Text style={styles.nameText}>{item.name}</Text>
                {item.timezone ? (
                  <Text style={styles.timezoneText}>{item.timezone}</Text>
                ) : null}
                {item.timezoneOffset ? (
                  <Text style={styles.offsetText}>{item.timezoneOffset}</Text>
                ) : null}
                <View style={styles.badgeRow}>
                  {DAYS.map(day => {
                    const initial = getDayInitial(day);
                    const hasWindow = item.days.includes(day);
                    const dayStatus = item.dayStatus[day];
                    const isFullyBooked = dayStatus?.isFullyBooked;
                    const available = hasWindow && !isFullyBooked;

                    if (!initial) {
                      return null;
                    }

                    return (
                      <Badge
                        key={day}
                        style={[
                          styles.badge,
                          available
                            ? styles.badgeAvailable
                            : styles.badgeUnavailable,
                        ]}>
                        {initial}
                      </Badge>
                    );
                  })}
                </View>
              </Card.Content>
            </Card>
          )}
        />
      )}
    </View>
  );
}

export default DoctorList;
