import { ReactNode } from "react";
import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import { colors, radius, spacing } from "@/theme/tokens";

interface AppScreenProps {
  children: ReactNode;
  footer?: ReactNode;
  scroll?: boolean;
}

export function AppScreen({ children, footer, scroll = true }: AppScreenProps) {
  const content = <View style={styles.body}>{children}</View>;
  return (
    <SafeAreaView style={styles.container}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.body}>{children}</ScrollView>
      ) : (
        content
      )}
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  body: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  footer: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.lavender,
    backgroundColor: colors.canvas,
  },
});
