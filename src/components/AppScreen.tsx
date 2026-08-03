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
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing } from "@/theme/tokens";

interface AppScreenProps {
  children: ReactNode;
  footer?: ReactNode;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  backgroundColor?: string;
  keyboardAvoiding?: boolean;
  footerFlush?: boolean;
  bottomSafeAreaColor?: string;
}

export function AppScreen({
  children,
  footer,
  scroll = true,
  contentStyle,
  backgroundColor = colors.canvas,
  keyboardAvoiding = false,
  footerFlush = false,
  bottomSafeAreaColor,
}: AppScreenProps) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const horizontalPadding = width < 360 ? spacing.md : 20;
  const content = (
    <View style={[styles.body, { paddingHorizontal: horizontalPadding }, contentStyle]}>{children}</View>
  );

  const main = scroll ? (
    <ScrollView
      style={styles.scroll}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"}
      contentInsetAdjustmentBehavior="never"
      nestedScrollEnabled
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.body, styles.scrollBody, { paddingHorizontal: horizontalPadding }, contentStyle]}
    >
      {children}
    </ScrollView>
  ) : (
    content
  );

  const screen = (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={["top", "left", "right"]}>
      <View style={[styles.shell, { backgroundColor }]}>{main}</View>
      {footer ? (
        <View
          style={[
            styles.footer,
            footerFlush && styles.footerFlush,
            {
              backgroundColor: footerFlush ? colors.white : backgroundColor,
              paddingHorizontal: footerFlush ? 0 : horizontalPadding,
              paddingBottom: insets.bottom,
            },
          ]}
        >
          {footer}
        </View>
      ) : (
        <View style={{ height: insets.bottom, backgroundColor: bottomSafeAreaColor ?? backgroundColor }} />
      )}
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
    backgroundColor: colors.canvas,
  },
  shell: {
    flex: 1,
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
  },
  scroll: {
    flex: 1,
  },
  body: {
    flexGrow: 1,
    width: "100%",
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
    gap: 20,
  },
  scrollBody: {
    minHeight: "100%",
  },
  footer: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    backgroundColor: colors.canvas,
    paddingTop: spacing.xs,
  },
  footerFlush: {
    paddingTop: 0,
  },
});
