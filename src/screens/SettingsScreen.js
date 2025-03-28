import React from 'react';
import { View, Text, TouchableOpacity, Switch, StyleSheet, Alert, ImageBackground } from 'react-native';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameProvider';
import { useTasks } from '../context/TaskProvider';
import { useSound } from '../context/SoundProvider'; 
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

const SettingsScreen = ({navigation}) => {
  const fonts = useFont();
  const { resetProgress } = useGame();
  const { resetTaskProgress } = useTasks();
  const { isMusicOn, setIsMusicOn } = useSound(); 

  const handlePrivacyPolicy = () => {
    Linking.openURL('https://gitplayz.click/chickenfarm-policy');
  };

  const handleTermsOfUse = () => {
    Linking.openURL('https://gitplayz.click/chickenfarm-terms');
  };

  const handleResetProgress = () => {
    Alert.alert(
      'Reset progress',
      'Are you sure you want to reset all progress? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetProgress();
            resetTaskProgress();
            Alert.alert('Progress reset', 'Your progress has been successfully reset.');
          },
        },
      ]
    );
  };

  const toggleMusic = () => {
    setIsMusicOn(prev => !prev);
  };

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={{flex: 1, }}>
    <SafeAreaView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back-outline" size={24} color="#fff" />
      </TouchableOpacity>
      <Text style={[styles.title, { fontFamily: fonts.bold }]}>
        Settings
      </Text>

      <View style={styles.settingRow}>
        <Text style={[styles.label, { fontFamily: fonts.regular }]}>
          Music
        </Text>
        <Switch
          value={isMusicOn}
          onValueChange={toggleMusic}
          trackColor={{ false: '#ccc', true: '#4CAF50' }}
          thumbColor={isMusicOn ? '#fff' : '#f4f3f4'}
        />
      </View>
      <View>
      <TouchableOpacity
        style={styles.wrapperPolicy}
        onPress={handlePrivacyPolicy}>
        <Text style={styles.policyText}>Terms of Servise</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={handleTermsOfUse}>
        <Text style={styles.policyText}>Privacy policy</Text>
      </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={styles.resetButton}
        onPress={handleResetProgress}
      >
        <Text style={[styles.resetButtonText, { fontFamily: fonts.regular }]}>
          Reset progress
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  label: {
    fontSize: 18,
    color: '#fff',
  },
  resetButton: {
    backgroundColor: '#F44336',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 30,
    alignItems: 'center',
  },
  resetButtonText: {
    fontSize: 18,
    color: '#fff',
  },
  wrapperPolicy: {
    justifyContent: 'center',
    marginVertical: 10,
  },
  policyText: {
    color: '#fff',
    fontSize: 24,
    textDecorationLine: 'underline'
  },
});

export default SettingsScreen;