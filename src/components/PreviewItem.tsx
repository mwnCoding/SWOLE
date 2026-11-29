import { Day, PlannedExercise } from "@/types/types";
import { StyleSheet, Text, View } from "react-native";

export function PreviewItem({ plannedDay }: { plannedDay: Day }) {
    return (
        <View style={[styles.container]}>
            <Text style={[styles.planName]}>{plannedDay.name}</Text>
            {/* <Text styl={[]}>Last trained: </Text> */}
        </View>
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