import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>JaCris</Text>

      <Text style={styles.subtitle}>
        Connect • Share • Inspire
      </Text>

      <TouchableOpacity
  style={styles.button}
  onPress={() => router.push("/signup")}
>
  <Text style={styles.buttonText}>Sign Up</Text>
</TouchableOpacity>

      <TouchableOpacity
  style={[styles.button, styles.loginButton]}
  onPress={() => router.push("/login")}
>
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f0f1a",
    padding: 20,
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#bbbbbb",
    marginBottom: 40,
  },
  button: {
    backgroundColor: "#6c5ce7",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginTop: 10,
    width: "80%",
    alignItems: "center",
  },
  loginButton: {
    backgroundColor: "#00b894",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});