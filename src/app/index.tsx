import { Link } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { colors, spacing } from '@/constants/theme';

export default function Home() {
  return (
    <Screen>
      <Text style={styles.title}>SWOLE</Text>
      <Text style={styles.body}>Edit src/app/index.tsx to get started.</Text>
      <Link href="/about" style={styles.link}>
        Go to About
      </Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 32, fontWeight: '700', color: colors.text },
  body: { marginTop: spacing.sm, color: colors.muted },
  link: { marginTop: spacing.md, color: colors.primary, fontSize: 16 },
});
