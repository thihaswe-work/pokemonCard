import React from "react";
import { StyleSheet, Text, View } from "react-native";

const TestCard = () => {
  return (
    <View style={styles.container}>
      <Text>android</Text>
    </View>
  );
};

export default TestCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "plum",
    width: "100%",
  },
});
