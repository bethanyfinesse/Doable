import { StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { Wordmark } from "@/components/Wordmark";
import { IconButton } from "@/components/IconButton";
import { TextButton } from "@/components/TextButton";

interface ScreenHeaderProps {
  back?: boolean;
  onBack?: () => void;
  rightLabel?: string;
  onRightPress?: () => void;
}

export function ScreenHeader({ back = true, onBack, rightLabel, onRightPress }: ScreenHeaderProps) {
  const router = useRouter();
  const goBack = onBack ?? (() => {
    if (router.canGoBack()) router.back();
    else router.replace("/home" as never);
  });

  return (
    <View style={styles.header}>
      <View style={styles.side}>
        {back ? (
          <IconButton
            icon="arrow-left"
            accessibilityLabel="Go back"
            onPress={goBack}
          />
        ) : null}
      </View>
      <Wordmark size="small" centered />
      <View style={[styles.side, styles.rightSide]}>
        {rightLabel && onRightPress ? (
          <TextButton onPress={onRightPress}>{rightLabel}</TextButton>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  side: {
    width: 64,
    alignItems: "flex-start",
  },
  rightSide: {
    alignItems: "flex-end",
  },
});
