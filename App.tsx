import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, TextInput, Text, View } from "react-native";

export default function App() {
  const [lowerLimit, setlowerLimit] = useState(0);
  const [upperLimit, setupperLimit] = useState(0);

  function calculateHeartRateLimit(age: string) {
    const maxHeartRate = 220 - parseInt(age);
    const lowerLimit = maxHeartRate * 0.65;
    const upperLimit = maxHeartRate * 0.85;
    if (isNaN(lowerLimit)) {
      setlowerLimit(0);
      setupperLimit(0);
    } else {
      setlowerLimit(lowerLimit);
      setupperLimit(upperLimit);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Heart Rate Limits Calculator</Text>
      <Text>Enter your age:</Text>
      <TextInput
        onChangeText={(newText) => calculateHeartRateLimit(newText)}
        style={styles.box}
        keyboardType="decimal-pad"
      ></TextInput>
      <StatusBar style="auto" />
      <Text>Lower limit: {lowerLimit.toFixed(2)} bpm</Text>
      <Text>Upper limit: {upperLimit.toFixed(2)} bpm</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    marginVertical: 10,
    fontWeight: "bold",
  },
  box: {
    marginVertical: 10,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 5,
    width: 100,
  },
});
