import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Mascot } from "@/components/Mascot";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";

export default function SettingsScreen() {
  const router = useRouter();
  const { resetDemo, activeCrew, skills, causes } = useAppContext();
  const [calendarConnected, setCalendarConnected] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <AppScreen contentStyle={styles.screen}>
      <ScreenHeader />
      <View style={styles.hero}>
        <View style={styles.heroCopy}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Update your preferences, availability, and account.</Text>
        </View>
        <Mascot pose="belle-wave" size={88} />
      </View>

      <View style={styles.group}>
        <Text style={styles.groupTitle}>Your matching preferences</Text>
        <SettingRow icon="✦" label="Skills" value={skills.length ? `${skills.length} selected` : "Add skills"} onPress={() => router.push({ pathname: "/onboarding/skills" } as any)} />
        <SettingRow icon="♥" label="Causes" value={causes.length ? `${causes.length} selected` : "Add causes"} onPress={() => router.push({ pathname: "/onboarding/causes" } as any)} />
        <SettingRow icon="●●" label="Crew memberships" value={activeCrew?.name ?? "No active crew"} onPress={() => router.push({ pathname: activeCrew ? "/home" : "/onboarding/create-crew" } as any)} />
      </View>

      <View style={styles.group}>
        <Text style={styles.groupTitle}>Planning</Text>
        <SettingToggle icon="▦" label="Calendar connection" value={calendarConnected} onValueChange={setCalendarConnected} />
        <SettingRow icon="◷" label="Availability" value="Weekdays after 5" onPress={() => router.push({ pathname: "/onboarding/calendar" } as any)} />
        <SettingToggle icon="♢" label="Notifications" value={notifications} onValueChange={setNotifications} />
      </View>

      <View style={styles.group}>
        <Text style={styles.groupTitle}>Account</Text>
        <SettingRow icon="○" label="Account settings" value="Name, email, privacy" onPress={() => {}} />
        <Pressable
          onPress={() => {
            resetDemo();
            router.replace({ pathname: "/" } as any);
          }}
          style={({ pressed }) => [styles.resetRow, pressed && styles.pressed]}
        >
          <View style={[styles.iconBubble, styles.resetIconBubble]}><Text style={styles.resetIcon}>↺</Text></View>
          <Text style={styles.resetText}>Reset demo</Text>
        </Pressable>
      </View>
    </AppScreen>
  );
}

function SettingRow({ icon, label, value, onPress }: { icon: string; label: string; value: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.iconBubble}><Text style={styles.icon}>{icon}</Text></View>
      <View style={styles.rowCopy}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value} numberOfLines={1}>{value}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

function SettingToggle({ icon, label, value, onValueChange }: { icon: string; label: string; value: boolean; onValueChange: (value: boolean) => void }) {
  return (
    <View style={styles.row}>
      <View style={styles.iconBubble}><Text style={styles.icon}>{icon}</Text></View>
      <Text style={[styles.label, styles.toggleLabel]}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.grayLight, true: colors.grow }}
        thumbColor={value ? colors.deep : colors.white}
        ios_backgroundColor={colors.grayLight}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  hero: { minHeight: 112, flexDirection: "row", alignItems: "flex-end" },
  heroCopy: { flex: 1, gap: spacing.xs },
  title: { ...typography.title },
  subtitle: { ...typography.body, fontSize: 13, lineHeight: 18 },
  group: { backgroundColor: colors.white, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.grayLight, overflow: "hidden" },
  groupTitle: { color: colors.gray, fontSize: 10, fontWeight: "900", textTransform: "uppercase", letterSpacing: 0.7, paddingHorizontal: spacing.md, paddingTop: spacing.md, paddingBottom: spacing.xs },
  row: { minHeight: 66, paddingHorizontal: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.sm, borderTopWidth: 1, borderTopColor: colors.pale },
  pressed: { opacity: 0.65 },
  iconBubble: { width: 38, height: 38, borderRadius: radius.sm, backgroundColor: colors.lavenderSoft, alignItems: "center", justifyContent: "center" },
  icon: { color: colors.belleDeep, fontSize: 16, fontWeight: "900" },
  rowCopy: { flex: 1 },
  label: { color: colors.ink, fontSize: 13, fontWeight: "900" },
  value: { color: colors.gray, fontSize: 10, fontWeight: "600", marginTop: 2 },
  chevron: { color: colors.ink, fontSize: 24, lineHeight: 25, fontWeight: "900" },
  toggleLabel: { flex: 1 },
  resetRow: { minHeight: 66, paddingHorizontal: spacing.md, flexDirection: "row", alignItems: "center", gap: spacing.sm, borderTopWidth: 1, borderTopColor: colors.pale },
  resetIconBubble: { backgroundColor: colors.blush },
  resetIcon: { color: colors.red, fontSize: 17, fontWeight: "900" },
  resetText: { color: colors.red, fontSize: 13, fontWeight: "900" },
});
