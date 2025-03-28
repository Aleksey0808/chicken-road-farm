import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';

const ResourceCard = ({ type, amount }) => {
  const fonts = useFont();

  const getResourceIcon = () => {
    switch (type) {
      case 'coins':
        return require('../../assets/resources/coin.png');
      case 'eggs':
        return require('../../assets/resources/egg.png');
      case 'feed':
        return require('../../assets/resources/feed.png');
      default:
        return null;
    }
  };

  const getResourceName = () => {
    switch (type) {
      case 'coins':
        return 'Coins';
      case 'eggs':
        return 'Eggs';
      case 'feed':
        return 'Feed';
      default:
        return 'Unknown resource';
    }
  };

  return (
    <View style={styles.card}>
      <Image source={getResourceIcon()} style={styles.icon} />
      <View style={styles.info}>
        <Text style={[styles.name, { fontFamily: fonts.bold }]}>
          {getResourceName()}
        </Text>
        <Text style={[styles.amount, { fontFamily: fonts.regular }]}>
          {Math.round(amount)} 
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#b4b9d4',
    borderRadius: 10,
    padding: 10,
    marginVertical: 5,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  icon: {
    width: 40,
    height: 50,
    marginRight: 10,
    resizeMode: 'contain',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    color: '#333',
    marginBottom: 3,
  },
  amount: {
    fontSize: 14,
    color: '#666',
  },
});

export default ResourceCard;