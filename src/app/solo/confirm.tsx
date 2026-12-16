import { View, Text, StyleSheet, Switch } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAppContext } from "@/context/AppContext";
import { colors, radius, spacing } from "@/theme/tokens";

export default function SoloConfirmScreen() {
  const router = useRouter();
  const { selectedOpportunity, confirmSoloBooking } = useAppContext();
  const [calendar, setCalendar] = useState(true);
  const [reminder, setReminder] = useState(true);

  if (!selectedOpportunity) {
    return (
      <AppScreen>
        <Text style={styles.title}>No opportunity selected</Text>
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <Text style={styles.title}>Review your booking</Text>
      <Text style={styles.subtitle}>{selectedOpportunity.title}</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Add to calendar</Text>
        <Switch value={calendar} onValueChange={setCalendar} />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Send me a reminder</Text>
        <Switch value={reminder} onValueChange={setReminder} />
      </View>
      <PrimaryButton
        onPress={() => {
          confirmSoloBooking();
          router.push({ pathname: "/solo/success" } as any);
        }}
      >
        Confirm booking
      </PrimaryButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: colors.ink,
  },
  subtitle: {
    color: colors.gray,
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderColor: colors.pale,
  },
  label: {
    fontWeight: "700",
    color: colors.ink,
  },
});
