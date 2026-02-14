import React, { useEffect } from "react";
import { Platform, Text, View } from "react-native";

import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { globalStyles } from "@/styles/global-styles";

import * as NavigationBar from "expo-navigation-bar";

// const isAndroid = Platform.OS === "android";

export default function RootLayout() {
  
    useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setStyle('light'); 
      // NavigationBar.setBackgroundColorAsync('light')
      // 'light' → iconos claros
      // 'dark' → iconos oscuros
    }
  }, []);
  
  return (
    <View style={globalStyles.background}>
      <Text>RootLayout</Text>

      <Slot />

      <StatusBar style="auto" />
    </View>
  );
}
