import { colors } from "@/constants/theme";
import { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

export function Card({children} : {children: ReactNode}) {
    return (
        <View style={[styles.card]}>
            {children}
        </View>
    )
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
    }
})