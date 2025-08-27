import React from "react";
import { StyleSheet, Text, View } from "react-native";

const TestCard = () => {
  return (
    <View style={styles.container}>
      <Text style={[{ color: "blue" }, styles.text]}>IosCard</Text>
    </View>
  );
};

export default TestCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "blue",
    width: "100%",
  },
  text: {
    fontSize: 20,
  },
});
