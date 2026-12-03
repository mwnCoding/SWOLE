import { Day } from "@/types/types";
import { Pressable, StyleSheet, Text, View } from "react-native";

export function PlanPreviewItem({ plannedDay, onPress }: { plannedDay: Day, onPress?: (day: Day) => void }) {
    return (
        <Pressable
            style={[styles.container]}
            onPress={() => onPress?.(plannedDay)}>  
            <Text style={[styles.planName]}>{plannedDay.name}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        borderWidth: 2,
        borderColor: "black",
        borderStyle: "solid",
        flexDirection: "row",
        width: "100%",
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 5,
        gap: 10
    },
    planName: {
        fontWeight: "bold",
        fontSize: 15,
    }
});