import { View, Text, Button, TextInput, StyleSheet } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useMood } from '../context/MoodContext';
import MoodSelector from '../components/MoodSelector';

export default function LogMoodScreen() {
  const [selectedMood, setSelectedMood] = useState('');
  const [note, setNote] = useState('');
  const router = useRouter();
  const { addMood } = useMood();

  const handleSave = () => {
    if (selectedMood) {
      addMood(selectedMood, note);
      router.replace('/');
    }
  };

  return (
    <View style={styles.container}>
      <Text>Select Your Mood</Text>
      <MoodSelector onSelect={setSelectedMood} selected={selectedMood} />
      <TextInput placeholder="Add a note..." value={note} onChangeText={setNote} style={styles.input} />
      <Button title="Save Mood" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, padding: 8, marginTop: 10 },
});
