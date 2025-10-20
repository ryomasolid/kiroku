import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import React from "react";
// import mobileAds from "react-native-google-mobile-ads";
import GameScreen from "./src/screens/GameScreen";
import MainHomeScreen from "./src/screens/MainHomeScreen"; // 新しいホーム
import { RootStackParamList } from "./src/types";

// SDKの初期化
// mobileAds().initialize();

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "fade",
        }}
      >
        <Stack.Screen name="MainHome" component={MainHomeScreen} />
        <Stack.Screen name="Game" component={GameScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
