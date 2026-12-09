import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

export default function HapticsScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>‹ Kembali</Text>
      </Pressable>

      <Text style={styles.title}>Haptic Feedback</Text>
      <Text style={styles.description}>
        Coba berbagai jenis getaran pada perangkatmu.
      </Text>

      <Text style={styles.sectionTitle}>Impact Feedback</Text>

      <Pressable
        style={styles.button}
        onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
      >
        <Text style={styles.buttonText}>Light Impact</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
      >
        <Text style={styles.buttonText}>Medium Impact</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy)}
      >
        <Text style={styles.buttonText}>Heavy Impact</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Notification Feedback</Text>

      <Pressable
        style={[styles.button, styles.success]}
        onPress={() =>
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
        }
      >
        <Text style={styles.buttonText}>Success</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.warning]}
        onPress={() =>
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)
        }
      >
        <Text style={styles.buttonText}>Warning</Text>
      </Pressable>

      <Pressable
        style={[styles.button, styles.error]}
        onPress={() =>
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
        }
      >
        <Text style={styles.buttonText}>Error</Text>
      </Pressable>

      <Text style={styles.sectionTitle}>Selection Feedback</Text>

      <Pressable style={styles.button} onPress={() => Haptics.selectionAsync()}>
        <Text style={styles.buttonText}>Selection</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#F8FAFC",
  },
  back: {
    color: "#2563EB",
    fontSize: 16,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E293B",
    marginTop: 18,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  success: {
    backgroundColor: "#16A34A",
  },
  warning: {
    backgroundColor: "#D97706",
  },
  error: {
    backgroundColor: "#DC2626",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});
