import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useGame } from './GameProvider';

const TaskContext = createContext();

 const TaskProvider = ({ children }) => {

  const taskTemplates = [
    { id: 1, description: 'Collect 50 eggs in a day', type: 'collectEggs', target: 50, reward: { coins: 20 } },
    { id: 2, description: 'Collect 100 eggs in a day', type: 'collectEggs', target: 100, reward: { coins: 25 } },
    { id: 3, description: 'Collect 200 eggs in a day', type: 'collectEggs', target: 200, reward: { coins: 50 } },
    { id: 4, description: 'Collect 500 eggs in a day', type: 'collectEggs', target: 500, reward: { coins: 80 } },
    { id: 5, description: 'Collect 1000 eggs in a week', type: 'collectEggs', target: 1000, reward: { coins: 150, feed: 2 } },
    { id: 6, description: 'Sell 100 eggs in one deal', type: 'sellEggs', target: 100, reward: { feed: 1 } },
    { id: 7, description: 'Sell 200 eggs in one deal', type: 'sellEggs', target: 200, reward: { feed: 2 } },
    { id: 8, description: 'Sell 300 eggs in one deal', type: 'sellEggs', target: 300, reward: { feed: 3 } },
    { id: 9, description: 'Sell 500 eggs in a week', type: 'sellEggs', target: 500, reward: { coins: 60, feed: 1 } },
    { id: 10, description: 'Sell 1000 eggs in a month', type: 'sellEggs', target: 1000, reward: { coins: 120, feed: 3 } },
    { id: 11, description: 'Buy 5 chickens', type: 'buyChickens', target: 5, reward: { coins: 30 } },
    { id: 12, description: 'Buy 10 chickens', type: 'buyChickens', target: 10, reward: { coins: 40 } },
    { id: 13, description: 'Buy 3 golden chickens', type: 'buyChickens', target: 3, reward: { feed: 2 } },
    { id: 14, description: 'Buy 1 diamond chicken', type: 'buyChickens', target: 1, reward: { coins: 100 } },
    { id: 15, description: 'Collect and sell 150 eggs in one day', type: 'combo', target: 150, reward: { coins: 50, feed: 1 } },
    { id: 16, description: 'Buy 5 chickens and sell 200 eggs', type: 'combo', target: 5, reward: { coins: 60, feed: 1 } },
    { id: 17, description: 'Collect 300 eggs and own 1 golden chicken', type: 'combo', target: 300, reward: { coins: 80 } },
    { id: 18, description: 'Sell 500 eggs and buy 1 diamond chicken', type: 'combo', target: 500, reward: { coins: 150, feed: 2 } 
  },
  ];

  const [tasks, setTasks] = useState([]);
  const [lastResetDate, setLastResetDate] = useState(null); 

  const { coins, setCoins, feed, setFeed, eggs, totalEggsCollected } = useGame();

  const saveTasks = async () => {
    try {
      await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
      await AsyncStorage.setItem('lastResetDate', lastResetDate || new Date().toISOString());
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  };

  const loadTasks = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem('tasks');
      const savedDate = await AsyncStorage.getItem('lastResetDate');
      if (savedTasks && savedDate) {
        setTasks(JSON.parse(savedTasks));
        setLastResetDate(savedDate);
      } else {
        resetTasks();
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  const resetTasks = () => {
    const shuffled = taskTemplates.sort(() => 0.5 - Math.random());
    const newTasks = shuffled.slice(0, 4).map(task => ({
      ...task,
      progress: 0, 
      completed: false, 
    }));
    setTasks(newTasks);
    setLastResetDate(new Date().toISOString());
  };

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    const checkReset = () => {
      const now = new Date();
      const lastReset = lastResetDate ? new Date(lastResetDate) : null;

      if (!lastReset || now.getDate() !== lastReset.getDate() || now.getMonth() !== lastReset.getMonth() || now.getFullYear() !== lastReset.getFullYear()) {
        resetTasks();
      }
    };

    checkReset();
    const interval = setInterval(checkReset, 60000); 

    return () => clearInterval(interval);
  }, [lastResetDate]);

  useEffect(() => {
    saveTasks();
  }, [tasks, lastResetDate]);

  useEffect(() => {
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.completed) return task; 

        let progress = task.progress;
        if (task.type === 'collectEggs') {
          progress = totalEggsCollected; 
        }

        return { ...task, progress };
      })
    );
  }, [totalEggsCollected]);

  const updateSellEggsProgress = (amount) => {
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.completed || task.type !== 'sellEggs') return task;
        const newProgress = task.progress + amount;
        return { ...task, progress: newProgress };
      })
    );
  };

  const updateBuyChickensProgress = (amount) => {
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.completed || task.type !== 'buyChickens') return task;
        const newProgress = task.progress + amount;
        return { ...task, progress: newProgress };
      })
    );
  };

  const completeTask = (taskId) => {
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.id !== taskId || task.completed || task.progress < task.target) return task;

        if (task.reward.coins) {
          setCoins(prev => prev + task.reward.coins);
        }
        if (task.reward.feed) {
          setFeed(prev => prev + task.reward.feed);
        }

        return { ...task, completed: true };
      })
    );
  };

  const resetTaskProgress = async () => {
    try {
      await AsyncStorage.removeItem('tasks');
      await AsyncStorage.removeItem('lastResetDate');
      resetTasks();
    } catch (error) {
      console.error('Error resetting tasks:', error);
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        updateSellEggsProgress,
        updateBuyChickensProgress,
        completeTask,
        resetTaskProgress,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);

export default TaskProvider;