import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold">E-Marketplace</Text>
      <TouchableOpacity
        className="bg-blue-600 p-3 rounded-lg mt-5"
        onPress={() => navigation.navigate("Login")}
      >
        <Text className="text-white">Go to Login</Text>
      </TouchableOpacity>
    </View>
  );
}
