import AsyncStorage, { useAsyncStorage } from "@react-native-async-storage/async-storage";
import { isValidElement, useState } from "react";
import { View, Text, Button, TextInput,StyleSheet } from "react-native";

export default function Login(){
const [nomeUsuario, setNomeUsuario] = useState();
const [senha, setSenha] = useState();

const entar= async() => {
    const data = await AsyncStorage.getItem('usuarios');
    const listaUsuarios = data ? JSON.parse(data) : [];
    let isValid= false;
    for (const index in listaUsuarios){
        if(listaUsuarios[index].nomeUsuario === nomeUsuario && listaUsuarios[index].senha === senha
        ) {
            isValid= true;
            break;
        }
    };

    if (isValid){
        alert(nomeUsuario + ' Pode entrar')
    }
    else{
        alert(nomeUsuario + ' Não pode entrar')
    }

    
}
        return (

            <View>
                <Text>Login</Text>
                <TextInput placeholder="Nome de Usuário" value={nomeUsuario} onChangeText={setNomeUsuario}>
                </TextInput>

                <TextInput placeholder="Digite sua senha" value={senha} onChangeText={setSenha} secureTextEntry={true}>
                </TextInput>

                <Button title="Entrar" color='blue' onPress={entar}></Button>

            </View>
        )
            
        

}