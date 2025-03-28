import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';
import { useTasks } from '../context/TaskProvider';

const TaskCard = ({ task }) => {
  const fonts = useFont();
  const { completeTask } = useTasks();

  const getRewardIcon = () => {
    if (task.reward.coins) {
      return require('../../assets/resources/coin.png');
    }
    if (task.reward.feed) {
      return require('../../assets/resources/feed.png');
    }
    return null;
  };

  const getRewardText = () => {
    if (task.reward.coins) {
      return `${task.reward.coins} coins`;
    }
    if (task.reward.feed) {
      return `${task.reward.feed} coins`;
    }
    return 'Reward';
  };

  const isTaskCompleted = task.progress >= task.target;
  const isRewardClaimed = task.completed;

  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={[styles.description, { fontFamily: fonts.bold }]}>
          {task.description}
        </Text>
        <Text style={[styles.progress, { fontFamily: fonts.regular }]}>
          Progress: {task.progress}/{task.target}
        </Text>
        <View style={styles.rewardContainer}>
          <Image source={getRewardIcon()} style={styles.rewardIcon} />
          <Text style={[styles.rewardText, { fontFamily: fonts.regular }]}>
            Reward: {getRewardText()}
          </Text>
        </View>
      </View>
      <TouchableOpacity
        style={[
          styles.button,
          {
            backgroundColor: isRewardClaimed
              ? '#264977'
              : isTaskCompleted
              ? '#4CAF50'
              : '#264977',
          },
        ]}
        onPress={() => completeTask(task.id)}
        disabled={!isTaskCompleted || isRewardClaimed}
      >
        <Text style={[styles.buttonText, { fontFamily: fonts.regular }]}>
          {isRewardClaimed ? 'Received' : 'Get'}
        </Text>
      </TouchableOpacity>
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
  info: {
    flex: 1,
  },
  description: {
    fontSize: 16,
    color: '#373f6b',
    marginBottom: 5,
  },
  progress: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  rewardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rewardIcon: {
    width: 20,
    height: 20,
    marginRight: 5,
  },
  rewardText: {
    fontSize: 14,
    color: '#666',
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  buttonText: {
    fontSize: 14,
    color: '#fff',
  },
});

export default TaskCard;