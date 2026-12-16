import { useFonts } from "expo-font";
import { ArchivoBlack_400Regular } from "@expo-google-fonts/archivo-black";
import { Fredoka_700Bold } from "@expo-google-fonts/fredoka";
import { Inter_400Regular, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { StatusBar } from "expo-status-bar";
import { Stack } from "expo-router";
import { AppProvider } from "@/context/AppContext";

export default function RootLayout() {
  const [loaded, error] = useFonts({ ArchivoBlack_400Regular, Fredoka_700Bold, Inter_400Regular, Inter_600SemiBold });
  if (!loaded && !error) return null;
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </AppProvider>
  );
}
