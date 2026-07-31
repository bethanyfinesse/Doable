import { View, StyleSheet } from "react-native";
import { colors, radius } from "@/theme/tokens";

interface MascotProps {
  pose:
    | "dooey-wave"
    | "dooey-flag"
    | "belle-sign"
    | "together-flag"
    | "together-wave";
  size?: number;
}

export function Mascot({ pose, size = 120 }: MascotProps) {
  const background = pose.startsWith("dooey") ? colors.dooey : colors.belle;
  return (
    <View
      style={[
        styles.mascot,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: background,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  mascot: {
    borderWidth: 3,
    borderColor: colors.ink,
  },
});
