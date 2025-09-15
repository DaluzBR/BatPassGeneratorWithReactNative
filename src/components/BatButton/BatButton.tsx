import React, { useState } from "react";
import { Pressable, Text, ToastAndroid, View } from "react-native";
import { styles } from './BatButtonStyles'
import { BatTextInput } from "../BatTextInput/BatTextInput";
import generetePass from "../../services/passwordService";
import Clipboard from '@react-native-clipboard/clipboard';

export function BatButton() {
    const [pass, setPass] = useState('')

    function handleGenerateButton() {
        let generateToken = generetePass()
        setPass(generateToken)
    }

    return (
        <>
         <View style={styles.textInputContainer}> <BatTextInput pass={pass} /> </View>
            

            <Pressable
                style={styles.button}
                onPress={handleGenerateButton}
            >
                <Text style={styles.text}>GENERATE</Text>
            </Pressable>

            <Pressable
                style={styles.button}
                onPress={() => { 
                    Clipboard.setString(pass);
                    ToastAndroid.show('Copied successfully!', ToastAndroid.SHORT) 
                }}
            >
                <Text style={styles.text}>COPY</Text>
            </Pressable>

        </>

    )
}

