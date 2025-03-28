import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';
import { useGame } from '../context/GameContext';
import { useTasks } from '../context/TaskContext';

const BuyChickensScreen = () => {
  const fonts = useFont();
  const navigation = useNavigation();
  const { coins, chickens, farmLevel, getChickenLimit, buyChickens } = useGame();
  const { updateBuyChickensProgress } = useTasks();

  // Состояние для выбранного типа курицы и количества
  const [selectedType, setSelectedType] = useState('regular'); // Тип курицы по умолчанию
  const [amount, setAmount] = useState(''); // Количество кур для покупки

  // Данные о типах кур
  const chickenTypes = [
    { type: 'regular', name: 'Обычная курица', price: 10, productivity: 1 },
    { type: 'golden', name: 'Золотая курица', price: 50, productivity: 3 },
    { type: 'diamond', name: 'Алмазная курица', price: 200, productivity: 10 },
  ];

  // Текущий лимит кур
  const chickenLimit = getChickenLimit(farmLevel);
  const totalChickens = Object.values(chickens).reduce((a, b) => a + b, 0);

  // Вычисляем общую стоимость
  const selectedChicken = chickenTypes.find(chicken => chicken.type === selectedType);
  const totalCost = amount ? parseInt(amount) * selectedChicken.price : 0;

  // Обработчик покупки
  const handleBuyChickens = () => {
    const amountToBuy = parseInt(amount);
    if (!amountToBuy || amountToBuy <= 0) {
      Alert.alert('Ошибка', 'Введите корректное количество кур.');
      return;
    }

    if (totalCost > coins) {
      Alert.alert('Ошибка', 'Недостаточно монет для покупки.');
      return;
    }

    if (totalChickens + amountToBuy > chickenLimit) {
      Alert.alert('Ошибка', `Вы превысили лимит кур! Максимум: ${chickenLimit}.`);
      return;
    }

    buyChickens(selectedType, amountToBuy);
    updateBuyChickensProgress(amountToBuy); // Обновляем прогресс заданий
    Alert.alert('Успех', `Вы купили ${amountToBuy} ${selectedChicken.name.toLowerCase()} за ${totalCost} монет!`);
    setAmount(''); // Сбрасываем инпут после покупки
  };

  // Рендеринг кнопки выбора типа курицы
  const renderChickenType = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.typeButton,
        { backgroundColor: selectedType === item.type ? '#4CAF50' : '#ddd' },
      ]}
      onPress={() => setSelectedType(item.type)}
    >
      <Text style={[styles.typeButtonText, { fontFamily: fonts.regular }]}>
        {item.name}
      </Text>
      <Text style={[styles.typeDetail, { fontFamily: fonts.regular }]}>
        Цена: {item.price} монет
      </Text>
      <Text style={[styles.typeDetail, { fontFamily: fonts.regular }]}>
        Яиц/час: {item.productivity}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Заголовок и кнопка возврата */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.backButton, { fontFamily: fonts.regular }]}>
            ← Назад
          </Text>
        </TouchableOpacity>
        <Text style={[styles.title, { fontFamily: fonts.bold }]}>
          Купить кур
        </Text>
      </View>

      {/* Информация о ресурсах */}
      <View style={styles.infoContainer}>
        <Text style={[styles.infoText, { fontFamily: fonts.regular }]}>
          Текущие куры: {totalChickens}/{chickenLimit}
        </Text>
        <Text style={[styles.infoText, { fontFamily: fonts.regular }]}>
          Монеты: {coins}
        </Text>
      </View>

      {/* Выбор типа курицы */}
      <Text style={[styles.label, { fontFamily: fonts.regular }]}>
        Выберите тип курицы:
      </Text>
      <FlatList
        data={chickenTypes}
        renderItem={renderChickenType}
        keyExtractor={item => item.type}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.typeList}
      />

      {/* Инпут для количества кур */}
      <View style={styles.inputContainer}>
        <Text style={[styles.label, { fontFamily: fonts.regular }]}>
          Количество кур:
        </Text>
        <TextInput
          style={[styles.input, { fontFamily: fonts.regular }]}
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          placeholder="Введите количество"
          placeholderTextColor="#999"
        />
      </View>

      {/* Общая стоимость */}
      {amount ? (
        <Text style={[styles.totalCost, { fontFamily: fonts.regular }]}>
          Общая стоимость: {totalCost} монет
        </Text>
      ) : null}

      {/* Кнопка покупки */}
      <TouchableOpacity
        style={[
          styles.buyButton,
          { opacity: !amount || totalCost > coins || totalChickens + parseInt(amount || 0) > chickenLimit ? 0.5 : 1 },
        ]}
        onPress={handleBuyChickens}
        disabled={!amount || totalCost > coins || totalChickens + parseInt(amount || 0) > chickenLimit}
      >
        <Text style={[styles.buyButtonText, { fontFamily: fonts.regular }]}>
          Купить
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    fontSize: 16,
    color: '#007AFF',
    marginRight: 15,
  },
  title: {
    fontSize: 20,
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  infoContainer: {
    marginBottom: 20,
  },
  infoText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  typeList: {
    marginBottom: 20,
  },
  typeButton: {
    padding: 10,
    borderRadius: 5,
    marginRight: 10,
    alignItems: 'center',
    minWidth: 120,
  },
  typeButtonText: {
    fontSize: 16,
    color: '#fff',
  },
  typeDetail: {
    fontSize: 12,
    color: '#fff',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    color: '#333',
    backgroundColor: '#fff',
  },
  totalCost: {
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  buyButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buyButtonText: {
    fontSize: 18,
    color: '#fff',
  },
});

export default BuyChickensScreen;