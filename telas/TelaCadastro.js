import { useEffect } from "react";
import { View, Text, Linking, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ExternalLink } from "lucide-react-native";

export default function TelaCadastroRedirect() {
  const navigation = useNavigation();

  const URL_DO_SITE = "http://10.0.8.62:3000/register"; // <-- coloque o link real

  // Redirecionamento automático após 3 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      Linking.openURL(URL_DO_SITE);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F5F5FF",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 26,
          fontWeight: "bold",
          textAlign: "center",
          color: "#4A4AE6",
          marginBottom: 15,
        }}
      >
        Que pena!
      </Text>

      <Text
        style={{
          fontSize: 18,
          textAlign: "center",
          color: "#444",
          marginBottom: 25,
        }}
      >
        Percebemos que você ainda não possui um cadastro.  
        O cadastro deve ser feito somente pelo responsável no site oficial.
      </Text>

      <Text style={{ fontSize: 16, color: "#666", marginBottom: 20 }}>
        Estamos te redirecionando...
      </Text>

      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#4A4AE6",
          paddingHorizontal: 20,
          paddingVertical: 14,
          borderRadius: 12,
        }}
        onPress={() => Linking.openURL(URL_DO_SITE)}
      >
        <ExternalLink color="#fff" size={20} />
        <Text style={{ color: "#fff", fontSize: 16, marginLeft: 8 }}>
          Abrir site de cadastro
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ marginTop: 20 }}
      >
        <Text style={{ color: "#4A4AE6", fontSize: 16 }}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}
