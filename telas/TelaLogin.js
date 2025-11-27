import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { AntDesign } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function TelaLogin() {
  const navigation = useNavigation();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = () => {
    setLoading(true);

    // Fake login delay
    setTimeout(() => {
      setLoading(false);
      navigation.navigate("HomeTabs"); // ir para o app
    }, 1500);
  };

  return (
    <LinearGradient
      colors={["#e0eaff", "#ffffff", "#f1e6ff"]}
      style={styles.container}
    >
      <View style={styles.card}>
        {/* Icone */}
        <View style={styles.iconBox}>
          <AntDesign name="heart" size={36} color="#fff" />
        </View>

        <Text style={styles.title}>Portal do Tutor</Text>
        <Text style={styles.subtitle}>Cuidando com amor e tecnologia</Text>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="seu@email.com"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#888"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <LinearGradient
              colors={["#2563eb", "#7c3aed"]}
              style={styles.buttonGradient}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Entrar</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>

          <Text style={styles.registerText}>
            Ainda não tem conta?{" "}
            <Text
              style={styles.registerLink}
              onPress={() => navigation.navigate("Cadastro")}
            >
              Cadastre-se aqui
            </Text>
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: "#fff",
    padding: 24,
    borderRadius: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },

  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: "#7c3aed",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1e40af",
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: 20,
  },

  form: {
    marginTop: 10,
  },

  label: {
    marginBottom: 4,
    color: "#333",
    fontSize: 14,
  },

  input: {
    height: 45,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },

  button: {
    marginTop: 5,
    borderRadius: 10,
    overflow: "hidden",
  },

  buttonGradient: {
    padding: 12,
    alignItems: "center",
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  registerText: {
    marginTop: 20,
    textAlign: "center",
    color: "#888",
  },

  registerLink: {
    color: "#2563eb",
    fontWeight: "bold",
  },
});
