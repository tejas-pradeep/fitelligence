import { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView,
  Platform, StyleSheet,
} from "react-native";

type Message = { role: "user" | "assistant"; content: string };

export default function AssistantScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setInput("");

    // TODO: Call API with conversation + user fitness context
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "AI assistant coming soon. Connect your integrations for personalized advice." },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={90}
    >
      <ScrollView style={styles.messages} contentContainerStyle={{ paddingBottom: 16 }}>
        {messages.length === 0 && (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>How can I help with your fitness?</Text>
            {["What should I train today?", "How was my sleep?", "Suggest a high-protein meal"].map((q) => (
              <TouchableOpacity key={q} style={styles.suggestion} onPress={() => setInput(q)}>
                <Text style={styles.suggestionText}>{q}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        {messages.map((msg, i) => (
          <View key={i} style={[styles.bubble, msg.role === "user" ? styles.userBubble : styles.assistantBubble]}>
            <Text style={styles.bubbleText}>{msg.content}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Ask about your fitness..."
          placeholderTextColor="#6b7280"
          style={styles.input}
          onSubmitEditing={handleSend}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827" },
  messages: { flex: 1, padding: 16 },
  empty: { alignItems: "center", marginTop: 60 },
  emptyText: { fontSize: 18, color: "#6b7280", marginBottom: 16 },
  suggestion: {
    backgroundColor: "#1f2937", borderWidth: 1, borderColor: "#374151",
    borderRadius: 10, paddingHorizontal: 16, paddingVertical: 10, marginBottom: 8,
  },
  suggestionText: { color: "#d1d5db", fontSize: 14 },
  bubble: { maxWidth: "80%", padding: 12, borderRadius: 14, marginBottom: 8 },
  userBubble: { backgroundColor: "#059669", alignSelf: "flex-end" },
  assistantBubble: { backgroundColor: "#1f2937", borderWidth: 1, borderColor: "#374151", alignSelf: "flex-start" },
  bubbleText: { color: "#fff", fontSize: 15 },
  inputRow: {
    flexDirection: "row", padding: 12, borderTopWidth: 1, borderTopColor: "#374151",
    backgroundColor: "#111827",
  },
  input: {
    flex: 1, backgroundColor: "#1f2937", borderWidth: 1, borderColor: "#374151",
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, color: "#fff", fontSize: 15,
  },
  sendButton: {
    backgroundColor: "#059669", borderRadius: 10, paddingHorizontal: 18,
    marginLeft: 8, justifyContent: "center",
  },
  sendText: { color: "#fff", fontWeight: "600" },
});
