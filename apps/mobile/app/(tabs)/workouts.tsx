import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function WorkoutsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>+ Log Workout</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>AI Recommendations</Text>
        <Text style={styles.placeholder}>
          Based on your recovery and training history, the AI will suggest optimal workouts.
        </Text>
        <TouchableOpacity
          style={styles.assistantButton}
          onPress={() => router.push("/assistant")}
        >
          <Text style={styles.assistantButtonText}>Ask AI Assistant</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Workouts</Text>
        <Text style={styles.placeholder}>Connect Hevy to sync your workout history.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827", padding: 16 },
  button: {
    backgroundColor: "#059669", borderRadius: 12, padding: 14, alignItems: "center", marginBottom: 16,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  section: {
    backgroundColor: "#1f2937", borderRadius: 12, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: "#374151",
  },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#fff", marginBottom: 8 },
  placeholder: { fontSize: 14, color: "#6b7280" },
  assistantButton: {
    backgroundColor: "#1f2937", borderWidth: 1, borderColor: "#059669",
    borderRadius: 8, padding: 10, alignItems: "center", marginTop: 12,
  },
  assistantButtonText: { color: "#34d399", fontSize: 14, fontWeight: "500" },
});
