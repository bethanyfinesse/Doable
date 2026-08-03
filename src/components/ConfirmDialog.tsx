import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { OutlineButton } from "@/components/OutlineButton";
import { PrimaryButton } from "@/components/PrimaryButton";
import { border, colors, radius, spacing, typography } from "@/theme/tokens";

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  body: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  destructive?: boolean;
}

export function ConfirmDialog({ visible, title, body, confirmLabel, onConfirm, onCancel, destructive = false }: ConfirmDialogProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <Pressable accessibilityLabel="Close confirmation" onPress={onCancel} style={StyleSheet.absoluteFill} />
        <View accessibilityViewIsModal style={styles.dialog}>
          <Text accessibilityRole="header" style={styles.title}>{title}</Text>
          <Text style={styles.body}>{body}</Text>
          <View style={styles.actions}>
            <OutlineButton onPress={onCancel}>Cancel</OutlineButton>
            <View style={destructive ? styles.destructive : undefined}>
              <PrimaryButton onPress={onConfirm}>{confirmLabel}</PrimaryButton>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "rgba(16,23,19,0.45)", alignItems: "center", justifyContent: "center", padding: spacing.lg },
  dialog: { width: "100%", maxWidth: 420, backgroundColor: colors.canvas, borderRadius: radius.lg, borderWidth: border.selected, borderColor: colors.ink, padding: spacing.lg, gap: spacing.md },
  title: { ...typography.heading },
  body: { ...typography.body, fontSize: 14, lineHeight: 20 },
  actions: { gap: spacing.sm },
  destructive: { opacity: 0.9 },
});
