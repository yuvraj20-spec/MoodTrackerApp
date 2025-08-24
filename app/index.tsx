import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import { useMood } from '../context/MoodContext';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const { moodEntries } = useMood();
  const router = useRouter();
  const today = new Date().toISOString().split('T')[0];
  const todayMood = moodEntries.find(entry => entry.date === today);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mood Tracker</Text>
      {todayMood ? (
        <Text>Today's Mood: {todayMood.mood}</Text>
      ) : (
        <Button title="Log Today's Mood" onPress={() => router.push('/log-mood')} />
      )}
      <Button title="View History" onPress={() => router.push('/history')} />
      <Button title="View Stats" onPress={() => router.push('/stats')} />
      <Text style={styles.subheading}>Recent Moods:</Text>
      <FlatList
        data={moodEntries.slice(0, 5)}
        keyExtractor={(item) => item.date}
        renderItem={({ item }) => (
          <Text>{item.date}: {item.mood} - {item.note}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 24, fontWeight: 'bold' },
  subheading: { marginTop: 20, fontSize: 18 },
});
