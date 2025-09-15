import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
     button: {
        marginTop:20,
        alignItems:'center'       ,
        width:'100%',
        justifyContent:'center',
        paddingVertical:12,
        paddingHorizontal:32,
        borderRadius:10,
        elevation:3,
        backgroundColor:'black',
        borderColor: '#E5BF3C',
        borderWidth: 1,
    },
    textInputContainer: {
     
        backgroundColor: '#111',
        width: '100%',
        borderColor: '#E5BF3C',
        borderWidth: 1,
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        borderRadius: 10,
    }, 
    text: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        lineHeight: 21,  
        letterSpacing: 0.25,
        color: '#E58F3C',        
    },
})