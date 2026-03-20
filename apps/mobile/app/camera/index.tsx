import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function CameraScreen() {
  const router = useRouter();

  // TODO: Implement camera capture using expo-camera
  // 1. Request camera permissions
  // 2. Show camera preview
  // 3. Capture photo on tap
  // 4. Send to /api/nutrition/analyze
  // 5. Display results and let user confirm/edit

  return (
    <View style={styles.container}>
      <View style={styles.cameraPlaceholder}>
        <Text style={styles.placeholderIcon}>📸</Text>
        <Text style={styles.placeholderText}>Camera preview will appear here</Text>
        <Text style={styles.placeholderSubtext}>Point at your meal and tap to analyze</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.captureButton}>
          <View style={styles.captureInner} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
        <Text style={styles.cancelText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  cameraPlaceholder: {
    flex: 1, alignItems: "center", justifyContent: "center",
    backgroundColor: "#1f2937",
  },
  placeholderIcon: { fontSize: 64, marginBottom: 16 },
  placeholderText: { fontSize: 18, color: "#9ca3af", fontWeight: "500" },
  placeholderSubtext: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  controls: { padding: 24, alignItems: "center", backgroundColor: "#000" },
  captureButton: {
    width: 72, height: 72, borderRadius: 36, borderWidth: 4, borderColor: "#fff",
    alignItems: "center", justifyContent: "center",
  },
  captureInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#fff" },
  cancelButton: { padding: 16, alignItems: "center" },
  cancelText: { color: "#ef4444", fontSize: 16 },
});
