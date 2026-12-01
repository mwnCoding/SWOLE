import { Day } from "@/types/types";
import { Text, View } from "react-native";

export function DayPreview( {day }: { day: Day }) {
    return (
        <View>
            <Text>{day.name}</Text>
        </View>
    )
}