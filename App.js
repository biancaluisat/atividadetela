import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons'


export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.iconBox}>
        <Ionicons name="school" size={64} color="#7C3AED"/>
      </View>

      <Text style={styles.estiloTexto}>Bem-vindo de volta</Text>
      <Text style={styles.estiloTexto2}>Acesse sua conta do SENAI</Text>

      <Text style={styles.emailTexto}>E-mail</Text>
      <StatusBar style="auto" />

      <Text style={styles.titulo}>E-mail</Text>
      <View style={styles.caixinha}>
        <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
        <TextInput
          placeholder="seu@email.com"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          keyboardType="email-address"
        />
      </View>

      <Text style={styles.titulo}>Senha</Text>
      <View style={styles.caixinha}>
        <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
        <TextInput
          placeholder="********"
          placeholderTextColor="#9CA3AF"
          secureTextEntry={true}
          style={styles.detalhe}
        />
      </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  iconBox: {
    width: 100,
    height: 100,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#7C3AED",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  estiloTexto: {
    flex: 1,
    color: 'black',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 38
  },
  estiloTexto2: {
    flex: 1,
    color: 'grey',
    fontSize: 20,
  },
  emailTexto: {
    flex: 1,
    fontWeight: 'bold',
    fontSize: 15
  },
 titulo: {
    fontSize: 14,
    color: "#111827",
    marginBottom: 6,
  },
  caixinha: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  detalhe: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#111827",
  },
});
