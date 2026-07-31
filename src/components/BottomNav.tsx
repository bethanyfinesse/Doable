import { Pressable, StyleSheet, Text, View } from "react-native";
import { usePathname, useRouter } from "expo-router";
import { useAppContext } from "@/context/AppContext";
import { colors, fonts, radius, spacing } from "@/theme/tokens";

const navItems = [
  { label: "Home", icon: "⌂", path: "/home" },
  { label: "My Impact", icon: "♡", path: "/impact" },
  { label: "My Crew", icon: "●●", path: "/crew" },
  { label: "Profile", icon: "○", path: "/profile" },
] as const;

export function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();
  const { activeCrew, setMode } = useAppContext();

  const navigate = (path: string) => {
    if (path === "/crew") {
      setMode("crew");
      router.replace({ pathname: activeCrew ? "/home" : "/onboarding/create-crew" } as any);
      return;
    }
    router.replace({ pathname: path } as any);
  };

  return (
    <View style={styles.safeArea}>
      <View style={styles.container}>
        {navItems.slice(0, 2).map((item) => {
          const active = pathname === item.path;
          return (
            <NavButton key={item.label} {...item} active={active} onPress={() => navigate(item.path)} />
          );
        })}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Find a volunteer match"
          onPress={() => router.replace({ pathname: "/home" } as any)}
          style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
        >
          <Text style={styles.actionIcon}>＋</Text>
        </Pressable>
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
  icon: string;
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
      <Text style={[styles.icon, active && styles.activeIcon]}>{icon}</Text>
      <Text style={[styles.label, active && styles.activeLabel]} numberOfLines={1}>{label}</Text>
      {active ? <View style={styles.activeDot} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    paddingHorizontal: spacing.sm,
    paddingTop: 4,
    paddingBottom: spacing.sm,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.ink,
  },
  container: {
    height: 60,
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
  icon: {
    color: colors.gray,
    fontSize: 18,
    lineHeight: 20,
    fontWeight: "900",
  },
  activeIcon: {
    color: colors.deep,
    fontFamily: fonts.display,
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
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.action,
  },
  actionButton: {
    width: 54,
    height: 54,
    borderRadius: radius.pill,
    backgroundColor: colors.action,
    borderWidth: 2,
    borderColor: colors.ink,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 2,
  },
  actionIcon: {
    color: colors.ink,
    fontSize: 28,
    lineHeight: 30,
    fontWeight: "500",
  },
  pressed: {
    opacity: 0.65,
    transform: [{ scale: 0.97 }],
  },
});
