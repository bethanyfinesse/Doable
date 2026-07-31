import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

interface FormFieldProps extends TextInputProps {
  label: string;
  icon?: string;
  helper?: string;
}

export function FormField({ label, icon, helper, style, ...props }: FormFieldProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputShell}>
        {icon ? <Text style={styles.icon}>{icon}</Text> : null}
        <TextInput
          placeholderTextColor={colors.gray}
          {...props}
          style={[styles.input, style]}
        />
      </View>
      {helper ? <Text style={styles.helper}>{helper}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 7,
  },
  label: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900",
  },
  inputShell: {
    minHeight: 56,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.grayLight,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  icon: {
    color: colors.ink,
    fontSize: 17,
  },
  input: {
    fontFamily: fonts.body,
    flex: 1,
    minHeight: 54,
    color: colors.ink,
    fontSize: 16,
    fontWeight: "700",
  },
  helper: {
    fontFamily: fonts.bold,
    color: colors.gray,
    fontSize: 11,
    fontWeight: "600",
  },
});
