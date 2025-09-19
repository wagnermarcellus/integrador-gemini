// import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import Cadastro from './componentes/Cadastro'
import Gemini from './componentes/Gemini'
import Login from './componentes/Login';  
export default function App() {
  return (
    <View style={styles.container}>
    
      <Gemini></Gemini>
      {/* <Login></Login> */}
      {/* <Cadastro></Cadastro> */}

      {/* <StatusBar style="auto" /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
