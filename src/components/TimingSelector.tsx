import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts, radius, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

interface TimingSelectorProps<T extends string> {
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
  title?: string;
}

const labels: Record<string, { title: string; description: string; icon: IconName; tone: string }> = {
  "right-now": { title: "Right now", description: "Find something for today", icon: "lightning", tone: colors.action },
  today: { title: "Today", description: "See today’s open spots", icon: "sun", tone: colors.canvas },
  "this-week": { title: "This week", description: "Plan something this week", icon: "calendar", tone: colors.canvas },
  "next-week": { title: "Next week", description: "Plan ahead together", icon: "calendar", tone: colors.deepSoft },
  "next-month": { title: "Next month", description: "Something bigger", icon: "calendar", tone: colors.action },
  custom: { title: "Custom", description: "Choose dates or times", icon: "custom-date", tone: colors.canvas },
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
            icon: "clock" as IconName,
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
                <Icon name={content.icon} size={21} strokeWidth={2} />
              </View>
              <Text style={styles.title}>{content.title}</Text>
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
    gap: 6,
  },
  card: {
    flex: 1,
    minHeight: 78,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    borderColor: colors.ink,
    paddingHorizontal: 4,
    paddingVertical: spacing.xs,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  active: {
    borderColor: colors.ink,
    borderWidth: 2,
  },
  pressed: {
    opacity: 0.75,
  },
  iconBubble: {
    width: 30,
    height: 30,
    borderRadius: radius.sm,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: fonts.strong,
    color: colors.ink,
    fontWeight: "900",
    fontSize: 10,
    textAlign: "center",
  },
});
