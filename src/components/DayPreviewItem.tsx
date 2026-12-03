import { exercises } from "@/data/data";
import { PlannedExercise } from "@/types/types";
import { Pressable, StyleSheet, Text } from "react-native";

export function DayPreviewItem({ plannedExercise, onPress }: {plannedExercise: PlannedExercise, onPress?: (plannedExercise: PlannedExercise) => void}){
    const exercise = exercises.find(currentExercise => currentExercise.id === plannedExercise.exerciseId);

    return(
        <Pressable style={[styles.container]} onPress={() => onPress?.(plannedExercise)}>
            <Text>{exercise ? exercise.name : "Unknown exercise"} - ({plannedExercise.minReps} - {plannedExercise.maxReps}) x {plannedExercise.plannedSets}</Text>
        </Pressable>
    )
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
    }
});