import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>JaCris</Text>

      <Text style={styles.question}>
        What's on your mind?
      </Text>

      <View style={styles.post}>
        <Text style={styles.name}>👤 John Doe</Text>
        <Text style={styles.content}>
          Hello everyone! Welcome to JaCris.
        </Text>
        <Text style={styles.stats}>❤️ 25    💬 6</Text>
      </View>

      <View style={styles.post}>
        <Text style={styles.name}>👤 Jane Smith</Text>
        <Text style={styles.content}>
          Excited to join this amazing community!
        </Text>
        <Text style={styles.stats}>❤️ 42    💬 13</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f1a",
    padding: 20,
  },
  logo: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 50,
    marginBottom: 20,
  },
  question: {
    color: "#bbb",
    fontSize: 18,
    marginBottom: 20,
  },
  post: {
    backgroundColor: "#1d1d2e",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
  },
  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  content: {
    color: "#ddd",
    fontSize: 16,
    marginTop: 10,
    marginBottom: 10,
  },
  stats: {
    color: "#999",
    fontSize: 14,
  },
});