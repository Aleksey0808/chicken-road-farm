import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

 const GameProvider = ({ children }) => {
  const [coins, setCoins] = useState(100); 
  const [eggs, setEggs] = useState(0); 
  const [feed, setFeed] = useState(0); 
  const [chickens, setChickens] = useState({ regular: 0, golden: 0, diamond: 0 }); 
  const [farmLevel, setFarmLevel] = useState(1); 
  const [marketPrice, setMarketPrice] = useState(1);
  const [totalEggsCollected, setTotalEggsCollected] = useState(0); 

  const getChickenLimit = (level) => {
    return level * 10; 
  };

  const getLevelUpRequirement = (level) => {
    return level * 100; 
  };

  const saveProgress = async () => {
    try {
      const gameState = {
        coins,
        eggs,
        feed,
        chickens,
        farmLevel,
        totalEggsCollected,
      };
      await AsyncStorage.setItem('gameState', JSON.stringify(gameState));
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  };

  const loadProgress = async () => {
    try {
      const savedState = await AsyncStorage.getItem('gameState');
      if (savedState) {
        const {
          coins,
          eggs,
          feed,
          chickens,
          farmLevel,
          totalEggsCollected,
        } = JSON.parse(savedState);
        setCoins(coins);
        setEggs(eggs);
        setFeed(feed);
        setChickens(chickens);
        setFarmLevel(farmLevel);
        setTotalEggsCollected(totalEggsCollected);
      }
    } catch (error) {
      console.error('Error loading progress:', error);
    }
  };

  useEffect(() => {
    loadProgress();
  }, []);

  useEffect(() => {
    saveProgress();
  }, [coins, eggs, feed, chickens, farmLevel, totalEggsCollected]);

  useEffect(() => {
    const interval = setInterval(() => {
      const totalChickens = Object.values(chickens).reduce((a, b) => a + b, 0);
      if (totalChickens === 0) return;

      const totalEggsPerMinute = chickens.regular * 1 + chickens.golden * 3 + chickens.diamond * 10;
      const eggsProduced = feed > 0 ? totalEggsPerMinute : 0; 

      setEggs(prev => prev + eggsProduced);
      setTotalEggsCollected(prev => prev + eggsProduced);

      const nextLevelRequirement = getLevelUpRequirement(farmLevel);
      if (totalEggsCollected >= nextLevelRequirement) {
        setFarmLevel(prev => prev + 1);
        setTotalEggsCollected(0); 
      }
    }, 60000); 

    return () => clearInterval(interval);
  }, [chickens, feed, farmLevel, totalEggsCollected]);

  useEffect(() => {
    const interval = setInterval(() => {
      const totalChickens = Object.values(chickens).reduce((a, b) => a + b, 0);
      const feedConsumed = totalChickens / 10; 
      setFeed(prev => Math.max(0, prev - feedConsumed));
    }, 600000); 

    return () => clearInterval(interval);
  }, [chickens]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMarketPrice(Math.random() * 1.5 + 0.5); 
    }, 300000); 

    return () => clearInterval(interval);
  }, []);

  const buyChickens = (type, amount) => {
    const prices = { regular: 10, golden: 50, diamond: 200 };
    const totalCost = prices[type] * amount;
    const totalChickens = Object.values(chickens).reduce((a, b) => a + b, 0);

    if (coins >= totalCost && totalChickens + amount <= getChickenLimit(farmLevel)) {
      setChickens(prev => ({ ...prev, [type]: prev[type] + amount }));
      setCoins(prev => prev - totalCost);
    } else {
      console.log('Not enough coins or chicken limit reached!');
    }
  };

  const sellEggs = (amount) => {
    if (eggs >= amount) {
      setEggs(prev => prev - amount);
      setCoins(prev => prev + amount * marketPrice);
    } else {
      console.log('Not enough eggs to sell!');
    }
  };

  const buyFeed = (amount) => {
    const feedCost = 5 * amount; 
    if (coins >= feedCost) {
      setFeed(prev => prev + amount);
      setCoins(prev => prev - feedCost);
    } else {
      console.log('Not enough coins to buy feed!');
    }
  };

  const resetProgress = async () => {
    try {
      await AsyncStorage.removeItem('gameState');
      setCoins(100);
      setEggs(0);
      setFeed(0);
      setChickens({ regular: 0, golden: 0, diamond: 0 });
      setFarmLevel(1);
      setTotalEggsCollected(0);
      setMarketPrice(1);
    } catch (error) {
      console.error('Error resetting progress:', error);
    }
  };

  return (
    <GameContext.Provider
      value={{
        coins,
        eggs,
        feed,
        chickens,
        farmLevel,
        marketPrice,
        totalEggsCollected,
        getChickenLimit,
        getLevelUpRequirement,
        buyChickens,
        sellEggs,
        buyFeed,
        resetProgress,
        setCoins,
        setFeed
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);

export default GameProvider;