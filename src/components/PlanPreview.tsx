import type { ReactNode } from 'react';
import { Day, Plan } from '@/types/types';
import { plan } from '@/data/data';
import { Card } from 'expo-router/build/react-navigation/stack/views/Stack/Card.js';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/theme';
import { PreviewItem } from './PreviewItem';
import { router } from 'expo-router';

export function PlanPreview({ plan }: { plan: Plan }) {
    return (
        <View style={[styles.card]}>
            <View style={[styles.cardHeader]}>
                <Text style={[styles.planName]}>{plan.name}</Text>
                <Text style={[styles.lastTrained]}>Last trained: {new Date(plan.dateModified).toLocaleDateString()}</Text>
            </View>
            {plan.days.map(day => <PreviewItem plannedDay={day} onPress={openDay} key={day.id}></PreviewItem>)}
        </View>
    )
}

function openDay(day: Day) {
    console.log("Preview Item pressed");
    router.push( { pathname: "/day/[id]", params: { id: day.id } });
}

const styles = StyleSheet.create({
    cardHeader: {
        borderBottomWidth: 5,
        borderBottomColor: "black",
        borderStyle: "solid",
        marginBottom: 15,
        width: "100%",
        paddingVertical: 10,
        paddingHorizontal: 10
    },
    card: {
        flexDirection: "column",
        borderRadius: "3%",
        backgroundColor: colors.cardBackground,
        boxShadow: "0 2px 5px black",
        width: "90%",
        height: "90%",
        maxHeight: 700,
        maxWidth: 800,
        margin: 5,
        alignItems: "center"
    },
    planName: {
        textAlign: "center",
        fontWeight: "bold",
        fontSize: 30
    },
    lastTrained: {
        textAlign: "center",
        fontStyle: "italic",
        fontSize: 20
    }
})