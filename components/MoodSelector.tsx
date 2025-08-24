import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const moods = ['😊', '😐', '😢', '😠', '😴'];

export default function MoodSelector({ selected, onSelect }) {
  return (
    <View style={styles.row}>
      {moods.map((mood) => (
        <TouchableOpacity key={mood} onPress={() => onSelect(mood)}>
          <Text style={[styles.mood, selected === mood && styles.selected]}>{mood}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', marginVertical: 10 },
  mood: { fontSize: 30, marginHorizontal: 8 },
  selected: { borderBottomWidth: 2 },
});
