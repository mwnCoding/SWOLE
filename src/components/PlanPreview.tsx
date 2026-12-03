import { Day, Plan } from '@/types/types';
import { StyleSheet } from 'react-native';
import { PlanPreviewItem } from './PlanPreviewItem';
import { router } from 'expo-router';
import { Card } from '@/components/UI/Card';

export function PlanPreview({ plan }: { plan: Plan }) {
    return (
        <Card heading={plan.name} subHeading={'Last trained: ' + new Date(plan.dateModified).toLocaleDateString()}>
            {plan.days.map(day => <PlanPreviewItem plannedDay={day} onPress={openDay} key={day.id}></PlanPreviewItem>)}
        </Card>
    )
}

function openDay(day: Day) {
    router.push( { pathname: "/day/[dayId]", params: { dayId: day.id } });
}

const styles = StyleSheet.create({

})