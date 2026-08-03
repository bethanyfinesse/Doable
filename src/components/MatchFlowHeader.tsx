import { useRouter } from "expo-router";
import { OnboardingProgress } from "@/components/OnboardingProgress";
import { ScreenHeader } from "@/components/ScreenHeader";

interface MatchFlowHeaderProps {
  step: number;
  onBack?: () => void;
}

export function MatchFlowHeader({ step, onBack }: MatchFlowHeaderProps) {
  const router = useRouter();
  return (
    <>
      <ScreenHeader onBack={onBack} rightLabel="Close" onRightPress={() => router.replace("/home" as never)} />
      <OnboardingProgress step={step} total={4} label="Find a match" />
    </>
  );
}
