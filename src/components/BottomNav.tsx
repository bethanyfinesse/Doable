import { Pressable, StyleSheet, Text, View } from "react-native";
import { usePathname, useRouter } from "expo-router";
import { useAppContext } from "@/context/AppContext";
import { border, colors, fonts, interaction, radius, shadow, spacing } from "@/theme/tokens";
import { Icon, IconName } from "@/components/Icon";

const navItems = [
  { label: "Home", icon: "home", path: "/home" },
  { label: "My Impact", icon: "impact", path: "/impact" },
  { label: "My Crew", icon: "crew", path: "/crew" },
  { label: "Profile", icon: "profile", path: "/profile" },
] as const;

export function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { activeCrew, setMode } = useAppContext();

  const navigate = (path: string) => {
    if (path === "/crew") {
      setMode("crew");
      router.replace({ pathname: activeCrew ? "/crew" : "/onboarding/create-crew" } as any);
      return;
    }
    router.replace({ pathname: path } as any);
  };

  return (
    <View style={styles.frame}>
      <View style={styles.container}>
        {navItems.slice(0, 2).map((item) => {
          const active = pathname === item.path;
          return (
            <NavButton key={item.label} {...item} active={active} onPress={() => navigate(item.path)} />
          );
        })}
        <View style={styles.actionSlot}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Find a match"
            onPress={() => router.push("/match/mode" as never)}
            style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
          >
            <Icon name="plus" size={24} strokeWidth={2} />
          </Pressable>
          <Text style={styles.actionLabel}>Find</Text>
        </View>
        {navItems.slice(2).map((item) => {
          const active = item.label === "My Crew" ? pathname.startsWith("/crew") : pathname === item.path;
          return (
            <NavButton key={item.label} {...item} active={active} onPress={() => navigate(item.path)} />
          );
        })}
      </View>
    </View>
  );
}

function NavButton({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: IconName;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Icon name={icon} size={19} color={active ? colors.growDeep : colors.gray} strokeWidth={active ? 2.2 : 1.8} />
      <Text style={[styles.label, active && styles.activeLabel]} numberOfLines={1}>{label}</Text>
      {active ? <View style={styles.activeDot} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  frame: {
    paddingHorizontal: spacing.sm,
    paddingTop: 4,
    backgroundColor: colors.white,
    borderTopWidth: border.hairline,
    borderTopColor: colors.ink,
  },
  container: {
    height: 64,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.xs,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  button: {
    flex: 1,
    minWidth: 0,
    height: 58,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  label: {
    fontFamily: fonts.bold,
    color: colors.gray,
    fontSize: 9,
    lineHeight: 11,
    fontWeight: "800",
  },
  activeLabel: {
    color: colors.ink,
  },
  activeDot: {
    width: 18,
    height: 3,
    borderRadius: radius.pill,
    backgroundColor: colors.growDeep,
  },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.action,
    borderWidth: border.selected,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 2,
    ...shadow.floating,
  },
  actionSlot: { width: 58, alignItems: "center", justifyContent: "center", gap: 1 },
  actionLabel: { fontFamily: fonts.strong, color: colors.ink, fontSize: 8, lineHeight: 9, fontWeight: "900" },
  pressed: {
    opacity: interaction.pressedOpacity,
    transform: [{ scale: interaction.pressedScale }],
  },
});
