import { useState } from "react";
import { View, Text, Button, TextInput,StyleSheet } from "react-native";
import { runApplication } from "react-native/types_generated/Libraries/ReactNative/AppRegistryImpl";

export default function Gemini() {
 const [prompt, setPrompt] = useState();
 const [resposta, setResposta] = useState();

 const enviarPrompt = async () => {
    const apiKey = 'AIzaSyBCR12BwLIU_VpP7ufStQQRX0WbuPrLoVA';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const resposta = await fetch(url, {
        method: 'POST',

        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
    "contents": [
      {
        "parts": [
          {
            "text": prompt
          }
        ]
      }
    ]
  })
    })
        const extraido = await resposta.json();
        const text = extraido.candidates[0].content.parts[0].text;
        setResposta(text)
    }
    return(
        <View>
            <Text>Gemini</Text>
            <TextInput placeholder="Prompt ao Gemini" value={prompt} onChangeText={setPrompt}></TextInput>
            <Button onPress={enviarPrompt} title="Enviar" color='#555'></Button>

            <Text >{resposta}</Text>

        </View>
    )

}