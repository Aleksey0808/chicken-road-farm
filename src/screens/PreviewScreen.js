
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  ActivityIndicator,
} from 'react-native';
import * as Updates from "expo-updates";
import * as Progress from 'react-native-progress';
import { useFont } from '../context/FontContext';


const PreviewScreen = ({ navigation }) => {
    const fonts = useFont();
  const [progress, setProgress] = useState(0);
  
  async function updatetext() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval); 
          return 1;
        }
        return prev + 0.1; 
      });
    }, 550);

    return () => clearInterval(interval); 
  }, []);

  useEffect(() => {
    updatetext();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
       <ImageBackground
        source={require('../../assets/loading.png')}
          style={styles.backgroundImg}
        >
        <View style={styles.indicator}>
          <ActivityIndicator size="60" color="#FFD700" />
        </View>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  keyboardContainer: {
    flex: 1,
  },
  webView: {
    flex: 1,
  },
  backgroundImg: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loading: {
    fontSize: 32,
    color: '#fff',
    fontWeight: 900,
    marginBottom: 80,
  },
  img: {
    height: 120, 
    width: 120,
    borderRadius: 60,
    borderWidth: 3, 
    borderColor: '#FFFFFF',
    marginTop: 60,
  },
  indicator: {
    marginTop: 400,
  },
});

export default PreviewScreen;
