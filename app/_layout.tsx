import { Stack } from 'expo-router';
import { MoodProvider } from '../context/MoodContext';

export default function Layout() {
  return (
    <MoodProvider>
      <Stack />
    </MoodProvider>
  );
}
