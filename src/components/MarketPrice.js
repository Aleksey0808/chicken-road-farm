import React, { useState, useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';

const MarketPrice = ({ price }) => {
  const fonts = useFont();
  const [previousPrice, setPreviousPrice] = useState(price); 
  const [priceChange, setPriceChange] = useState(0); 

  useEffect(() => {
    if (previousPrice !== price) {
      setPriceChange(price - previousPrice);
      setPreviousPrice(price);
    }
  }, [price]);

  const getChangeStyle = () => {
    if (priceChange > 0) {
      return { color: '#4CAF50', symbol: '+' }; 
    } else if (priceChange < 0) {
      return { color: '#F44336', symbol: '' }; 
    } else {
      return { color: '#667', symbol: '' }; 
    }
  };

  const changeStyle = getChangeStyle();

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/resources/egg.png')}
        style={styles.icon}
      />
      <View style={styles.info}>
        <Text style={[styles.label, { fontFamily: fonts.bold }]}>
          Price of eggs:
        </Text>
        <View style={styles.priceContainer}>
          <Text style={[styles.price, { fontFamily: fonts.regular }]}>
            {price.toFixed(2)} coins
          </Text>
          {priceChange !== 0 && (
            <Text
              style={[
                styles.change,
                { fontFamily: fonts.regular, color: changeStyle.color },
              ]}
            >
              ({changeStyle.symbol}
              {priceChange.toFixed(2)})
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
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
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 3,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 14,
    color: '#333',
    marginRight: 5,
  },
  change: {
    fontSize: 14,
  },
});

export default MarketPrice;