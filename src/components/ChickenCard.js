import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';

const ChickenCard = ({ type, count, productivity }) => {
  const fonts = useFont();
  console.log('type', type)

  const getChickenIcon = () => {
    switch (type) {
      case 'regular':
        return require('../../assets/chickens/chicken.png');
      case 'golden':
        return require('../../assets/chickens/chicken.png');
      case 'diamond':
        return require('../../assets/chickens/chicken.png');
      default:
        return null;
    }
  };

  const getChickenName = () => {
    switch (type) {
      case 'regular':
        return 'Regular Chicken';
      case 'golden':
        return 'Golden Chicken';
      case 'diamond':
        return 'Diamond Chicken';
      default:
        return 'Unknown type';
    }
  };

  const getChickenColor = () => {
    switch (type) {
      case 'regular':
        return '#b4b9d4';
      case 'golden':
        return '#f5fa39';
      case 'diamond':
        return '#7ac0fb';
      default:
        return '#b4b9d4';
    }
  };

  return (
    <View style={[styles.card, { backgroundColor: getChickenColor()}]}>
      <Image source={require('../../assets/chickens/chicken.png')} style={styles.icon} />
      <View style={styles.info}>
        <Text style={[styles.name, { fontFamily: fonts.bold }]}>
          {getChickenName()}
        </Text>
        <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
          Quantity: {count}
        </Text>
        <Text style={[styles.detail, { fontFamily: fonts.regular }]}>
          Eggs per hour: {productivity}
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
    borderColor: '#fff',
    borderWidth: 2,
    padding: 10,
    marginVertical: 5,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardType: {

  },
  icon: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    color: '#333',
    marginBottom: 5,
  },
  detail: {
    fontSize: 14,
    color: '#666',
  },
});

export default ChickenCard;