import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { PrimaryButton } from "@/components/PrimaryButton";
import { OutlineButton } from "@/components/OutlineButton";
import { useAppContext } from "@/context/AppContext";
import { getMatches } from "@/data/mockData";
import { colors, radius, spacing } from "@/theme/tokens";

export default function CrewVotingScreen() {
  const router = useRouter();
  const { skills, causes, timeAmount, poll, castVote, selectedOpportunity } =
    useAppContext();
  const matches = getMatches("crew", skills, causes, timeAmount);
  const [selectedId, setSelectedId] = useState(
    poll?.optionId ?? matches[0]?.id,
  );

  useEffect(() => {
    if ((poll?.totalVotes ?? 0) >= 5) {
      router.replace({ pathname: "/crew/winner" } as any);
    }
  }, [poll, router]);

  const votePercent = (id: string) => {
    const count = poll?.votes[id] ?? 0;
    return count * 20;
  };

  return (
    <AppScreen>
      <Text style={styles.title}>Crew voting</Text>
      <Text style={styles.body}>
        Select the best option and watch your crew votes appear.
      </Text>
      {matches.map((item) => {
        const active = selectedId === item.id;
        return (
          <Pressable
            key={item.id}
            style={[styles.option, active && styles.optionActive]}
            onPress={() => setSelectedId(item.id)}
          >
            <Text style={styles.optionTitle}>{item.title}</Text>
            <Text style={styles.optionSubtitle}>{item.organization}</Text>
            <View
              style={[
                styles.bar,
                {
                  width: `${votePercent(item.id)}%`,
                  backgroundColor: colors.belle,
                },
              ]}
            />
            <Text style={styles.voteCount}>
              {votePercent(item.id) / 20} votes
            </Text>
          </Pressable>
        );
      })}
      <PrimaryButton
        onPress={() => {
          if (selectedId) {
            castVote(selectedId);
          }
        }}
      >
        Cast vote
      </PrimaryButton>
      <OutlineButton
        onPress={() => router.replace({ pathname: "/crew/winner" } as any)}
      >
        Skip to result
      </OutlineButton>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: colors.ink,
  },
  body: {
    color: colors.gray,
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  option: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.ink,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  optionActive: {
    borderColor: colors.belle,
  },
  optionTitle: {
    fontWeight: "800",
    fontSize: 16,
  },
  optionSubtitle: {
    color: colors.gray,
    marginBottom: spacing.sm,
  },
  bar: {
    height: 8,
    borderRadius: radius.sm,
    marginBottom: spacing.sm,
  },
  voteCount: {
    fontWeight: "700",
    color: colors.ink,
  },
});
