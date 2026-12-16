import { View, Text, StyleSheet, Pressable, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { Wordmark } from "@/components/Wordmark";
import { Mascot } from "@/components/Mascot";
import { PrimaryButton } from "@/components/PrimaryButton";
import { TimingSelector } from "@/components/TimingSelector";
import { useAppContext } from "@/context/AppContext";
import { colors, fonts } from "@/theme/tokens";
import { timingOptions } from "@/data/mockData";

const durations = [15, 30, 60, 120, 240];
const fills = [colors.sun, colors.lavender, colors.grow, colors.pink, colors.pale];
const durationLabel = (n: number) => n === 240 ? "Half day" : n >= 60 ? `${n / 60} hr` : `${n} min`;

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { name, mode, setMode, timeAmount, setTimeAmount, timing, setTiming, skills, causes, activeCrew } = useAppContext();
  const needsCrew = mode === "crew" && !activeCrew;
  const next = () => router.push({ pathname: needsCrew ? "/onboarding/create-crew" : mode === "solo" ? "/solo/matches" : "/crew/matches" } as any);
  return (
    <AppScreen>
      <View style={s.page}>
        <View style={s.header}>
          <Wordmark />
          <Pressable accessibilityRole="button" accessibilityLabel="Open profile" onPress={() => router.push("/profile")} style={s.avatar}>
            <Text style={s.avatarText}>{name.trim().charAt(0).toUpperCase() || "?"}</Text>
          </Pressable>
        </View>
        <Text style={s.eyebrow}>GOOD DEEDS / REAL LIFE</Text>
        <Text accessibilityRole="header" style={[s.headline, width < 370 && { fontSize: 32, lineHeight: 36 }]}>DO GOOD IN{"\n"}THE TIME{"\n"}YOU HAVE.</Text>
        <View style={s.hero}>
          <View style={s.heroCopy}><Text style={s.heroLabel}>Small time.{"\n"}Big impact.</Text><Text style={s.body}>A little good goes a long way.</Text></View>
          <Mascot pose="together-flag" size={140} />
        </View>
        <Text style={s.label}>How much time do you have?</Text>
        <View style={s.timeRow}>{durations.map((n,i) => <Pressable key={n} accessibilityRole="button" accessibilityState={{selected: timeAmount === n}} onPress={() => setTimeAmount(n)} style={[s.time, {backgroundColor: fills[i]}, timeAmount === n && s.active]}><Text style={s.choice}>{timeAmount === n ? "✓ " : ""}{durationLabel(n)}</Text></Pressable>)}</View>
        <Text style={s.label}>Who's helping?</Text>
        <View style={s.modeRow}>{(["solo", "crew"] as const).map(value => <Pressable key={value} accessibilityRole="button" accessibilityState={{selected: mode === value}} onPress={() => setMode(value)} style={[s.mode, {backgroundColor: value === "solo" ? colors.pink : colors.lavender}, mode === value && s.active]}><Mascot pose={value === "solo" ? "dooey-wave" : "belle-wave"} size={64}/><View style={{flex:1}}><Text style={s.choice}>{value === "solo" ? "Just me" : "My crew"}</Text><Text style={s.body}>{mode === value ? "Selected ✓" : value === "solo" ? "Go solo" : "Give together"}</Text></View></Pressable>)}</View>
        <Text style={s.label}>When works for you?</Text>
        <TimingSelector options={mode === "crew" ? timingOptions.crew : timingOptions.solo} selected={timing} onSelect={setTiming}/>
        <Pressable accessibilityRole="button" onPress={() => router.push("/onboarding/skills")} style={s.preferences}><View style={{flex:1}}><Text style={s.choice}>Your skills & causes</Text><Text style={s.body}>{skills.length + causes.length ? [...skills, ...causes].join(" · ") : "Personalize your matches"}</Text></View><Text style={s.choice}>Edit ↗</Text></Pressable>
        <PrimaryButton onPress={next}>{needsCrew ? "Create or join a crew" : "↑  Show matches"}</PrimaryButton>
      </View>
    </AppScreen>
  );
}
const s = StyleSheet.create({
  page: {width:"100%", maxWidth:480, alignSelf:"center", gap:14, paddingBottom:16},
  header:{flexDirection:"row", alignItems:"center", justifyContent:"space-between"},
  avatar:{width:44,height:44,borderRadius:22,backgroundColor:colors.grow,alignItems:"center",justifyContent:"center"},
  avatarText:{fontFamily:fonts.semibold,fontSize:18,color:colors.ink},
  eyebrow:{fontFamily:fonts.semibold,fontSize:11,letterSpacing:1.5,color:colors.ink},
  headline:{fontFamily:fonts.display,fontSize:40,lineHeight:43,letterSpacing:-1.8,color:colors.ink},
  hero:{backgroundColor:colors.grow,borderRadius:20,padding:14,flexDirection:"row",alignItems:"center",overflow:"hidden"},
  heroCopy:{flex:1,gap:8}, heroLabel:{fontFamily:fonts.display,fontSize:21,lineHeight:24,color:colors.ink},
  body:{fontFamily:fonts.body,fontSize:12,lineHeight:18,color:colors.ink},
  label:{fontFamily:fonts.semibold,fontSize:16,color:colors.ink},
  timeRow:{flexDirection:"row",flexWrap:"wrap",gap:6},
  time:{minHeight:44,flexGrow:1,paddingHorizontal:9,justifyContent:"center",alignItems:"center",borderRadius:9,borderWidth:2,borderColor:"transparent"},
  active:{borderColor:colors.ink}, choice:{fontFamily:fonts.semibold,fontSize:13,color:colors.ink},
  modeRow:{flexDirection:"row",gap:8}, mode:{flex:1,minHeight:88,borderRadius:14,borderWidth:2,borderColor:"transparent",flexDirection:"row",alignItems:"center",padding:4},
  preferences:{flexDirection:"row",alignItems:"center",gap:12,borderTopWidth:1,borderColor:colors.ink,paddingVertical:12},
});
