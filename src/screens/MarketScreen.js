
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  ScrollView,
  ImageBackground,
  Image
  } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameProvider';
import { useTasks } from '../context/TaskProvider';

const MarketScreen = ({ navigation }) => {
  const fonts = useFont();
  const { 
    coins, 
    eggs, 
    feed, 
    chickens, 
    farmLevel, 
    marketPrice, 
    getChickenLimit, 
    buyChickens, 
    sellEggs, 
    buyFeed 
  } = useGame();
  const { updateBuyChickensProgress, updateSellEggsProgress } = useTasks();

  const [activeTab, setActiveTab] = useState('buyChickens');
  const [amount, setAmount] = useState('');
  const [selectedType, setSelectedType] = useState('regular');

  const getTypeIcon = () => {
    switch (activeTab) {
      case 'buyChickens':
        return require('../../assets/resources/chicken2.png');
      case 'sellEggs':
        return require('../../assets/resources/egg.png');
      case 'buyFeed':
        return require('../../assets/resources/feed.png');
      default:
        return null;
    }
  };

  const chickenTypes = [
    { type: 'regular', name: 'Regular Chicken', price: 10, productivity: 1, id: 1 },
    { type: 'golden', name: 'Golden Chicken', price: 50, productivity: 3, id: 2 },
    { type: 'diamond', name: 'Diamond Chicken', price: 200, productivity: 10, id: 3 },
  ];

  const chickenLimit = getChickenLimit(farmLevel);
  const totalChickens = Object.values(chickens).reduce((a, b) => a + b, 0);
  const selectedChicken = chickenTypes.find(chicken => chicken.type === selectedType);
  const feedPricePerUnit = 5;

  const totalCostChickens = amount && activeTab === 'buyChickens' ? parseInt(amount) * selectedChicken.price : 0;
  const totalCostFeed = amount && activeTab === 'buyFeed' ? parseInt(amount) * feedPricePerUnit : 0;
  const potentialIncome = amount && activeTab === 'sellEggs' ? parseInt(amount) * marketPrice : 0;

  const handleAction = () => {
    const amountToProcess = parseInt(amount);
    if (!amountToProcess || amountToProcess <= 0) {
      Alert.alert('Error', 'Please enter the correct quantity.');
      return;
    }

    switch (activeTab) {
      case 'buyChickens':
        if (totalCostChickens > coins) {
          Alert.alert('Error', 'Not enough coins to purchase.');
          return;
        }
        if (totalChickens + amountToProcess > chickenLimit) {
          Alert.alert('Error', `You have exceeded the chicken limit.! Maximum: ${chickenLimit}.`);
          return;
        }
        buyChickens(selectedType, amountToProcess);
        updateBuyChickensProgress(amountToProcess);
        Alert.alert('Success', `You buy ${amountToProcess} ${selectedChicken.name.toLowerCase()} за ${totalCostChickens} coins!`);
        break;

      case 'sellEggs':
        if (amountToProcess > eggs) {
          Alert.alert('Error', 'You don`t have enough eggs to sell.');
          return;
        }
        sellEggs(amountToProcess);
        updateSellEggsProgress(amountToProcess);
        Alert.alert('Success', `You sold ${amountToProcess} eggs and earned ${potentialIncome.toFixed(2)} coins!`);
        break;

      case 'buyFeed':
        if (totalCostFeed > coins) {
          Alert.alert('Error', 'Not enough coins to purchase.');
          return;
        }
        buyFeed(amountToProcess);
        Alert.alert('Success', `You bought ${amountToProcess} the feed for ${totalCostFeed} coins!`);
        break;

      default:
        return;
    }
    setAmount('');
  };

  const isButtonDisabled = () => {
    const amountToProcess = parseInt(amount) || 0;
    if (!amountToProcess || amountToProcess <= 0) return true;
    switch (activeTab) {
      case 'buyChickens':
        return totalCostChickens > coins || totalChickens + amountToProcess > chickenLimit;
      case 'sellEggs':
        return amountToProcess > eggs;
      case 'buyFeed':
        return totalCostFeed > coins;
      default:
        return true;
    }
  };

  const renderChickenType = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.typeButton,
        { backgroundColor: selectedType === item.type ? '#222744' : '#6e76a5' },
      ]}
      onPress={() => setSelectedType(item.type)}
    >
      <Text style={[styles.typeButtonText, { fontFamily: fonts.regular, color: selectedType === item.type ? '#fff' : '#000', }]}>
        {item.name}
      </Text>
      <Text style={[styles.typeDetail, { fontFamily: fonts.regular, color: selectedType === item.type ? '#fff' : '#000',  }]}>
      Price: {item.price} coins
      </Text>
      <Text style={[styles.typeDetail, { fontFamily: fonts.regular, color: selectedType === item.type ? '#fff' : '#000',  }]}>
      Eggs/hour: {item.productivity}
      </Text>
    </TouchableOpacity>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'buyChickens':
        return (
          <>
            <View style={styles.infoContainer}>
              <Text style={[styles.infoText, { fontFamily: fonts.regular }]}>
                Current hens: {totalChickens}/{chickenLimit}
              </Text>
              <Text style={[styles.infoText, { fontFamily: fonts.regular }]}>
              Coins: {Math.round(coins)} 
              </Text>
            </View>
            <Text style={[styles.label, { fontFamily: fonts.regular }]}>
              Select the type of chicken:
            </Text>
            <View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingVertical: 10 }}
                style={styles.typeList}
              >
                {chickenTypes.map((item) => (
                  <View key={item.id}>
                    {renderChickenType({ item })}
                  </View>
                ))}
              </ScrollView>
            </View>
            <View style={styles.inputContainer}>
              <Text style={[styles.label, { fontFamily: fonts.regular }]}>
                Number of chickens:
              </Text>
              <View style={styles.wraperInput}>
              <Image
                source={require('../../assets/resources/coinBlack.png')}
                style={styles.iconCoin}
              />
              <TextInput
                style={[styles.input, { fontFamily: fonts.regular }]}
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                placeholder="Enter quantity"
                placeholderTextColor="#999"
              />
              </View>
            </View>
            {amount ? (
              <Text style={[styles.totalCost, { fontFamily: fonts.regular }]}>
                Total cost: {totalCostChickens} coins
              </Text>
            ) : null}
          </>
        );
      case 'sellEggs':
        return (
          <>
            <View style={styles.infoContainer}>
              <Text style={[styles.infoText, { fontFamily: fonts.regular }]}>
                Flowing eggs: {eggs}
              </Text>
              <Text style={[styles.infoText, { fontFamily: fonts.regular }]}>
                Coins: {Math.round(coins)}
              </Text>
              <Text style={[styles.infoText, { fontFamily: fonts.regular }]}>
                Current price per egg: {marketPrice.toFixed(2)} coins
              </Text>
            </View>
            <View style={styles.inputContainer}>
              <Text style={[styles.label, { fontFamily: fonts.regular }]}>
                Number of eggs:
              </Text>
              <View style={styles.wraperInput}>
              <Image
                source={require('../../assets/resources/coinBlack.png')}
                style={styles.iconCoin}
              />
              <TextInput
                style={[styles.input, { fontFamily: fonts.regular }]}
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                placeholder="Enter quantity"
                placeholderTextColor="#999"
              />
              </View>
            </View>
            {amount ? (
              <Text style={[styles.totalCost, { fontFamily: fonts.regular }]}>
                Potential income: {potentialIncome.toFixed(2)} coins
              </Text>
            ) : null}
          </>
        );
      case 'buyFeed':
        return (
          <>
            <View style={styles.infoContainer}>
              <Text style={[styles.infoText, { fontFamily: fonts.regular }]}>
                Potential income: {Math.round(feed)} 
              </Text>
              <Text style={[styles.infoText, { fontFamily: fonts.regular }]}>
                Coins: {Math.round(coins)}
              </Text>
              <Text style={[styles.infoText, { fontFamily: fonts.regular }]}>
                Price for 1 bag of feed: {feedPricePerUnit} coins
              </Text>
            </View>
            <View style={styles.inputContainer}>
              <Text style={[styles.label, { fontFamily: fonts.regular }]}>
                Feed quantity:
              </Text>
              <View style={styles.wraperInput}>
              <Image
                source={require('../../assets/resources/coinBlack.png')}
                style={styles.iconCoin}
              />
              <TextInput
                style={[styles.input, { fontFamily: fonts.regular }]}
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                placeholder="Enter quantity"
                placeholderTextColor="#999"
              />
              </View>
            </View>
            {amount ? (
              <Text style={[styles.totalCost, { fontFamily: fonts.regular }]}>
                Total cost: {totalCostFeed} coins
              </Text>
            ) : null}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={{flex: 1, }}>
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { fontFamily: fonts.bold }]}>
          Market
        </Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'buyChickens' && styles.activeTab]}
          onPress={() => {
            setActiveTab('buyChickens');
            setAmount('');
          }}
        >
          <Text style={[[styles.tabText, activeTab === 'buyChickens' && styles.activeTabText], { fontFamily: fonts.regular }]}>
            Buy chickens
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'sellEggs' && styles.activeTab]}
          onPress={() => {
            setActiveTab('sellEggs');
            setAmount('');
          }}
        >
          <Text style={[[styles.tabText, activeTab === 'sellEggs' && styles.activeTabText], { fontFamily: fonts.regular }]}> 
            Sell ​​eggs
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'buyFeed' && styles.activeTab]}
          onPress={() => {
            setActiveTab('buyFeed');
            setAmount('');
          }}
        >
          <Text style={[[styles.tabText, activeTab === 'buyFeed' && styles.activeTabText], { fontFamily: fonts.regular }]}>
            Buy food
          </Text>
        </TouchableOpacity>
      </View>

      <Image
          source={getTypeIcon()}
          style={styles.icon}
        />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {renderContent()}
        
      </ScrollView>
      <TouchableOpacity
          style={[styles.actionButton, { opacity: isButtonDisabled() ? 0.5 : 1 }]}
          onPress={handleAction}
          disabled={isButtonDisabled()}
        >
          <Text style={[styles.actionButtonText, { fontFamily: fonts.regular }]}>
            {activeTab === 'buyChickens' || activeTab === 'buyFeed' ? 'Buy' : 'Sell'}
          </Text>
        </TouchableOpacity>
    </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 20,
    color: '#fff',
    flex: 1,
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    backgroundColor: '#6e76a5',
  },
  activeTab: {
    backgroundColor: '#222744',
  },
  tabText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#000',
  },
  activeTabText: {
    color: '#fff',
  },
  icon: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
    margin: 20,
  },
  iconCoin: {
    position: 'absolute',
    top: 2,
    right: 10,
    width: 40,
    height: 40,
    resizeMode: 'contain',
    zIndex: 999,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  infoContainer: {
    marginBottom: 20,
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 5,
  },
  label: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 10,
  },
  inputContainer: {
    marginBottom: 20,
  },
  wraperInput:{

  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#363B57',
  },
  totalCost: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  actionButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 80,
  },
  actionButtonText: {
    fontSize: 18,
    color: '#fff',
  },
  typeList: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  typeButton: {
    padding: 10,
    borderRadius: 5,
    marginRight: 10,
    alignItems: 'center',
    minWidth: 120,
    // height: 120,
  },
  typeButtonText: {
    fontSize: 16,
  },
  typeDetail: {
    fontSize: 12,
  },
});

export default MarketScreen;