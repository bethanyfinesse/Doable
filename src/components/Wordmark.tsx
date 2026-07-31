import { StyleSheet, View } from "react-native";
import { CroppedAsset } from "@/components/CroppedAsset";

interface WordmarkProps {
  size?: "small" | "medium" | "large";
  centered?: boolean;
}

const sizes = {
  small: { width: 78, height: 22 },
  medium: { width: 108, height: 30 },
  large: { width: 148, height: 42 },
};

export function Wordmark({
  size = "medium",
  centered = false,
}: WordmarkProps) {
  const dimensions = sizes[size];

  return (
    <View
      style={[styles.container, centered && styles.centered]}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Doable"
    >
      <CroppedAsset
        source={require("../../assets/images/brand/doable-logo.png")}
        sourceWidth={1080}
        sourceHeight={1350}
        crop={{ x: 236, y: 573, width: 652, height: 125 }}
        width={dimensions.width}
        height={dimensions.height}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: "flex-start",
    position: "relative",
  },
  centered: {
    alignSelf: "center",
  },
});
