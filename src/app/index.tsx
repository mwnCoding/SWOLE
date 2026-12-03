import { Screen } from '@/components/UI/Screen';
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

