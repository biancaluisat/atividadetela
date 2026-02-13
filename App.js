import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";

export default function App() {
  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.iconBox}>
        <Ionicons name="school" size={50} color="#7B2CBF" />
      </View>

      <Text style={styles.tituloPrincipal}>
        Bem-vindo de volta
        </Text>
      <Text style={styles.subtitulo}>
        Acesse sua conta do SENAI
        </Text>

      <Text style={styles.caixa}>E-mail</Text>
      <View style={styles.acessoContainer}>
        <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
        <TextInput
          placeholder="seu@email.com"
          placeholderTextColor="#9CA3AF"
          style={styles.acesso}
          keyboardType="email-address"
        />
      </View>

      <Text style={styles.caixa}>
        Senha
        </Text>
      <View style={styles.acessoContainer}>
        <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
        <TextInput
          placeholder="********"
          placeholderTextColor="#9CA3AF"
          secureTextEntry={!mostrarSenha}
          style={styles.acesso}
        />
        <Ionicons
          name={mostrarSenha ? "eye-outline" : "eye-off-outline"}
          size={20}
          color="#9CA3AF"
          onPress={() => setMostrarSenha(!mostrarSenha)}
        />
      </View>

      <TouchableOpacity>
        <Text style={styles.esqueciSenha}>
          Esqueci minha senha
          </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.botaoTexto}
        >Entrar →
        </Text>
      </TouchableOpacity>

      <View style={styles.divisorContainer}>
        <View style={styles.linha} />
        <Text style={styles.divisorTexto}>
          Ou entre com
          </Text>
        <View style={styles.linha} />
      </View>

      <View style={styles.socialContainer}>
        <View style={styles.botoesredes}>
          <Text>
            G
            </Text>
        </View>

        <View style={styles.botoesredes}>
          <Text>
            F
            </Text>
        </View>

        <View style={styles.botoesredes}>
          <Text>
            A
            </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerTexto}>
          Não tem uma conta?
          <Text style={styles.cadastro}>Cadastre-se</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 24,
    justifyContent: "center",
  },

  iconBox: {
    width: 100,
    height: 100,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#7B2CBF",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },

  tituloPrincipal: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111827",
  },

  subtitulo: {
    color: "#6B7280",
    marginBottom: 30,
  },

  caixa: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 6,
    color: "#111827",
  },

  acessoContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },

  acesso: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#111827",
  },

  esqueciSenha: {
    textAlign: "right",
    color: "#7B2CBF",
    marginBottom: 24,
    fontWeight: "500",
  },

  botao: {
    backgroundColor: "#7B2CBF",
    height: 55,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#7B2CBF",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
    marginBottom: 30,
  },

  botaoTexto: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  divisorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  linha: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },

  divisorTexto: {
    marginHorizontal: 10,
    color: "#6B7280",
    fontSize: 13,
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 30,
  },

  botoesredes: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  footer: {
    alignItems: "center",
  },

  footerTexto: {
    color: "#6B7280",
  },

  cadastro: {
    color: "#7B2CBF",
    fontWeight: "bold",
  },
});
