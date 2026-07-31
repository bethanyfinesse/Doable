import { View, Text, StyleSheet } from "react-native";
import { AppScreen } from "@/components/AppScreen";
import { BottomNav } from "@/components/BottomNav";
import { StatCard } from "@/components/StatCard";
import { useAppContext } from "@/context/AppContext";
import { colors, spacing } from "@/theme/tokens";

export default function ProfileScreen() {
  const { name, hours, tasks, skills, causes, activeCrew } = useAppContext();

  return (
    <AppScreen footer={<BottomNav />}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>{name || "Volunteer"}</Text>
      <View style={styles.statsRow}>
        <StatCard label="Hours" value={`${hours}`} />
        <StatCard label="Tasks" value={`${tasks}`} />
      </View>
      <View>
        <Text style={styles.section}>Skills</Text>
        <Text style={styles.detail}>
          {skills.length ? skills.join(", ") : "No skills selected"}
        </Text>
      </View>
      <View>
        <Text style={styles.section}>Causes</Text>
        <Text style={styles.detail}>
          {causes.length ? causes.join(", ") : "No causes selected"}
        </Text>
      </View>
      <View>
        <Text style={styles.section}>Crew</Text>
        <Text style={styles.detail}>
          {activeCrew ? activeCrew.name : "Not in a crew yet"}
        </Text>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.ink,
  },
  subtitle: {
    color: colors.gray,
    marginBottom: spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  section: {
    color: colors.ink,
    fontWeight: "800",
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  detail: {
    color: colors.ink,
  },
});
