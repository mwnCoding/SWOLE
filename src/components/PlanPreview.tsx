import type { ReactNode } from 'react';
import { Plan } from '@/types/types';
import { plan } from '@/data/data';
import { Card } from 'expo-router/build/react-navigation/stack/views/Stack/Card.js';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/theme';

export function PlanPreview({ plan }: { plan: Plan }) {
    return (
        <View style={[styles.card]}>
            <Text style={[styles.planName]}>{plan.name}</Text>
            <Text style={[styles.lastTrained]}>Last trained: {new Date(plan.dateModified).toLocaleDateString()}</Text>
            
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "column",
        flex: 1,
        borderRadius: "3%",
        backgroundColor: colors.cardBackground,
        boxShadow: "0 2px 5px black",
        maxWidth: "50em",
        maxHeight: "100em",
        margin: "1em"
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