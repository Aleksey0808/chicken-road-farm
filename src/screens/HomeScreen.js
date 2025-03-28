
import React, { useEffect } from 'react';
import { AppState, View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameProvider';
import Header from '../components/Header';
import ResourceCard from '../components/ResourceCard';
import ChickenCard from '../components/ChickenCard';
import MarketPrice from '../components/MarketPrice';
import { SafeAreaView } from 'react-native-safe-area-context';
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";

const HomeScreen = () => {
  const fonts = useFont();
  const navigation = useNavigation();
  const {
    coins,
    eggs,
    feed,
    chickens,
    farmLevel,
    marketPrice,
    totalEggsCollected,
    getLevelUpRequirement,
  } = useGame();

    const getPermission = async () => {
      if (AppState.currentState === "active") {
        await requestTrackingPermissionsAsync();
      } else {
        setTimeout(() => getPermission(), 100);
      }
    };

  const levelUpRequirement = getLevelUpRequirement(farmLevel);
  const progressPercentage = Math.min(
    (totalEggsCollected / levelUpRequirement) * 100,
    100
  );

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={{flex: 1, }}>
    <SafeAreaView style={styles.container}>
      <Header />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.sectionTitle, { fontFamily: fonts.bold }]}>
          Resources
        </Text>
        <ResourceCard type="coins" amount={coins} />
        <ResourceCard type="eggs" amount={eggs} />
        <ResourceCard type="feed" amount={feed} />
        <Text style={[styles.sectionTitle, { fontFamily: fonts.bold }]}>
          Chickens
        </Text>
        <ChickenCard type="regular" count={chickens.regular} productivity={1} />
        <ChickenCard type="golden" count={chickens.golden} productivity={3} />
        <ChickenCard type="diamond" count={chickens.diamond} productivity={10} />
        <Text style={[styles.sectionTitle, { fontFamily: fonts.bold }]}>
          Level progress
        </Text>
        <View style={styles.progressContainer}>
          <Text style={[styles.progressText, { fontFamily: fonts.regular }]}>
            Eggs collected: {totalEggsCollected}/{levelUpRequirement}
          </Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${progressPercentage}%` },
              ]}
            />
          </View>
        </View>
        <Text style={[styles.sectionTitle, { fontFamily: fonts.bold }]}>
          Market
        </Text>
        <MarketPrice price={marketPrice} />
      </ScrollView>
    </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 80,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#fff',
    marginVertical: 10,
    marginHorizontal: 10,
  },
  progressContainer: {
    marginHorizontal: 10,
    marginBottom: 20,
  },
  progressText: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 5,
  },
  progressBar: {
    height: 10,
    backgroundColor: '#ddd',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
});

export default HomeScreen;