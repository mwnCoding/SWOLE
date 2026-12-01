import { Day } from "@/types/types";
import { Text, View } from "react-native";
import { Card } from "./Card";

export function DayPreview( {day }: { day: Day }) {
    return (
        <Card>
            <Text>{day.name}</Text>
        </Card>
    )
}