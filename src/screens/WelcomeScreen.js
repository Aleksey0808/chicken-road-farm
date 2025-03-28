import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
const { width, height } = Dimensions.get('window');
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      title: 'Welcome to Chicken Farm!',
      text1: 'Build your own chicken farm! 🐔',
      text2: 'Buy chickens, collect eggs, and sell them on the market to earn coins.',
      text3: 'Feed your chickens and complete tasks to grow your farm!',
      icon1: require('../../assets/chickens/chicken.png'),
      icon2: require('../../assets/resources/egg.png'),
      eggImage: require('../../assets/eggLeft.png'), 
    },
    {
      title: 'Start Your Farming Journey!',
      text1: 'Watch the market price—it changes every 5 minutes!',
      text2: 'Upgrade your farm to unlock more chickens and rewards.',
      text3: 'Ready to become the best farmer? Let’s get started!',
      icon1: require('../../assets/resources/coin.png'), 
      icon2: require('../../assets/resources/coin.png'), 
      eggImage: require('../../assets/eggRight.png'), 
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/bg.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <Text style={[styles.title, { fontFamily: fonts.bold }]}>
            {stepsData[step].title}
          </Text>

          <Text style={[styles.text, { fontFamily: fonts.regular }]}>
            {stepsData[step].text1}
          </Text>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>
            {stepsData[step].text2}
          </Text>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>
            {stepsData[step].text3}
          </Text>

          <View style={styles.iconsContainer}>
            <Image
              source={stepsData[step].icon1}
              style={styles.icon}
            />

          </View>
        </View>

        <Image
          source={stepsData[step].eggImage}
          style={[
            styles.eggImage,
            step === 0 ? styles.eggLeft : styles.eggRight, 
          ]}
        />

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={[styles.buttonText, { fontFamily: fonts.bold }]}>
            {step === 0 ? 'Next' : 'Start Farming!'}
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(42, 27, 61, 0.8)', 
    justifyContent: 'space-between',
  },
  wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: width * 0.05,
    paddingVertical: 40,
  },
  title: {
    fontSize: 32,
    color: '#F5E6FF', 
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  text: {
    fontSize: 18,
    color: '#D4C2FF',
    textAlign: 'center',
    marginBottom: 15,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  iconsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  icon: {
    width: 120,
    height: 120,
    marginHorizontal: 10,
    resizeMode: 'contain',
  },
  eggImage: {
    position: 'absolute',
    bottom: 0,
  },
  eggLeft: {
    left: 0, 
  },
  eggRight: {
    right: 0, 
  },
  nextButton: {
    backgroundColor: '#A389D4', 
    width: width * 0.6,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
    marginBottom: 40,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: {
    fontSize: 20,
    color: '#FFFFFF', 
  },
});

export default WelcomeScreen;