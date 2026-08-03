import { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleProp,
  StyleSheet,
  useWindowDimensions,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, spacing } from "@/theme/tokens";

interface AppScreenProps {
  children: ReactNode;
  footer?: ReactNode;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  backgroundColor?: string;
  keyboardAvoiding?: boolean;
}

export function AppScreen({
  children,
  footer,
  scroll = true,
  contentStyle,
  backgroundColor = colors.canvas,
  keyboardAvoiding = false,
}: AppScreenProps) {
  const { width } = useWindowDimensions();
  const horizontalPadding = width < 360 ? spacing.sm : spacing.md;
  const content = (
    <View style={[styles.body, { paddingHorizontal: horizontalPadding }, contentStyle]}>{children}</View>
  );

  const main = scroll ? (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.body, styles.scrollBody, { paddingHorizontal: horizontalPadding }, contentStyle]}
    >
      {children}
    </ScrollView>
  ) : (
    content
  );

  const screen = (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <View style={[styles.shell, { backgroundColor }]}>{main}</View>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );

  if (!keyboardAvoiding) {
    return screen;
  }

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoiding}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {screen}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardAvoiding: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.canvasAlt,
  },
  shell: {
    flex: 1,
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    overflow: "hidden",
  },
  body: {
    flexGrow: 1,
    width: "100%",
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  scrollBody: {
    minHeight: "100%",
  },
  footer: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    backgroundColor: colors.canvas,
  },
});
