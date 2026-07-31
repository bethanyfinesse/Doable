import { Text, StyleSheet } from "react-native";
import { colors, fonts, spacing } from "@/theme/tokens";

interface WordmarkProps {
  color?: string;
}

export function Wordmark({ color = colors.ink }: WordmarkProps) {
  return (
    <Text
      style={[styles.wordmark, { color }]}
      accessible
      accessibilityRole="image"
    >
      DOABLE
    </Text>
  );
}

const styles = StyleSheet.create({
  wordmark: {
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: 2,
    textTransform: "uppercase",
    fontFamily: fonts.display,
  },
});
