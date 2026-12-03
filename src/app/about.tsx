import { Text } from 'react-native';

import { Screen } from '@/components/UI/Screen';
import { colors } from '@/constants/theme';

export default function About() {
  return (
    <Screen>
      <Text style={{ color: colors.text }}>About this app.</Text>
    </Screen>
  );
}
