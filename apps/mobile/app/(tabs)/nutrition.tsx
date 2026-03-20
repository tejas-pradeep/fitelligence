import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function NutritionScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.snapButton}
        onPress={() => router.push("/camera")}
      >
        <Text style={styles.snapIcon}>📸</Text>
        <Text style={styles.snapText}>Snap a Meal</Text>
      </TouchableOpacity>

      <View style={styles.macroRow}>
        <MacroCard label="Calories" current={0} target={2200} unit="kcal" />
        <MacroCard label="Protein" current={0} target={180} unit="g" />
        <MacroCard label="Carbs" current={0} target={250} unit="g" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today&apos;s Meals</Text>
        <Text style={styles.placeholder}>
          Use the camera to snap your meals for automatic calorie and macro tracking.
        </Text>
      </View>
    </ScrollView>
  );
}

function MacroCard({ label, current, target, unit }: {
  label: string; current: number; target: number; unit: string;
}) {
  return (
    <View style={styles.macroCard}>
      <Text style={styles.macroLabel}>{label}</Text>
      <Text style={styles.macroValue}>{current}</Text>
      <Text style={styles.macroTarget}>/ {target} {unit}</Text>
      <View style={styles.progressBg}>
        <View style={[styles.progressFill, { width: `${Math.min((current / target) * 100, 100)}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827", padding: 16 },
  snapButton: {
    backgroundColor: "#059669", borderRadius: 12, padding: 20,
    alignItems: "center", marginBottom: 16, flexDirection: "row", justifyContent: "center", gap: 8,
  },
  snapIcon: { fontSize: 24 },
  snapText: { color: "#fff", fontSize: 18, fontWeight: "600" },
  macroRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  macroCard: {
    flex: 1, backgroundColor: "#1f2937", borderRadius: 12, padding: 12,
    borderWidth: 1, borderColor: "#374151",
  },
  macroLabel: { fontSize: 12, color: "#9ca3af" },
  macroValue: { fontSize: 22, fontWeight: "bold", color: "#fff", marginTop: 2 },
  macroTarget: { fontSize: 11, color: "#6b7280" },
  progressBg: { height: 4, backgroundColor: "#374151", borderRadius: 2, marginTop: 8, overflow: "hidden" },
  progressFill: { height: "100%", backgroundColor: "#34d399", borderRadius: 2 },
  section: {
    backgroundColor: "#1f2937", borderRadius: 12, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: "#374151",
  },
  sectionTitle: { fontSize: 18, fontWeight: "600", color: "#fff", marginBottom: 8 },
  placeholder: { fontSize: 14, color: "#6b7280" },
});
