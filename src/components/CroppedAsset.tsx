import {
  Image,
  ImageSourcePropType,
  StyleProp,
  View,
  ViewStyle,
} from "react-native";

interface CropBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface CroppedAssetProps {
  source: ImageSourcePropType;
  sourceWidth: number;
  sourceHeight: number;
  crop: CropBox;
  width: number;
  height: number;
  style?: StyleProp<ViewStyle>;
}

export function CroppedAsset({
  source,
  sourceWidth,
  sourceHeight,
  crop,
  width,
  height,
  style,
}: CroppedAssetProps) {
  const scale = Math.min(width / crop.width, height / crop.height);
  const renderedCropWidth = crop.width * scale;
  const renderedCropHeight = crop.height * scale;

  return (
    <View
      pointerEvents="none"
      style={[{ width, height, overflow: "hidden" }, style]}
    >
      <Image
        accessible={false}
        resizeMode="stretch"
        source={source}
        style={{
          position: "absolute",
          width: sourceWidth * scale,
          height: sourceHeight * scale,
          left: (width - renderedCropWidth) / 2 - crop.x * scale,
          top: (height - renderedCropHeight) / 2 - crop.y * scale,
        }}
      />
    </View>
  );
}
