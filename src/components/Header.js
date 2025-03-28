import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useGame } from '../context/GameProvider';
import { useFont } from '../context/FontContext';

const Header = () => {
  const { farmLevel, coins } = useGame();
  const navigation = useNavigation();
  const fonts = useFont();

  return (
    <View style={styles.container}>
      <View style={styles.infoContainer}>
        <Text style={[styles.text, { fontFamily: fonts.regular }]}>
          Farm level: {farmLevel}
        </Text>
        <Text style={[styles.text, { fontFamily: fonts.regular }]}>
          Coins: {Math.round(coins)} 
        </Text>
      </View>
      <TouchableOpacity
        style={styles.settingsButton}
        onPress={() => navigation.navigate('Settings')}
      >
        <Text style={styles.buttonText}>⚙️</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#d0d3e3',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  infoContainer: {
    flexDirection: 'column',
  },
  text: {
    fontSize: 16,
    color: '#333',
    marginVertical: 2,
  },
  settingsButton: {
    padding: 10,
  },
  buttonText: {
    fontSize: 24,
  },
});

export default Header;