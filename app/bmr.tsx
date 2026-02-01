import React, { useState } from 'react';
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function Bmr() {
  
  const bgImage = require('@/assets/images/bmr.png');
  const maleIcon = require('@/assets/images/male.jpg'); 
  const femaleIcon = require('@/assets/images/female.jpg'); 
  
  const [gender, setGender] = useState('male'); 
  const [age, setAge] = useState('');
  const [weightkg, setWeightkg] = useState('');
  const [heightcm, setHeightcm] = useState('');
  const [result, setResult] = useState(0); 

  // --- ฟังก์ชันคำนวณ ---
  const calculateBmr = () => {
  const w = parseFloat(weightkg);
  const h = parseFloat(heightcm);
  const a = parseInt(age);

  if (w && h && a) {
    let bmrValue = 0;
    if (gender === 'male') {
      bmrValue = 10 * w + 6.25 * h - 5 * a + 5;
    } else {
      bmrValue = 10 * w + 6.25 * h - 5 * a - 161;
    }
    setResult(Math.round(bmrValue));
  } else {
    setResult(0);
  }
};

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, backgroundColor: '#F5F7FA' }}
    >
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        
        
        <View style={styles.headerContainer}>
          <Image source={bgImage} style={styles.headerImage} />
          <View style={styles.headerOverlay}>
            <Text style={styles.headerTitle}>BMR Calculator</Text>
            <Text style={styles.headerSubtitle}>อัตราการเผาผลาญพลังงานขั้นพื้นฐานของร่างกาย</Text>
          </View>
        </View>

        <View style={styles.contentContainer}>
          
          
          <Text style={styles.label}>เพศ (Gender)</Text>
          <View style={styles.genderRow}>
           
            <TouchableOpacity
              activeOpacity={0.7}
              style={[styles.genderCard, gender === 'male' && styles.selectedMaleCard]}
              onPress={() => setGender('male')}>
              
              <Image source={maleIcon} style={styles.genderIcon} /> 
              <Text style={[styles.genderText, gender === 'male' && { color: '#42A5F5', fontWeight: 'bold' }]}>ชาย</Text>
            </TouchableOpacity>

            
            <TouchableOpacity
              activeOpacity={0.7}
              style={[styles.genderCard, gender === 'female' && styles.selectedFemaleCard]}
              onPress={() => setGender('female')}>
              
              <Image source={femaleIcon} style={styles.genderIcon} />
              <Text style={[styles.genderText, gender === 'female' && { color: '#FF69B4', fontWeight: 'bold' }]}>หญิง</Text>
            </TouchableOpacity>
          </View>

          
          <View style={styles.rowInputContainer}>
            <View style={{ flex: 1, marginRight: 15 }}>
              <Text style={styles.label}>น้ำหนัก (kg)</Text>
              <TextInput
                style={styles.inputBox}
                placeholder="เช่น 60"
                keyboardType="numeric"
                value={weightkg}
                onChangeText={setWeightkg}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>ส่วนสูง (cm)</Text>
              <TextInput
                style={styles.inputBox}
                placeholder="เช่น 170"
                keyboardType="numeric"
                value={heightcm}
                onChangeText={setHeightcm}
              />
            </View>
          </View>

          
          <View style={{ marginTop: 15 }}>
            <Text style={styles.label}>อายุ (ปี)</Text>
            <TextInput
              style={styles.inputBox}
              placeholder="เช่น 25"
              keyboardType="numeric"
              value={age}
              onChangeText={setAge}
            />
          </View>

         
          <TouchableOpacity style={styles.calcButton} onPress={calculateBmr}>
            <Text style={styles.calcButtonText}>คำนวณหาค่า BMR</Text>
          </TouchableOpacity>

         
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>BMR ของคุณคือ</Text>
            <Text style={styles.resultNumber}>{result}</Text>
            <Text style={styles.resultUnit}>แคลอรี่ / วัน</Text>
          </View>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  // Header Styles
  headerContainer: {
    height: 180,
    width: '100%',
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerOverlay: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  headerTitle: {
    fontSize: 26,
    fontFamily: 'Kanit_700Bold',
    color: '#FFF',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  headerSubtitle: {
    fontSize: 14,
    fontFamily: 'Kanit_400Regular',
    color: '#EEE',
    marginTop: 5,
  },

  // Content Styles
  contentContainer: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontFamily: 'Kanit_600SemiBold',
    color: '#333',
    marginBottom: 8,
  },

  // Gender Styles
  genderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
    marginBottom: 20,
  },
  genderCard: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 15,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    // Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedMaleCard: {
    borderColor: '#1A3D64',
    backgroundColor: '#F0F8FF',
  },
  selectedFemaleCard: {
    borderColor: '#0C2B4E',
    backgroundColor: '#FFF0F5',
  },
  genderIcon: {
    width: 50,
    height: 50,
    marginBottom: 10,
    resizeMode: 'contain',
    borderRadius: 25,
  },
  genderText: {
    fontSize: 16,
    fontFamily: 'Kanit_400Regular',
    color: '#888',
  },

  // Input Styles
  rowInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  inputBox: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    fontFamily: 'Kanit_400Regular',
    color: '#333',
    // Shadow slightly
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },

  // Button Styles
  calcButton: {
    backgroundColor: '#0C2B4E', // สีชมพู Hot Pink
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 25,
    // Shadow
    shadowColor: "#0C2B4E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  calcButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontFamily: 'Kanit_700Bold',
  },

  // Result Card Styles
  resultCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 30,
  },
  resultLabel: {
    fontSize: 18,
    fontFamily: 'Kanit_700Bold',
    color: '#333',
  },
  resultNumber: {
    fontSize: 50,
    fontFamily: 'Kanit_700Bold',
    color: '#0C2B4E', 
    marginVertical: 10,
  },
  resultUnit: {
    fontSize: 16,
    color: '#999',
    fontFamily: 'Kanit_400Regular',
  },
});