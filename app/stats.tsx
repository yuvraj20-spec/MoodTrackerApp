import { View, Text, StyleSheet } from 'react-native';
import { useMood } from '../context/MoodContext';

export default function StatsScreen() {
  const { moodEntries } = useMood();
  const counts = moodEntries.reduce<Record<string, number>>((acc, item) => {
  acc[item.mood] = (acc[item.mood] || 0) + 1;
  return acc;
}, {});

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mood Stats</Text>
      {Object.entries(counts).map(([mood, count]) => (
        <Text key={mood}>{mood}: {count} times</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  heading: { fontSize: 22, marginBottom: 10 },
});
