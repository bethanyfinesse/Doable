import { Pressable, StyleSheet, Text, View } from "react-native";
import { border, colors, fonts, interaction, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface TimingSelectorProps<T extends string> {
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
  title?: string;
}

const labels: Record<string, { title: string; icon: IconName }> = {
  "right-now": { title: "Right now", icon: "lightning" },
  today: { title: "Today", icon: "sun" },
  "this-week": { title: "This week", icon: "calendar" },
  "next-week": { title: "Next week", icon: "calendar" },
  "next-month": { title: "Next month", icon: "calendar" },
  custom: { title: "Custom", icon: "custom-date" },
};

export function TimingSelector<T extends string>({
  options,
  selected,
  onSelect,
  title = "When do you want to help?",
}: TimingSelectorProps<T>) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>{title}</Text>
      <View accessibilityRole="radiogroup" style={styles.container}>
        {options.map((option) => {
          const active = option === selected;
          const content = labels[option] ?? {
            title: option.replace(/-/g, " "),
            icon: "clock" as IconName,
          };
          return (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityState={{ selected: active }}
              onPress={() => onSelect(option)}
              style={({ pressed }) => [
                styles.card,
                active && styles.active,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.iconBubble}>
                <Icon name={content.icon} size={21} strokeWidth={2} />
              </View>
              <Text style={styles.title}>{content.title}</Text>
              <View style={[styles.status, active && styles.statusActive]}>
                {active ? <Icon name="check" size={11} color={colors.white} strokeWidth={2.5} /> : null}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  heading: {
    fontFamily: fonts.display,
    color: colors.ink,
    fontWeight: "900",
    fontSize: 18,
  },
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
  },
  card: {
    width: "48%",
    flexGrow: 1,
    minHeight: 68,
    borderRadius: radius.md,
    borderWidth: border.default,
    borderColor: colors.ink,
    backgroundColor: colors.canvas,
    paddingHorizontal: spacing.xs,
    paddingVertical: spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },
  active: {
    backgroundColor: colors.action,
    borderColor: colors.ink,
    borderWidth: border.selected,
    transform: [{ scale: 1.01 }],
  },
  pressed: {
    opacity: interaction.pressedOpacity,
    transform: [{ scale: interaction.pressedScale }],
  },
  iconBubble: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    flex: 1,
    fontFamily: fonts.strong,
    color: colors.ink,
    fontWeight: "900",
    fontSize: 11,
    textAlign: "left",
  },
  status: { width: 18, height: 18, borderRadius: radius.pill, borderWidth: border.default, borderColor: colors.ink, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  statusActive: { backgroundColor: colors.ink },
});
