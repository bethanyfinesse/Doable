import { CroppedAsset } from "@/components/CroppedAsset";

const SOURCE_WIDTH = 1024;
const SOURCE_HEIGHT = 1536;

const mascotAssets = {
  "dooey-wave": {
    source: require("../../assets/images/characters/dooey-wave.png"),
    crop: { x: 228, y: 357, width: 605, height: 756 },
  },
  "dooey-flag": {
    source: require("../../assets/images/characters/dooey-flag.png"),
    crop: { x: 258, y: 323, width: 698, height: 816 },
  },
  "dooey-sticker": {
    source: require("../../assets/images/characters/dooey-sticker.png"),
    crop: { x: 212, y: 379, width: 712, height: 750 },
  },
  "dooey-big-wave": {
    source: require("../../assets/images/characters/dooey-big-wave.png"),
    crop: { x: 186, y: 252, width: 769, height: 1024 },
  },
  "dooey-stopwatch": {
    source: require("../../assets/images/characters/dooey-stopwatch.png"),
    crop: { x: 141, y: 389, width: 778, height: 770 },
  },
  "dooey-running": {
    source: require("../../assets/images/characters/dooey-running.png"),
    crop: { x: 134, y: 394, width: 770, height: 675 },
  },
  "belle-idle": {
    source: require("../../assets/images/characters/belle-idle.png"),
    crop: { x: 153, y: 402, width: 681, height: 732 },
  },
  "belle-sign": {
    source: require("../../assets/images/characters/belle-sign.png"),
    crop: { x: 142, y: 361, width: 734, height: 813 },
  },
  "belle-wave": {
    source: require("../../assets/images/characters/belle-wave.png"),
    crop: { x: 173, y: 373, width: 693, height: 828 },
  },
  "belle-community": {
    source: require("../../assets/images/characters/belle-community.png"),
    crop: { x: 228, y: 432, width: 676, height: 641 },
  },
  "belle-heart": {
    source: require("../../assets/images/characters/belle-heart.png"),
    crop: { x: 172, y: 348, width: 690, height: 786 },
  },
  "together-flag": {
    source: require("../../assets/images/characters/together-flag.png"),
    crop: { x: 134, y: 493, width: 815, height: 580 },
  },
} as const;

export type MascotPose = keyof typeof mascotAssets | "together-wave";

interface MascotProps {
  pose: MascotPose;
  size?: number;
}

export function Mascot({ pose, size = 120 }: MascotProps) {
  const resolvedPose = pose === "together-wave" ? "together-flag" : pose;
  const asset = mascotAssets[resolvedPose];
  const isTogether = resolvedPose === "together-flag";

  return (
    <CroppedAsset
      source={asset.source}
      sourceWidth={SOURCE_WIDTH}
      sourceHeight={SOURCE_HEIGHT}
      crop={asset.crop}
      width={isTogether ? size * 1.55 : size}
      height={size}
    />
  );
}
