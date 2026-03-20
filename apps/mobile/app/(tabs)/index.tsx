import { View, Text, ScrollView, StyleSheet } from "react-native";

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.greeting}>Good morning</Text>
      <Text style={styles.subtitle}>Here&apos;s your fitness overview</Text>

      <View style={styles.cardRow}>
        <StatCard label="Readiness" value="--" source="Oura" />
        <StatCard label="Sleep" value="--" source="Oura" />
      </View>
      <View style={styles.cardRow}>
        <StatCard label="Calories" value="--" source="Camera" />
        <StatCard label="Steps" value="--" source="Health" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today&apos;s Plan</Text>
        <Text style={styles.placeholder}>Connect integrations to see AI recommendations</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recovery Status</Text>
        <Text style={styles.placeholder}>Connect Oura Ring for recovery insights</Text>
      </View>
    </ScrollView>
  );
}

function StatCard({ label, value, source }: { label: string; value: string; source: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardLabel}>{label}</Text>
      <Text style={styles.cardValue}>{value}</Text>
      <Text style={styles.cardSource}>{source}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827", padding: 16 },
  greeting: { fontSize: 28, fontWeight: "bold", color: "#fff", marginTop: 8 },
  subtitle: { fontSize: 16, color: "#9ca3af", marginBottom: 20 },
  cardRow: { flexDirection: "row", gap: 12, marginBottom: 12 },
  card: {
    flex: 1, backgroundColor: "#1f2937", borderRadius: 12, padding: 16,
    borderWidth: 1, borderColor: "#374151",
  },
  cardLabel: { fontSize: 13, color: "#9ca3af" },
  cardValue: { fontSize: 28, fontWeight: "bold", color: "#fff", marginTop: 4 },
  cardSource: { fontSize: 11, color: "#6b7280", marginTop: 4 },
  section: {
    backgroundColor: "#1f2937", borderRadius: 12, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: "#374151",
  },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#fff", marginBottom: 8 },
  placeholder: { fontSize: 14, color: "#6b7280" },
});
