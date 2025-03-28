import { AppState, View, Image, StatusBar, StyleSheet } from "react-native"; 
import React, { useEffect } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { FontProvider } from "./src/context/FontContext";
import { SoundProvider } from "./src/context/SoundProvider";
import GameProvider from "./src/context/GameProvider";
import TaskProvider from "./src/context/TaskProvider";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import SettingsScreen from "./src/screens/SettingsScreen";
import TasksScreen from "./src/screens/TasksScreen";
import MarketScreen from "./src/screens/MarketScreen";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require("./assets/tab/home.png");
const trade = require("./assets/tab/trade.png");
const tasks = require("./assets/tab/tasks.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconColor = focused ? '#FFD700' : '#B0B0B0';

          if (route.name === "Home") {
             icon = home;
          } else if (route.name === "Market") {
             icon = trade;
          } else if (route.name === "Tasks") {
             icon = tasks;
          } 
          
          return (
            <View style={[
              styles.iconWrapper,
              focused && styles.iconWrapperActive, 
            ]}>
               <Image source={icon} style={styles.icon} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Market" component={MarketScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Tasks" component={TasksScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {
  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <SoundProvider>
      <GameProvider>
        <TaskProvider>
      <FontProvider>
        <NavigationContainer>
          <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
          <Stack.Navigator initialRouteName="Preview">
            <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
            <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Tasks" component={TasksScreen} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
      </FontProvider>
      </TaskProvider>
      </GameProvider>
      </SoundProvider>
  );
}


const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#1C1C1D", 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20,
    position: "absolute",
    height: 70,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  iconWrapper: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapperActive: {
    borderBottomWidth: 3,
    borderBottomColor: '#fff',
    paddingBottom: 10,
  },
  icon: {
    resizeMode: "contain",
    width: 30,
    height: 30,
  },
  activeIndicator: {
    width: 92,
    height: 6,
    backgroundColor: "#BD286B",
    borderRadius: 3,
    marginTop: 20,
  },
});