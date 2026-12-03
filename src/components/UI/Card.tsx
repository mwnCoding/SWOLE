import { colors } from "@/constants/theme";
import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

export function Card({children, heading, subHeading} : {children: ReactNode, heading: string, subHeading?: string}) {
    return (
        <View style={[styles.card]}>
            <View style={[styles.cardHeader]}>
                <Text style={[styles.heading]}>{heading}</Text>
                {subHeading ? <Text style={[styles.subHeading]}>{subHeading}</Text> : null}
            </View>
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
    },
    heading: {
        textAlign: "center",
        fontWeight: "bold",
        fontSize: 30
    },
    subHeading: {
        textAlign: "center",
        fontStyle: "italic",
        fontSize: 20
    }
})