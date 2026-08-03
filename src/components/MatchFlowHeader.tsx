import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { ScreenHeader } from "@/components/ScreenHeader";
import { spacing } from "@/theme/tokens";

interface MatchFlowHeaderProps {
  step: number;
  onBack?: () => void;
}

export function MatchFlowHeader({ step, onBack }: MatchFlowHeaderProps) {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <ScreenHeader onBack={onBack} rightLabel="Close" onRightPress={() => router.replace("/home" as never)} />
      <OnboardingProgress step={step} total={4} label="Find a match" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
});
