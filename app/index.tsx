import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';


export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {router.replace('/bmr')}, 3000);
    return () => clearTimeout(timer);
  }, []);
  const weight = require('@/assets/images/weight.png');
  return (
    <View style={styles.container}>
      <Image source={weight} style={styles.imagepic} />
       <Text style={[styles.appName, { fontSize: 40 }]}>BMI Calculator</Text>
      <Text style={[styles.appName, { fontSize: 25 }]}>คำนวณ BMI</Text>
      <ActivityIndicator size="large" color="#ffffff" style={{ marginTop: 60 }} />
    </View>
  )
}

const styles = StyleSheet.create({
  appName: {
    color: 'white',
    marginTop: 20,
    fontFamily: 'Kanit_700Bold',
  },

  imagepic: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
   container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1D546C',
  }

})