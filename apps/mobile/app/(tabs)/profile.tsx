import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>?</Text>
        </View>
        <Text style={styles.name}>Set Up Profile</Text>
      </View>

      <Text style={styles.sectionLabel}>Integrations</Text>
      <IntegrationRow name="Oura Ring" status="Not Connected" />
      <IntegrationRow name="Apple Health" status="Not Connected" />
      <IntegrationRow name="Hevy" status="Not Connected" />
      <IntegrationRow name="Calendar" status="Not Connected" />

      <Text style={styles.sectionLabel}>AI Provider</Text>
      <IntegrationRow name="Claude (Anthropic)" status="Default" />
      <IntegrationRow name="GPT (OpenAI)" status="Available" />
      <IntegrationRow name="Open Source (Llama)" status="Available" />

      <Text style={styles.sectionLabel}>Preferences</Text>
      <IntegrationRow name="Fitness Goal" status="Not Set" />
      <IntegrationRow name="Calorie Target" status="2,200 kcal" />
      <IntegrationRow name="Protein Target" status="180g" />
    </ScrollView>
  );
}

function IntegrationRow({ name, status }: { name: string; status: string }) {
  return (
    <TouchableOpacity style={styles.row}>
      <Text style={styles.rowName}>{name}</Text>
      <Text style={styles.rowStatus}>{status}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827", padding: 16 },
  header: { alignItems: "center", marginBottom: 24, marginTop: 8 },
  avatar: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: "#1f2937",
    alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#374151",
  },
  avatarText: { fontSize: 32, color: "#6b7280" },
  name: { fontSize: 20, fontWeight: "600", color: "#fff", marginTop: 12 },
  sectionLabel: { fontSize: 13, color: "#6b7280", textTransform: "uppercase", marginTop: 16, marginBottom: 8 },
  row: {
    backgroundColor: "#1f2937", borderRadius: 10, padding: 14, marginBottom: 6,
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    borderWidth: 1, borderColor: "#374151",
  },
  rowName: { fontSize: 15, color: "#fff" },
  rowStatus: { fontSize: 13, color: "#9ca3af" },
});
