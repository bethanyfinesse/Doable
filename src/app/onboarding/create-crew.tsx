import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { FormField } from "@/components/FormField";
import { Mascot } from "@/components/Mascot";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { SectionTitle } from "@/components/SectionTitle";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing } from "@/theme/tokens";

export default function CreateCrewScreen() {
  const router = useRouter();
  const { createCrew } = useAppContext();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const continueToCalendar = () => {
    if (!name.trim()) {
      setMessage("Give your crew a name first.");
      return;
    }
    createCrew(name.trim());
    router.push({ pathname: "/onboarding/calendar" } as any);
  };

  return (
    <AppScreen keyboardAvoiding contentStyle={styles.screen}>
      <ScreenHeader />
      <OnboardingProgress step={4} total={8} label="Build your crew" />
      <View style={styles.hero}>
        <View style={styles.copy}><SectionTitle title="Start your crew" subtitle="Name it now. Invite people whenever you’re ready." /></View>
        <Mascot pose="together-flag" size={102} />
      </View>
      <View style={styles.card}>
        <FormField label="Crew name" icon="group" value={name} onChangeText={setName} placeholder="The Good Neighbors" />
        <View style={styles.invitePreview}>
          <View style={styles.avatarStack}>
            {[colors.dooey, colors.belle, colors.deep, colors.sun].map((color, index) => (
              <View key={color} style={[styles.avatar, { backgroundColor: color, marginLeft: index === 0 ? 0 : -9 }]} />
            ))}
          </View>
          <View style={styles.previewCopy}>
            <Text style={styles.previewTitle}>Invite your people</Text>
            <Text style={styles.previewBody}>Contacts and share links stay optional.</Text>
          </View>
        </View>
        <OutlineButton icon="contacts" onPress={() => setMessage("Contacts ready to invite.")}>Invite from contacts</OutlineButton>
        <OutlineButton icon="share" onPress={() => setMessage("Invite link copied.")}>Share invite link</OutlineButton>
        {message ? <Text style={styles.message}>{message}</Text> : null}
      </View>
      <PrimaryButton onPress={continueToCalendar}>Create crew</PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: { gap: spacing.lg },
  hero: { minHeight: 130, flexDirection: "row", alignItems: "flex-end" },
  copy: { flex: 1 },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.grayLight,
    padding: spacing.lg,
    gap: spacing.md,
  },
  invitePreview: {
    backgroundColor: colors.lavenderSoft,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },
  avatarStack: { flexDirection: "row", paddingLeft: 8 },
  avatar: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: colors.white },
  previewCopy: { flex: 1 },
  previewTitle: { color: colors.ink, fontWeight: "900", fontSize: 14 },
  previewBody: { color: colors.inkSoft, fontWeight: "600", fontSize: 11, marginTop: 2 },
  message: { color: colors.deep, fontWeight: "800", fontSize: 12, textAlign: "center" },
});
