import { Stack } from "expo-router";
import { Text, View } from "react-native";

export default function RootLayout() {
  return (<Stack>
    <Stack.Screen name="(tabs)" options={{headerShown: false}}/>
    <Stack.Screen name="profile/[id]" options={{title: 'Profiel'}}/>
    {/* <Stack.Screen name="settings" options={{title: 'Instellingen'}}/> */}
    <Stack.Screen name="stats/[id]" options={{title: 'Statistieken'}}/>
    <Stack.Screen name="suggest" options={{title: 'Suggesteer'}}/>
  </Stack>);
}
