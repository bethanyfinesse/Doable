import { useState } from "react";
import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { InlineAlert } from "@/components/InlineAlert";
import { Mascot } from "@/components/Mascot";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing, typography } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

export default function SettingsScreen() {
  const router = useRouter();
  const {
    resetDemo,
    activeCrew,
    skills,
    causes,
    calendarConnected,
    setCalendarConnected,
    notificationsEnabled,
    setNotificationsEnabled,
    locationPreference,
  } = useAppContext();
  const [expanded, setExpanded] = useState<"account" | "privacy" | "accessibility" | null>(null);
  const [confirming, setConfirming] = useState<"logout" | "delete" | "reset" | null>(null);

  const clearAccount = () => {
    resetDemo();
    setConfirming(null);
    router.replace({ pathname: "/" } as never);
  };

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
        <SettingRow icon="sparkle" label="Skills" value={skills.length ? `${skills.length} selected` : "Add skills"} onPress={() => router.push({ pathname: "/onboarding/skills" } as any)} />
        <SettingRow icon="heart" label="Causes" value={causes.length ? `${causes.length} selected` : "Add causes"} onPress={() => router.push({ pathname: "/onboarding/causes" } as any)} />
        <SettingRow icon="group" label="Crew memberships" value={activeCrew?.name ?? "No active crew"} onPress={() => router.push({ pathname: activeCrew ? "/home" : "/onboarding/create-crew" } as any)} />
      </View>

      <View style={styles.group}>
        <Text style={styles.groupTitle}>Planning</Text>
        <SettingToggle icon="calendar" label="Calendar connection" value={calendarConnected} onValueChange={setCalendarConnected} />
        <SettingRow icon="duration" label="Availability" value="Weekdays after 5" onPress={() => router.push({ pathname: "/onboarding/calendar" } as any)} />
        <SettingToggle icon="notification" label="Notifications" value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
        <SettingRow icon="location" label="Location preferences" value={locationPreference === "either" ? "Nearby and remote" : locationPreference === "nearby" ? "Nearby first" : "Remote first"} onPress={() => router.push({ pathname: "/onboarding/location" } as never)} />
      </View>

      <View style={styles.group}>
        <Text style={styles.groupTitle}>Experience</Text>
        <SettingRow icon="play" label="Replay app introduction" value="Welcome, matching, crews, and impact" onPress={() => router.push({ pathname: "/welcome", params: { replay: "1" } } as never)} />
        <SettingRow icon="accessibility" label="Accessibility" value="Uses text size and reduced-motion device settings" onPress={() => setExpanded(expanded === "accessibility" ? null : "accessibility")} />
        {expanded === "accessibility" ? <View style={styles.inlineInfo}><InlineAlert title="Accessibility follows your device">Doable respects system text scaling, screen readers, high-contrast labels, and reduced motion.</InlineAlert></View> : null}
      </View>

      <View style={styles.group}>
        <Text style={styles.groupTitle}>Privacy and account</Text>
        <SettingRow icon="profile" label="Account details" value="Name and contact information" onPress={() => setExpanded(expanded === "account" ? null : "account")} />
        {expanded === "account" ? <View style={styles.inlineInfo}><InlineAlert title="Your account stays private">Update your name and contact details by signing in again. Matching preferences are stored only on this device in the demo.</InlineAlert></View> : null}
        <SettingRow icon="lock" label="Privacy" value="How Doable uses your information" onPress={() => setExpanded(expanded === "privacy" ? null : "privacy")} />
        {expanded === "privacy" ? <View style={styles.inlineInfo}><InlineAlert title="Your choices power matching">Doable uses your selections to rank opportunities. Calendar and location preferences can be disconnected anytime.</InlineAlert></View> : null}
        <SettingRow icon="arrow-right" label="Log out" value="Return to the welcome screen" onPress={() => setConfirming("logout")} />
        <Pressable onPress={() => setConfirming("delete")} style={({ pressed }) => [styles.resetRow, pressed && styles.pressed]}>
          <View style={[styles.iconBubble, styles.resetIconBubble]}><Icon name="close" size={18} color={colors.red} /></View>
          <Text style={styles.resetText}>Delete account</Text>
        </Pressable>
        {__DEV__ ? (
          <Pressable onPress={() => setConfirming("reset")} style={({ pressed }) => [styles.resetRow, pressed && styles.pressed]}>
            <View style={[styles.iconBubble, styles.resetIconBubble]}><Icon name="reset" size={18} color={colors.red} /></View>
            <Text style={styles.resetText}>Reset demo</Text>
          </Pressable>
        ) : null}
      </View>

      <ConfirmDialog
        visible={confirming !== null}
        title={confirming === "delete" ? "Delete your account?" : confirming === "reset" ? "Reset the demo?" : "Log out?"}
        body={confirming === "delete" ? "This removes your profile, preferences, crew, bookings, and impact from this device." : confirming === "reset" ? "This clears all demo progress and shows the first-launch experience again." : "Your local demo data will be cleared and you’ll return to the welcome screen."}
        confirmLabel={confirming === "delete" ? "Delete account" : confirming === "reset" ? "Reset demo" : "Log out"}
        destructive
        onCancel={() => setConfirming(null)}
        onConfirm={clearAccount}
      />
    </AppScreen>
  );
}

function SettingRow({ icon, label, value, onPress }: { icon: IconName; label: string; value: string; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole="button" disabled={!onPress} onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.iconBubble}><Icon name={icon} size={19} color={colors.belleDeep} /></View>
      <View style={styles.rowCopy}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value} numberOfLines={1}>{value}</Text>
      </View>
      {onPress ? <Icon name="chevron-right" size={19} /> : null}
    </Pressable>
  );
}

function SettingToggle({ icon, label, value, onValueChange }: { icon: IconName; label: string; value: boolean; onValueChange: (value: boolean) => void }) {
  return (
    <View style={styles.row}>
      <View style={styles.iconBubble}><Icon name={icon} size={19} color={colors.belleDeep} /></View>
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
  inlineInfo: { padding: spacing.md, paddingTop: 0 },
});
