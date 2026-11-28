import { Link } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { colors, spacing } from '@/constants/theme';
import { PlanPreview } from '@/components/PlanPreview';
import { plan } from '@/data/data';

export default function Home() {
  return (
    <Screen>
      <PlanPreview plan={plan}>
      </PlanPreview>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 32, fontWeight: '700', color: colors.text },
  body: { marginTop: spacing.sm, color: colors.muted },
  link: { marginTop: spacing.md, color: colors.primary, fontSize: 16 },
});
