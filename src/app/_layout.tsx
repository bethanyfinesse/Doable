import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ArchivoBlack_400Regular } from "@expo-google-fonts/archivo-black/400Regular";
import { Fredoka_700Bold } from "@expo-google-fonts/fredoka/700Bold";
import { Inter_400Regular } from "@expo-google-fonts/inter/400Regular";
import { Inter_600SemiBold } from "@expo-google-fonts/inter/600SemiBold";
import { Inter_700Bold } from "@expo-google-fonts/inter/700Bold";
import { useFonts } from "expo-font";
import { Text, TextInput } from "react-native";
import { AppProvider } from "@/context/AppContext";
import { colors, fonts } from "@/theme/tokens";

type ComponentWithDefaults = {
  defaultProps?: { style?: object | object[] };
};

const textWithDefaults = Text as typeof Text & ComponentWithDefaults;
const inputWithDefaults = TextInput as typeof TextInput & ComponentWithDefaults;

textWithDefaults.defaultProps = {
  ...textWithDefaults.defaultProps,
  style: [textWithDefaults.defaultProps?.style ?? {}, { fontFamily: fonts.body }],
};
inputWithDefaults.defaultProps = {
  ...inputWithDefaults.defaultProps,
  style: [inputWithDefaults.defaultProps?.style ?? {}, { fontFamily: fonts.body }],
};

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    ArchivoBlack: ArchivoBlack_400Regular,
    FredokaBlack: Fredoka_700Bold,
    Inter: Inter_400Regular,
    InterSemiBold: Inter_600SemiBold,
    InterBold: Inter_700Bold,
  });

  if (!fontsLoaded && !fontError) return null;

  return (
    <AppProvider>
      <StatusBar style="dark" backgroundColor={colors.canvas} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "fade_from_bottom",
          contentStyle: { backgroundColor: colors.canvas },
          gestureEnabled: true,
        }}
      />
    </AppProvider>
  );
}
