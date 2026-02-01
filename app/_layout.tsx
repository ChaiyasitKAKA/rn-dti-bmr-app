import { Kanit_400Regular, Kanit_600SemiBold, Kanit_700Bold, useFonts } from "@expo-google-fonts/kanit";
import { Stack } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect } from 'react';
export default function RootLayout() {

  //set font for whole app  luv luv naja 
  const [fontstloaded]=useFonts({
    Kanit_400Regular,
    Kanit_600SemiBold,
    Kanit_700Bold
  });

  useEffect(() => {
    if (fontstloaded) {
      SplashScreen.hideAsync();
    }
  }, [fontstloaded]);

  if (!fontstloaded) {
    return null; // or a loading spinner
  }
  return (
    <Stack>
    <Stack.Screen name="index" options={{ headerShown: false }} />  
    <Stack.Screen name="bmr" options={{headerShown: false}} />
  </Stack>  
  )
  
}
