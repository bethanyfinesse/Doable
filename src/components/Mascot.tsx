import { Image } from "expo-image";

const poses = {
  "together-wave": require("../../assets/mascots/together-wave.png"),
  "dooey-wave": require("../../assets/mascots/dooey-wave.png"),
  "dooey-flag": require("../../assets/mascots/dooey-flag.png"),
  "dooey-sign": require("../../assets/mascots/dooey-sign.png"),
  "belle-idle": require("../../assets/mascots/belle-idle.png"),
  "belle-sign": require("../../assets/mascots/belle-sign.png"),
  "dooey-cheer": require("../../assets/mascots/dooey-cheer.png"),
  "belle-wave": require("../../assets/mascots/belle-wave.png"),
  "belle-heart": require("../../assets/mascots/belle-heart.png"),
  "together-flag": require("../../assets/mascots/together-flag.png"),
  "dooey-clock": require("../../assets/mascots/dooey-clock.png"),
  "dooey-clock-alt": require("../../assets/mascots/dooey-clock-alt.png"),
  "dooey-run": require("../../assets/mascots/dooey-run.png"),
} as const;

export function Mascot({ pose, size = 120 }: { pose: keyof typeof poses; size?: number }) {
  return <Image source={poses[pose]} style={{ width: size, height: size }} contentFit="contain" accessible={false} />;
}
