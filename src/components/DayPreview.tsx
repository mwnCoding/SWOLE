import { Day } from "@/types/types";
import { Text, View } from "react-native";
import { Card } from "./UI/Card";

export function DayPreview( {day }: { day: Day }) {
    return (
        <Card heading={day.name} subHeading={"Last trained: " + new Date(day.dateLastTrained).toLocaleDateString()}>
            <></>
        </Card>
    )
}