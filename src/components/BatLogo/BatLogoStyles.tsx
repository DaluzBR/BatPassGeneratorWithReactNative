import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    title: {
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 30,
        color: '#E5BF3C',
        textShadowColor: 'red',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 5,
    },
    image: {
        resizeMode: 'contain',
        alignItems: 'center',
        justifyContent: 'center',
        height: 180,
        width: 360,
    },
})