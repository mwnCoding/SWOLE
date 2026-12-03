import { Day } from "@/types/types";
import { Card } from "./UI/Card";
import { DayPreviewItem } from "./DayPreviewItem";

export function DayPreview( {day }: { day: Day }) {
    return (
        <Card heading={day.name} subHeading={"Last trained: " + new Date(day.dateLastTrained).toLocaleDateString()}>
            {day.plannedExercises.map(plannedExercise => <DayPreviewItem key={plannedExercise.id} plannedExercise={plannedExercise}></DayPreviewItem>)}
        </Card>
    )
}