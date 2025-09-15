import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
    appContainer: {
        flex: 1,
        backgroundColor: '#222',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoContainer: {
        backgroundColor: '#444',
        marginTop: 20,
        borderColor: '#E5BF3C',
        borderWidth: 1,
        width: '90%',
        borderRadius: 10,
    },   
    buttonContainer: {
        marginTop: 20,
        width: '90%',   
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',

    },
});

export default styles