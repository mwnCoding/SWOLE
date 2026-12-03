import { Screen } from "@/components/UI/Screen";
import { Text } from "react-native";
import { DayPreview } from "@/components/DayPreview"
import { useLocalSearchParams } from "expo-router";
import { plan } from "@/data/data";

export default function Day() {
    const { dayId } = useLocalSearchParams<{ dayId: string }>();
    const day = plan.days.find( day => day.id === dayId);

    if(!day) {
        return <Screen><Text>Day not found</Text></Screen>
    } else {
        return(
            <Screen>
                <DayPreview day={day}></DayPreview>
            </Screen>
        );
    }

}