import { useState } from "react";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { border, colors, control, fonts, interaction, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface FormFieldProps extends TextInputProps {
  label: string;
  icon?: IconName;
  helper?: string;
}

export function FormField({ label, icon, helper, style, onFocus, onBlur, editable = true, ...props }: FormFieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.wrapper, !editable && styles.disabled]}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputShell, focused && styles.inputShellFocused]}>
        {icon ? <Icon name={icon} size={19} strokeWidth={2} /> : null}
        <TextInput
          placeholderTextColor={colors.gray}
          editable={editable}
          onFocus={(event) => { setFocused(true); onFocus?.(event); }}
          onBlur={(event) => { setFocused(false); onBlur?.(event); }}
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
    minHeight: control.buttonHeight,
    backgroundColor: colors.white,
    borderWidth: border.default,
    borderColor: colors.grayLight,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  inputShellFocused: {
    borderColor: colors.belleDeep,
    borderWidth: border.selected,
  },
  input: {
    fontFamily: fonts.body,
    flex: 1,
    minHeight: control.buttonHeight - 2,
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
  disabled: {
    opacity: interaction.disabledOpacity,
  },
});
