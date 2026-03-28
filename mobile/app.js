import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import { View, Text, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold">E-Marketplace</Text>
      <TouchableOpacity
        className="bg-blue-500 p-3 rounded-lg mt-5"
        onPress={() => navigation.navigate("Login")}
      >
        <Text className="text-white">Go to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

function LoginScreen() {
  const login = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", {
        email: "test@test.com",
        password: "123456"
      });
      await AsyncStorage.setItem("token", res.data.token);
      alert("Login successful!");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl">Login</Text>
      <TouchableOpacity
        className="bg-green-500 p-3 rounded-lg mt-5"
        onPress={login}
      >
        <Text className="text-white">Login</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
