import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

interface TimingSelectorProps<T extends string> {
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
  title?: string;
}

const labels: Record<string, { title: string; description: string; icon: string; tone: string }> = {
  "right-now": { title: "Right now", description: "Find something for today", icon: "ϟ", tone: colors.pink },
  today: { title: "Today", description: "See today’s open spots", icon: "☀", tone: "#FFF2C4" },
  "this-week": { title: "This week", description: "Plan something this week", icon: "▦", tone: colors.lavenderSoft },
  "next-week": { title: "Next week", description: "Plan ahead together", icon: "▦", tone: colors.deepSoft },
  "next-month": { title: "Next month", description: "Something bigger", icon: "▦", tone: colors.pink },
  custom: { title: "Custom", description: "Choose dates or times", icon: "☷", tone: "#FFF4D7" },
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
      <View style={styles.container}>
        {options.map((option) => {
          const active = option === selected;
          const content = labels[option] ?? {
            title: option.replace(/-/g, " "),
            description: "Choose this timing",
            icon: "○",
            tone: colors.white,
          };
          return (
            <Pressable
              key={option}
              accessibilityRole="radio"
              accessibilityState={{ selected: active }}
              onPress={() => onSelect(option)}
              style={({ pressed }) => [
                styles.card,
                { backgroundColor: content.tone },
                active && styles.active,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.iconBubble}>
                <Text style={styles.icon}>{content.icon}</Text>
              </View>
              <View style={styles.copy}>
                <Text style={styles.title}>{content.title}</Text>
                <Text style={styles.description}>{content.description}</Text>
              </View>
              <View style={[styles.radio, active && styles.radioActive]}>
                {active ? <View style={styles.radioDot} /> : null}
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
    gap: spacing.xs,
  },
  card: {
    minHeight: 66,
    borderRadius: radius.md,
    borderWidth: 1.3,
    borderColor: colors.grayLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  active: {
    borderColor: colors.ink,
    borderWidth: 2,
  },
  pressed: {
    opacity: 0.75,
  },
  iconBubble: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900",
  },
  copy: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontWeight: "900",
    fontSize: 14,
  },
  description: {
    fontFamily: fonts.bold,
    color: colors.inkSoft,
    fontWeight: "600",
    fontSize: 11,
    marginTop: 2,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
  },
  radioActive: {
    backgroundColor: colors.ink,
  },
  radioDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.white,
  },
});
